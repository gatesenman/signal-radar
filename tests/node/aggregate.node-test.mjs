import test from 'node:test';
import assert from 'node:assert/strict';
import { req } from './helpers.mjs';
const { aggregate } = req('../../electron/snapshots.js');

const snap = (day, total, extra = {}) => ({ day, stats: { new: 1 }, kpis: { signals: 5 }, dimCounts: { d1: 2 }, opps: [{ id: 'o1', title: 'T', total, ...extra }] });

test('乱序快照：first 取最早日期，days 为在榜天数', () => {
  const a = aggregate([snap('2026-01-03', 60), snap('2026-01-01', 90), snap('2026-01-02', 70)]);
  const o = a.top[0];
  assert.equal(o.first, '2026-01-01');
  assert.equal(o.days, 3);
  assert.equal(o.total, 90);
  assert.equal(o.day, '2026-01-01');
});
test('升序输入结果不变；多机会按最高分排序', () => {
  const a = aggregate([snap('2026-01-01', 50), { ...snap('2026-01-02', 80), opps: [{ id: 'o2', title: 'U', total: 95 }, { id: 'o1', title: 'T', total: 80 }] }]);
  assert.deepEqual(a.top.map((o) => o.id), ['o2', 'o1']);
  assert.equal(a.distinct, 2);
  assert.equal(a.newOpps, 2);
  assert.equal(a.days, 2);
});
test('不修改调用方传入的数组顺序', () => {
  const input = [snap('2026-01-02', 1), snap('2026-01-01', 1)];
  aggregate(input);
  assert.equal(input[0].day, '2026-01-02');
});
