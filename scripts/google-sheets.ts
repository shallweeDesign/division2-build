/**
 * 直接寫入試算表 / Write to the translation sheet through the Sheets API.
 *
 * Signs in as a service account — a robot Google account with no access of its
 * own; it can touch the sheet only because the sheet is shared with its email.
 * Its key is a credential, so it lives outside the repo:
 *   ~/.config/division2/sheets-sa.json   (or GOOGLE_SA_KEY=<path>)
 * No dependency: the sign-in is one JWT signed with node:crypto.
 */
import { createSign } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

/** 試算表 / The sheet's edit ID (from its /d/<id>/edit URL), not the published one. */
export const SHEET_ID = process.env.SHEET_ID ?? '1A5XedewkKvhadZ33qLCJ43VmpjBA8X_P8mdWf1KPflw';

const KEY_PATH = process.env.GOOGLE_SA_KEY ?? join(homedir(), '.config/division2/sheets-sa.json');
const API = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}`;

let token: string | undefined;

async function accessToken(): Promise<string> {
  if (token) return token;
  let key: { client_email: string; private_key: string };
  try { key = JSON.parse(readFileSync(KEY_PATH, 'utf8')); }
  catch { throw new Error(`找不到服務帳戶金鑰 / No service-account key at ${KEY_PATH}`); }
  const b64 = (o: object) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({
    iss: key.client_email,
    scope: 'https://www.googleapis.com/auth/spreadsheets',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now, exp: now + 3600,
  })}`;
  const sig = createSign('RSA-SHA256').update(unsigned).sign(key.private_key, 'base64url');
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${unsigned}.${sig}` }),
  });
  if (!res.ok) throw new Error(`登入失敗 / Sign-in failed: ${res.status} ${await res.text()}`);
  token = ((await res.json()) as { access_token: string }).access_token;
  return token;
}

async function call<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(API + path, {
    ...init,
    headers: { authorization: `Bearer ${await accessToken()}`, 'content-type': 'application/json' },
  });
  if (!res.ok) throw new Error(`Sheets API ${res.status}: ${await res.text()}`);
  return res.json() as Promise<T>;
}

/** 分頁清單 / Every tab's title and gid. */
export async function listTabs() {
  const r = await call<{ properties: { title: string }; sheets: { properties: { title: string; sheetId: number } }[] }>(
    '?fields=properties.title,sheets.properties(title,sheetId)');
  return { title: r.properties.title, tabs: r.sheets.map((s) => s.properties) };
}

/** 新增分頁 / Add an empty tab and return its gid, for `TAB_GIDS`. */
export async function addTab(title: string): Promise<number> {
  const r = await call<{ replies: { addSheet: { properties: { sheetId: number } } }[] }>(':batchUpdate', {
    method: 'POST', body: JSON.stringify({ requests: [{ addSheet: { properties: { title } } }] }),
  });
  return r.replies[0]!.addSheet.properties.sheetId;
}

/**
 * 整頁覆寫 / Replace a tab's contents. Cells go in as if typed, so `=F5&""`
 * stays a formula and a leading apostrophe keeps `+10%` as text.
 */
export async function replaceTab(title: string, rows: string[][]) {
  const range = encodeURIComponent(`'${title}'`);
  await call(`/values/${range}:clear`, { method: 'POST', body: '{}' });
  await call(`/values/${range}!A1?valueInputOption=USER_ENTERED`, {
    method: 'PUT', body: JSON.stringify({ values: rows }),
  });
}

/**
 * 讀取 / A tab's values as shown, or with `formulas` the formulas themselves —
 * what to read back before rewriting a tab, so `=F5&""` survives.
 */
export async function readTab(title: string, formulas = false): Promise<string[][]> {
  const render = formulas ? '?valueRenderOption=FORMULA' : '';
  const r = await call<{ values?: string[][] }>(`/values/${encodeURIComponent(`'${title}'`)}${render}`);
  return r.values ?? [];
}

// `npx tsx scripts/google-sheets.ts` checks the connection and lists the tabs.
if (import.meta.url === `file://${process.argv[1]}`) {
  const { title, tabs } = await listTabs();
  console.log(`✓ ${title}`);
  for (const t of tabs) console.log(`  ${t.title}  gid=${t.sheetId}`);
}
