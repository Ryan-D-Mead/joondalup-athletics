/* Joondalup Athletics Centre: turns the editable content (window.DATA, built from the
   /content folder by build.js) into what the site needs. Volunteers never edit this file:
   everything they change lives in /content and is edited at /admin. */

const DATA = window.DATA;
const FB = id => `https://www.facebook.com/groups/${id}`;
const PERTH_TODAY = (window.JAC_TODAY || new Date().toLocaleDateString('en-CA', { timeZone: 'Australia/Perth' }));

/* ── Site settings ── */
const SITE = { ...DATA.settings };
SITE.sponsors = (DATA.sponsors.sponsors || []).map(s => ({
  name: s.name, slug: s.slug || slugify(s.name), tier: s.tier, url: s.url || null, img: s.logo, tagline: s.tagline,
  profile: s.tier === 'Gold' && (s.about || []).length ? {
    about: s.about || [], services: s.services || [],
    highlights: (s.highlights || []).map(h => [h.title, h.text]),
    contact: (s.contact || []).map(c => [c.label, c.value, c.link]),
    cta: { t: s.ctaLabel || 'Visit website', u: s.ctaLink || s.url },
  } : null,
}));
function slugify(t) { return String(t || '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

/* ── Season: every date of the season, in date order ── */
const PROGRAM = SITE.programs || {};
const SEASON = (DATA.season.entries || []).map(e => ({ ...e, program: e.programFile || (e.program ? PROGRAM[e.program] : undefined) }));
// Everything sorts by date, so entries can be added in any order.
SEASON.sort((a, b) => String(a.date).localeCompare(String(b.date)));

/* What the homepage banner shows. It moves on by itself each week. */
SITE.thisWeek = (() => {
  const dayOf = e => e.end || e.date;
  const next = SEASON.find(e => (e.kind === 'jac' || e.kind === 'off') && e.date && dayOf(e) >= PERTH_TODAY);
  if (!next) return { date: null, title: 'That’s a wrap for the season', note: 'Thanks to every athlete, coach and volunteer. Registrations for next season open in September.', url: '#/registration-and-fees', label: 'Register for next season' };
  const days = Math.round((new Date(next.date) - new Date(PERTH_TODAY)) / 864e5);
  const when = days <= 0 ? 'Today' : days <= 6 ? 'This week' : 'Next up';
  const d = new Date(next.date + 'T00:00:00').toLocaleString('en-AU', { weekday: 'long', day: 'numeric', month: 'long' });
  const sameWeekend = SEASON.find(e => e.kind === 'event' && e.date && e.date <= (next.end || next.date) && (e.end || e.date) >= next.date);
  if (next.kind === 'off') return { date: next.date, when, title: `${d} — no JAC competition`, note: next.note || 'There is no JAC competition this Saturday.', url: sameWeekend?.link || '#/competition-calendar', label: sameWeekend ? sameWeekend.title : 'Season calendar', off: true };
  const where = next.where || 'Arena Joondalup';
  return { date: next.date, when, title: `${d} — ${next.title}`,
    note: next.note || (next.program ? `Events and start times for this competition at ${where}. First marshall 7.15am, competition from 7.30am.` : `Competition at ${where}. See the details for times.`),
    url: next.program || next.link || '#/competition-calendar', label: next.program ? 'Events & start times' : 'Details' };
})();

/* ── Navigation sections. Pages join a section by their "Section" setting. ── */
const SECTION_INFO = [
  { id: 'join', title: 'Join', long: 'Join the club', icon: 'join', blurb: 'Everything a new or returning family needs: registration, fees, Come & Try, Tiny Tots, uniforms and how we communicate.' },
  { id: 'season', title: 'Season', long: 'Season & training', icon: 'calendar', blurb: 'Saturday competitions, programs, training, coaches and rosters for the summer season, plus Senior/Strive and Winter Cross Country.' },
  { id: 'competitions', title: 'Competitions', long: 'Competitions & events', icon: 'trophy', blurb: 'Centre Championships and every Athletics West state event our athletes can enter, with dates, entry rules and documents.' },
  { id: 'results', title: 'Results', long: 'Results & records', icon: 'chart', blurb: 'Weekly results through Results HQ, weekly awards, centre records, awards nights and results from past seasons.' },
  { id: 'club', title: 'Our Club', long: 'Our club', icon: 'people', blurb: 'Who we are, club photos, our history, committee, policies and how to get involved as a volunteer, official or sponsor.' },
  { id: 'shop', title: 'Shop', long: 'Club shop', icon: 'bag', blurb: 'Uniforms, accessories and replacement bibs.' },
];

/* ── Age groups ── */
const AGE_GROUPS = DATA.ageGroups.groups.map(g => g.code);
const AGE = Object.fromEntries(DATA.ageGroups.groups.map(g => [g.code, {
  spec: g.spec, coaches: g.coachGirls || g.coachBoys ? { Girls: g.coachGirls || '', Boys: g.coachBoys || '' } : null,
  fb: { Girls: g.fbGirls, Boys: g.fbBoys },
}]));
const EVENT_FB = (DATA.ageGroups.eventGroups || []).map(e => [e.name, e.fb]);

/* Year of birth → age group, from the season start year in Settings. */
const SEASON_YEAR = +SITE.seasonStartYear || new Date().getFullYear();
const AGE_GUIDE = {
  season: SITE.seasonLabel, url: SITE.ageGuide,
  groupFor(y) {
    if (y >= SEASON_YEAR - 4) return { label: 'Mini Athletics (Tiny Tots)', link: '#/registration-and-fees' };
    if (y >= SEASON_YEAR - 16) { const u = 'U' + (SEASON_YEAR + 2 - y); return { label: u.replace('U', 'Under '), link: '#/age-groups/' + u }; }
    if (y >= SEASON_YEAR - 18) return { label: 'Under 20', link: '#/senior-athletics' };
    if (y >= SEASON_YEAR - 29) return { label: 'Open', link: '#/senior-athletics' };
    return { label: 'Masters (or Open)', link: '#/senior-athletics' };
  },
};

/* ── Pages: convert the editor's blocks into what the site draws ── */
const tableRows = t => String(t || '').split('\n').map(r => r.trim()).filter(Boolean).map(r => r.split('|').map(c => c.trim()));
function toBlock(b) {
  switch (b.type) {
    case 'heading': return { h: b.text };
    case 'paragraph': return { p: b.text };
    case 'bullets': return { ul: b.items || [] };
    case 'numbered': return { ol: b.items || [] };
    case 'note': return { note: b.text };
    case 'quote': return { quote: b.text };
    case 'facts': return { facts: (b.rows || []).map(r => [r.label, r.value]) };
    case 'table': return { table: tableRows(b.rows) };
    case 'timeline': return { timeline: (b.rows || []).map(r => [r.when, r.text]) };
    case 'coaches': return { coaches: (b.people || []).map(p => ({ name: p.name, role: p.role, img: p.photo })) };
    case 'people': return { people: (b.people || []).map(p => ({ name: p.name, role: p.role, img: p.photo })) };
    case 'person': return { p: b.text, person: { name: b.name, role: b.role, img: b.photo } };
    case 'photos': return { gallery: (b.photos || []).map(g => ({ img: g.image, cap: g.caption })) };
    case 'image': return { img: b.image, alt: b.alt, zoom: b.zoom };
    case 'sponsors': return { sponsors: true };
    case 'season_calendar': return { season: true };
    default: return {};
  }
}
const toDoc = d => ({ t: d.title, u: d.file === '#this-week' ? SITE.thisWeek.url : d.file, y: d.season });
const PAGES = {};
for (const p of Object.values(DATA.pages)) {
  if (!p.slug || p.hidden) continue;
  PAGES[p.slug] = {
    title: p.title, section: p.section, order: +p.order || 99, summary: p.summary || '', keywords: p.keywords || '',
    special: p.special, extra: p.extra, season: p.season,
    img: p.image, imgAlt: p.imageAlt, imgFull: p.imageFull,
    actions: (p.actions || []).map(a => ({ t: a.label, u: a.link, primary: a.primary })),
    event: p.event, state: p.state, date: p.date, when: p.when, where: p.where,
    body: (p.body || []).map(toBlock),
    groups: (p.groups || []).map(g => ({ ...g, photos: g.photos || [], docs: (g.docs || []).map(toDoc) })),
    docs: (p.docs || []).filter(d => d.title && d.file).map(toDoc),
  };
  if (!PAGES[p.slug].actions.length) delete PAGES[p.slug].actions;
  if (!PAGES[p.slug].body.length) delete PAGES[p.slug].body;
}
const SECTIONS = SECTION_INFO.map(s => ({ ...s, pages: Object.keys(PAGES).filter(k => PAGES[k].section === s.id).sort((a, b) => PAGES[a].order - PAGES[b].order || PAGES[a].title.localeCompare(PAGES[b].title)) }));

/* ── Photos, weekly awards, shop ── */
const GALLERY = (DATA.gallery.albums || []).map(g => ({ ...g, id: g.id || slugify(g.title), photos: g.photos || [] }));
const WEEKLY = (DATA.weekly.weeks || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
const PRODUCTS = (DATA.products.products || []).map(p => ({ name: p.name, price: +p.price || 0, opts: p.options, tag: p.category || 'Other', img: p.image || null, img2: p.image2, url: p.link || '#/shop' }));

/* Old Wix addresses → new pages, for when the new site goes live. */
const REDIRECTS = {
  'special-events': 'competitions', clubrooms: 'club', 'agm-reports': 'club', 'agm-books': 'club',
  'about-us-1': 'about', 'about-5': 'newsletters', 'jac-team-app': 'facebook-groups',
  'copy-of-senior-states': 'little-athletics-challenge', zones: 'little-athletics-challenge', 'junior-challenge': 'little-athletics-challenge', 'sizing-charts-for-store': 'sizing-charts',
  'our-club': 'club', 'getting-started': 'join', 'season-information': 'season', 'state-events': 'competitions',
  rules: 'competitions', 'results-records': 'results', 'quick-links': '', 'about-us': 'about',
};

/* Kept for the photo helpers in app.js: content now stores full image paths. */
const IMG = (src) => src;
