/* Keep searches and browser-local favorites keyed by the published slug. */
'use strict';
const CountyReader = (() => {
  const normalize = s => String(s).normalize('NFKC').trim().toLowerCase();
  function matches(card, query) {
    const q = normalize(query);
    if (!q) return true;
    if (/^\d{1,4}$/.test(q)) return Number(q) === card.id;
    if (/^\d{4}-/.test(q)) return card.slug === q;
    return [card.name, card.slug, ...(card.aliases || []), ...(card.tags || []), card.summary]
      .some(value => value && normalize(value).includes(q));
  }
  function parseFavorites(value, known) {
    if (!value) return new Set();
    let list;
    try { list = JSON.parse(value); } catch { return new Set(); }
    return new Set(Array.isArray(list) ? list.filter(slug => known.has(slug)) : []);
  }
  function flip(current, slug) {
    const next = new Set(current);
    if (next.has(slug)) next.delete(slug);
    else next.add(slug);
    return next;
  }
  function latestRequest() {
    let serial = 0;
    return () => {
      const mine = ++serial;
      return () => serial === mine;
    };
  }
  return {matches, parseFavorites, flip, latestRequest};
})();
if (typeof module === 'object' && module.exports) module.exports = CountyReader;
