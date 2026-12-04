import test from 'node:test';
import assert from 'node:assert/strict';
import { req } from './helpers.mjs';
const { tagByKeywords } = req('../../electron/industries.js');

test('句末句号 / 括号 / 引号旁的关键词仍能命中（原先 "oil." 与 "(oil)" 为 null）', () => {
  for (const t of ['crude shock: new oil.', '(oil) prices jump', 'Oil, gas and more', '"oil" rises']) {
    assert.equal(tagByKeywords(t)[0], '101020', t);
  }
});
test('词内点号保持（node.js 类关键词不被拆开），多词关键词仍按整词匹配', () => {
  assert.equal(tagByKeywords('natural gas demand')[0], '101020');
  assert.equal(tagByKeywords('boil water advisory')[0], null); // "boil" 不能命中 "oil"
});
test('无关键词与空输入返回 [null, 0]', () => {
  assert.deepEqual(tagByKeywords('hello world'), [null, 0]);
  assert.deepEqual(tagByKeywords(''), [null, 0]);
  assert.deepEqual(tagByKeywords(undefined), [null, 0]);
});
