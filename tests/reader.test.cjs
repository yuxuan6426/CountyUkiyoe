'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const reader = require('../site/assets/reader.js');
const {cards} = require('../gallery/index.json');
const find = q => cards.filter(c => reader.matches(c, q));

test('Every public ID and full slug resolves to exactly one original card', () => {
  for (const c of cards) {
    assert.deepEqual(find(String(c.id).padStart(4, '0')), [c]);
    assert.deepEqual(find(c.slug), [c]);
  }
});
test('Do not merge namesakes, ignore case and support aliases and tags', () => {
  assert.deepEqual(find('县城陆国富').filter(c => c.name === '县城陆国富').map(c => c.id), [5, 2978]);
  assert.equal(find('  ０００５  ')[0].slug, '0005-lu-guofu');
  assert.equal(find('2978-LU-GUOFU-ALT')[0].id, 2978);
  assert.ok(find('卖烤冷面').some(c => c.id === 206));
  assert.ok(find('铁板烤冷面').some(c => c.id === 206));
  assert.equal(find('0005-wrong').length, 0);
});
test('Restore only valid distinct slugs and leave earlier state intact', () => {
  const known = new Set(['first', 'second']);
  for (const invalid of [null, '[', '1', '{}', 'null', '["unknown"]']) {
    assert.equal(reader.parseFavorites(invalid, known).size, 0);
  }
  const saved = reader.parseFavorites('["first","first",false,"other"]', known);
  const merged = reader.flip(saved, 'second');
  assert.deepEqual([...merged], ['first', 'second']);
  assert.deepEqual([...reader.flip(merged, 'first')], ['second']);
  assert.deepEqual([...saved], ['first']);
});
test('An older dossier response cannot replace a later one', () => {
  const begin = reader.latestRequest();
  const a = begin(), b = begin();
  assert.equal(a(), false);
  assert.equal(b(), true);
  begin();
  assert.equal(b(), false);
});
