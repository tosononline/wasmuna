// Prints {lang:{key:{eyebrow,title}}} for the OG image generator (scripts/og.py).
const en = (await import('../src/content/en.ts')).default;
const ar = (await import('../src/content/ar.ts')).default;
const out = {};
for (const [L, c] of [['en', en], ['ar', ar]]) {
  const o = {
    home: [c.home.hero.eyebrow, c.home.hero.title], services: [c.services.eyebrow, c.services.title],
    process: [c.process.eyebrow, c.process.title], about: [c.about.eyebrow, c.about.title],
    faq: [c.faq.eyebrow, c.faq.title], contact: [c.contact.eyebrow, c.contact.title], privacy: [c.privacy.updated, c.privacy.title],
  };
  for (const [k, s] of Object.entries(c.service)) o[k] = [s.eyebrow, s.title];
  out[L] = Object.fromEntries(Object.entries(o).map(([k, [e, t]]) => [k, { eyebrow: e, title: t }]));
}
console.log(JSON.stringify(out));
