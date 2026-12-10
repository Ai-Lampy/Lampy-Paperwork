// Resolve artwork from catalogue records, including references in older projects.
const LampyFixturePhotos = (() => {
  let replacements = new Map();
  function setCatalogue(manufacturers) {
    const next = new Map();
    for (const [maker, fixtures] of Object.entries(manufacturers)) {
      for (const fixture of fixtures) {
        if (fixture.previousImage && /^https:\/\//.test(fixture.image)) {
          next.set(JSON.stringify([maker, fixture.fixture, 'images/fixtures/' + fixture.previousImage]), fixture.image);
        }
      }
    }
    replacements = next;
  }
  function resolve(value, maker, fixture) {
    const replacement = replacements.get(JSON.stringify([maker, fixture, value]));
    if (replacement) return replacement;
    if (/^images\/fixtures\/[\w-]+\/[\w-]+\.(?:png|jpe?g|webp|svg)$/i.test(value)) return value;
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
    } catch { return ''; }
  }
  return {setCatalogue, resolve};
})();
if (typeof module !== 'undefined' && module.exports) module.exports = LampyFixturePhotos;
