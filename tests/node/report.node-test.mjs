import test from 'node:test';
import assert from 'node:assert/strict';
import { req } from './helpers.mjs';
const { report } = req('../../electron/snapshots.js');

const agg = (title) => ({ days: 1, newOpps: 1, distinct: 1, avgTop10: 80, signals: 10, dims: {}, top: [{ title, industryName: 'A|B', total: 80, days: 1, first: '2026-01-01', dims: ['x'] }] });
const snap = (ev) => ({ day: '2026-01-01', backfill: false, stats: { new: 1, up: 0, down: 0, gone: 0 }, diff: { new: ['o1'] }, opps: [{ id: 'o1', title: 'T', total: 80, evidence: [ev] }] });

test('机会标题/行业名含 | 时不撕裂表格列数', () => {
  const md = report('2026-01', 'month', agg('AI | 自动化 工具'), null, [snap({ t: 't', u: 'https://x.com' })]);
  const row = md.split('\n').find((l) => l.startsWith('| 1 |'));
  assert.ok(row, md);
  assert.equal(row.split(/(?<!\\)\|/).length, 9); // 7 列 + 首尾空段
  assert.match(row, /AI \\\| 自动化 工具/);
  assert.match(row, /A\\\|B/);
});
test('证据链接：URL 含括号、标题含方括号时链接完整', () => {
  const md = report('2026-01', 'month', agg('T'), null, [snap({ t: 'See [draft] now', u: 'https://en.wikipedia.org/wiki/Foo_(bar)' })]);
  const line = md.split('\n').find((l) => l.startsWith('- 新：'));
  assert.ok(line.includes('[See \\[draft\\] now](https://en.wikipedia.org/wiki/Foo_%28bar%29)'), line);
});
test('普通数据输出不变', () => {
  const md = report('2026-01', 'month', agg('Plain'), null, [snap({ t: 'hello', u: 'https://a.com/x' })]);
  assert.ok(md.includes('| 1 | Plain |'));
  assert.ok(md.includes('[hello](https://a.com/x)'));
  assert.ok(md.startsWith('# 商机雷达 月报：2026-01'));
});
