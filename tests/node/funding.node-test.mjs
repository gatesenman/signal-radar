import test from 'node:test';
import assert from 'node:assert/strict';
import { req } from './helpers.mjs';
const { extractFunding } = req('../../electron/engine.js');
const f = (title) => extractFunding({ title, url: 'u', ts: 1, source: 's' });

test('无单位的美元数按美元换算：$50,000 → 0.05M（原先 50000M）', () => {
  assert.equal(f('Acme raises $50,000 pre-seed').amountM, 0.05);
  assert.equal(f('Acme raises $20,000 from angels').amountM, 0.02);
});
test('小额种子轮保留精度：$250,000 → 0.25M（原先四舍五入为 0.3）', () => {
  assert.equal(f('Acme raises $250,000 in seed').amountM, 0.25);
});
test('带单位的金额不变', () => {
  assert.equal(f('Acme raises $5M Series A').amountM, 5);
  assert.equal(f('Acme raises $1.5 billion').amountM, 1500);
  assert.equal(f('Acme raises $12 million').amountM, 12);
  assert.equal(f('Acme raises $5M Series A').round, 'Series A');
});
test('中文融资公告与非融资标题', () => {
  assert.equal(f('某某科技宣布完成5000万元A轮融资').amountM, +(50 / 7.1).toFixed(1));
  assert.equal(f('某某科技完成1亿美元B轮融资').amountM, 100);
  assert.equal(f('Weather is nice today'), null);
});
