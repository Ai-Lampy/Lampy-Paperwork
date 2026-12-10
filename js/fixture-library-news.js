// Compare public catalogue values with the last version reviewed on this browser.
// The bundled baseline also gives a first-time visitor a meaningful comparison.
const LampyFixtureNews = (() => {
  const storageKey = 'lampy.fixtureLibrary.reviewed.v1';
  const fields = ['Short name', 'Power (W)', 'Weight (kg)', 'Product page', 'Image'];
  const modeFields = ['Channels', 'Parameters', 'Mode name', 'Power (W)', 'Weight (kg)'];
  let baseline, catalogue, expectedMakers, loading, published = new Map();
  const local = new Map();
  const key = (maker, name) => JSON.stringify([maker, name]);
  const equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const sorted = obj => Object.keys(obj).sort();
  let reviewed = {};
  function readReviewed() {
    try {
      const value = JSON.parse(localStorage.getItem(storageKey) || '{}');
      const clean = {};
      for (const [id, record] of Object.entries(value || {})) {
        let identity;
        try { identity = JSON.parse(id); } catch { continue; }
        if (!Array.isArray(identity) || identity.length !== 2 || !identity.every(s => typeof s === 'string')) continue;
        if (record === null || (Array.isArray(record) && Array.isArray(record[0]) && record[1] &&
          typeof record[1] === 'object' && Object.values(record[1]).every(Array.isArray))) clean[id] = record;
      }
      reviewed = clean;
    } catch { /* Use the current session when storage is unavailable. */ }
  }
  function snapshot(f) {
    if (!f) return null;
    const modes = Object.fromEntries(sorted(f.modes || {}).map(name => {
      const m = f.modes[name];
      return [name, [typeof m === 'number' ? m : m.channels, m.parameters ?? null,
        m.displayName || '', m.watts ?? null, m.weight ?? null]];
    }));
    return [[f.shortName || f.fixture, f.watts ?? null, f.weight ?? null, f.productPage || '', f.previousImage ? 'images/fixtures/' + f.previousImage : f.image || ''], modes];
  }
  function changes(before, after) {
    const result = [];
    function compareFields(labels, a, b, mode = '') {
      labels.forEach((field, i) => {
        if (a[i] !== b[i]) result.push({field, mode, from: a[i], to: b[i]});
      });
    }
    if (before && after) {
      compareFields(fields, before[0], after[0]);
      const oldModes = before[1], newModes = after[1];
      for (const mode of [...new Set([...Object.keys(oldModes), ...Object.keys(newModes)])].sort()) {
        if (!Object.hasOwn(oldModes, mode)) result.push({field:'Added mode', mode, to:newModes[mode][0]});
        else if (!Object.hasOwn(newModes, mode)) result.push({field:'Removed mode', mode, from:oldModes[mode][0]});
        else compareFields(modeFields, oldModes[mode], newModes[mode], mode);
      }
    }
    return result;
  }
  function compareCatalogue(base, current, expected, seen) {
    const result = new Map();
    const reviewedNames = new Map();
    for (const id of Object.keys(seen)) {
      const [maker, name] = JSON.parse(id);
      if (!reviewedNames.has(maker)) reviewedNames.set(maker, []);
      reviewedNames.get(maker).push(name);
    }
    for (const maker of new Set([...Object.keys(base), ...Object.keys(current), ...reviewedNames.keys()])) {
      // A manufacturer whose request failed must never generate removal notices.
      if (!Object.hasOwn(current, maker) && expected.has(maker)) continue;
      const previous = Object.hasOwn(base, maker) ? base[maker] : {};
      const fixtures = Object.hasOwn(current, maker) ? current[maker] : {};
      const names = new Set([...Object.keys(previous), ...Object.keys(fixtures), ...(reviewedNames.get(maker) || [])]);
      for (const name of names) {
        const id = key(maker, name);
        const before = Object.hasOwn(seen, id) ? seen[id] : Object.hasOwn(previous, name) ? previous[name] : null;
        const after = Object.hasOwn(fixtures, name) ? fixtures[name] : null;
        if (!equal(before, after)) result.set(id, {maker, name, before, after});
      }
    }
    return result;
  }
  function refresh() {
    if (baseline && catalogue) published = compareCatalogue(baseline, catalogue, expectedMakers, reviewed);
    syncButton();
  }
  function setCatalogue(reference, manufacturers) {
    catalogue = Object.fromEntries(Object.entries(reference.manufacturers).map(([maker, fixtures]) =>
      [maker, Object.fromEntries(fixtures.map(f => [f.fixture, snapshot(f)]))]));
    expectedMakers = new Set(manufacturers);
    if (baseline) refresh();
    else if (document.getElementById('fixtureLibraryNew')) activate();
  }
  function activate() {
    syncButton();
    if (!catalogue || baseline || loading) return;
    readReviewed();
    loading = fetchFixtureCatalogueJSON('json/fixture-library-baseline.json')
      .then(data => { baseline = data; refresh(); })
      .catch(error => console.warn('Fixture library update comparison unavailable', error))
      .finally(() => { loading = null; });
  }
  function record(maker, name, before, fixture) {
    const id = key(maker, name), after = snapshot(fixture);
    if (local.has(id)) before = local.get(id).before;
    if (equal(before, after)) local.delete(id);
    else local.set(id, {maker, name, before, after});
    syncButton();
  }
  function syncButton() {
    const button = document.getElementById('fixtureLibraryNew');
    if (button) button.hidden = !published.size && !local.size;
  }
  function resetProject() {
    local.clear();
    document.getElementById('fixtureLibraryNewsDialog')?.close();
    syncButton();
  }
  function open() {
    const dialog = document.getElementById('fixtureLibraryNewsDialog');
    const entries = new Map(published);
    for (const [id, entry] of local) {
      const original = entries.get(id);
      entries.set(id, original ? {...entry, before:original.before} : entry);
    }
    if (!entries.size || !dialog || dialog.open) return;
    const rows = [...entries.values()].sort((a,b) => a.maker.localeCompare(b.maker) || a.name.localeCompare(b.name));
    const makers = [...new Set(rows.map(row => row.maker))];
    const [makerList, fixtureList, detail] = dialog.querySelectorAll('[data-news-column]');
    function element(parent, tag, text) {
      const el = document.createElement(tag);
      if (text != null) el.textContent = text;
      parent.append(el); return el;
    }
    function choices(parent, labels, choose) {
      parent.replaceChildren();
      labels.forEach((label, index) => {
        const b = element(parent, 'button', label);
        b.type = 'button';
        b.setAttribute('aria-pressed', String(index === 0));
        b.onclick = () => {
          for (const other of parent.children) other.setAttribute('aria-pressed', String(other === b));
          choose(index);
        };
      });
      choose(0);
    }
    function showDetails(row) {
      detail.replaceChildren();
      const current = row.after || row.before;
      element(detail, 'h3', row.name);
      element(detail, 'strong', !row.before ? 'New fixture' : !row.after ? 'Removed fixture' : 'Updated fixture');
      for (const change of changes(row.before, row.after)) {
        const value = v => v === '' || v == null ? 'None' : String(v);
        const delta = change.field.endsWith(' mode')
          ? value(change.to ?? change.from) + ' channels'
          : value(change.from) + ' → ' + value(change.to);
        element(detail, 'p', [change.mode, change.field, delta].filter(Boolean).join(' · ')).className = 'libraryNewsChange';
      }
      const [meta, modes] = current;
      const facts = [meta[0], meta[1] == null ? '' : meta[1] + ' W', meta[2] == null ? '' : meta[2] + ' kg'];
      element(detail, 'p', facts.filter(Boolean).join(' · '));
      const photo = LampyFixturePhotos.resolve(meta[4], row.maker, row.name);
      if (photo) {
        const image = element(detail, 'img');
        image.alt = row.name;
        image.onerror = () => image.replaceWith(document.createTextNode('Fixture image unavailable'));
        image.src = photo;
      }
      if (/^https?:\/\//i.test(meta[3])) {
        const link = element(detail, 'a', 'Manufacturer product page');
        link.href = meta[3];
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      const table = element(detail, 'table');
      const head = element(table, 'thead'), header = element(head,'tr');
      for (const label of ['Mode', 'Channels', 'Parameters']) element(header, 'th', label).scope = 'col';
      const body = element(table, 'tbody');
      for (const [name, mode] of Object.entries(modes)) {
        const tr = element(body, 'tr');
        if (!row.before || !equal(row.before[1][name], mode)) tr.className = 'libraryNewsChange';
        for (const v of [mode[2] || name, mode[0], mode[1] ?? '—']) element(tr,'td',v);
      }
    }
    choices(makerList, makers, i => {
      const fixtures = rows.filter(row => row.maker === makers[i]);
      choices(fixtureList, fixtures.map(row => row.name), j => showDetails(fixtures[j]));
    });
    dialog.showModal();
    readReviewed();
    for (const [id,row] of published) reviewed[id] = row.after;
    if (published.size) {
      try { localStorage.setItem(storageKey, JSON.stringify(reviewed)); } catch { /* Session only. */ }
    }
    published.clear(); local.clear(); syncButton();
  }
  if (typeof window !== 'undefined') window.addEventListener('storage', e => {
    if (e.key === storageKey || e.key === null) { readReviewed(); refresh(); }
  });
  return {snapshot, changes, compareCatalogue, setCatalogue, activate, record, resetProject, open};
})();
if (typeof window !== 'undefined') window.LampyFixtureNews = LampyFixtureNews;
if (typeof module !== 'undefined' && module.exports) module.exports = LampyFixtureNews;
