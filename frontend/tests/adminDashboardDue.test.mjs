// The Leader dashboard's "Due or overdue" items (src/admin/data/selectors.ts). A referral's follow-up date is also saved by the server as a
// follow-up on the case; the two are one reminder. The REAL modules are loaded by Vite: no browser, no network, no backend.
// Run from the frontend folder:   node --test tests/adminDashboardDue.test.mjs
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const frontendDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const scratch = await mkdtemp(join(tmpdir(), 'straysafe-due-'));
after(() => rm(scratch, { recursive: true, force: true }));

let server;
let adapters;
let selectors;
before(async () => {
  server = await createServer({
    root: frontendDir, configFile: false, mode: 'development', envDir: scratch, cacheDir: join(scratch, '.vite'), logLevel: 'silent', appType: 'custom',
    optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, hmr: false, watch: null },
  });
  adapters = await server.ssrLoadModule('/src/admin/live/adapters.ts');
  selectors = await server.ssrLoadModule('/src/admin/data/selectors.ts');
});
after(async () => { await server?.close(); });

const NOW = new Date('2026-11-09T04:00:00.000Z');
const DUE = '2026-11-09T04:00:00.000Z';
const followUp = (id, referralId, dueAt = DUE) => adapters.followUpFromApi({
  followup_id: id, kind: referralId ? 'referral_check' : 'follow_up', title: `Check ${id}`, notes: null, due_at: dueAt, status: 'pending',
  referral_id: referralId, created_by: 2, created_by_name: 'Leader One', created_at: DUE,
});
const reminder = () => followUp(1, 4);
const referral = (over = {}) => ({ id: '4', status: 'acknowledged', followUpAt: reminder().dueAt, ...over });
const caseWith = (referrals, followUps) => [{ id: 'SS-2026-0002', status: 'in_progress', category: 'safety', priority: 'normal', referrals, followUps }];
const shown = (cases) => selectors.dueFollowUpItems(cases, NOW).map((x) => x.followUp.id);

test('a referral follow-up date counts once, and the Leader\'s own follow-up still counts', () => {
  const cases = caseWith([referral()], [reminder(), followUp(2, null)]);
  assert.deepEqual(shown(cases), ['2']);
  assert.equal(selectors.dueReferralItems(cases, NOW).length, 1);
});

test('a reminder stays listed when its referral is not listed for it', () => {
  assert.deepEqual(shown(caseWith([referral({ status: 'resolved' })], [reminder()])), ['1'], 'the referral is no longer open');
  assert.deepEqual(shown(caseWith([referral({ followUpAt: '2026-11-20T04:00:00.000Z' })], [reminder()])), ['1'], 'an earlier reminder that was never marked done');
});
