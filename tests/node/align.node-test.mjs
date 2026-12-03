import test from 'node:test';
import assert from 'node:assert/strict';
import { req } from './helpers.mjs';
const { align } = req('../../electron/snapshots.js');

const prev = [{ id: 'p1', members: ['a', 'b', 'c', 'd'] }, { id: 'p2', members: ['x', 'y', 'z'] }];

test('两个今日机会都与同一旧机会重合时，只有重合更高者继承其 id（无重复 id）', () => {
  const opps = [
    { id: 'n1', members: ['a', 'b', 'c', 'q'] },        // 与 p1 重合 3/5
    { id: 'n2', members: ['a', 'b', 'r', 's', 't'] },   // 与 p1 重合 2/7 → 低于 0.3 也不继承
    { id: 'n3', members: ['a', 'b', 'c', 'd', 'w'] }    // 与 p1 重合 4/5（最高）
  ];
  const out = align(opps, prev);
  const ids = out.map((o) => o.id);
  assert.equal(new Set(ids).size, ids.length, ids.join(','));
  assert.equal(out[2].id, 'p1');
  assert.equal(out[2].aliasOf, 'n3');
  assert.equal(out[0].id, 'n1');
});
test('精确同 id 的机会优先保留，不被别人抢走', () => {
  const opps = [{ id: 'n9', members: ['a', 'b', 'c', 'd'] }, { id: 'p1', members: ['zzz'] }];
  const out = align(opps, prev);
  assert.equal(new Set(out.map((o) => o.id)).size, 2);
  assert.equal(out[1].id, 'p1');
  assert.equal(out[0].id, 'n9');
});
test('单个高重合机会仍然继承；无历史时原样返回', () => {
  const out = align([{ id: 'n1', members: ['x', 'y', 'z', 'k'] }], prev);
  assert.equal(out[0].id, 'p2');
  const same = [{ id: 'n1', members: [] }];
  assert.equal(align(same, []), same);
});
