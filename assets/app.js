/* Joondalup Athletics Centre — site app. Hash routing, page templates and site-wide search.
   All content comes from content.js. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const TODAY = new Date();

  /* ── Icons ── */
  const P = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    join: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    people: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>',
    doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M16 13H8M16 17H8"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    ext: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    fb: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z"/>',
    ig: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    run: '<circle cx="13" cy="4" r="2"/><path d="m4 22 4-7 3 2 1 5M9 11l3-4 4 3 3-1M8 15l-2-3 3-4"/>',
    clip: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 14l2 2 4-4"/>',
    hand: '<path d="M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
    star: '<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    page: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 22a8 8 0 0 1 16 0"/>',
    folder: '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/>',
  };
  const ic = (n, cls = 'icon') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || P.page}</svg>`;

  /* ── Content helpers ── */
  const SEC = Object.fromEntries(SECTIONS.map(s => [s.id, s]));
  const pageUrl = slug => `#/${slug}`;
  const isExternal = u => /^(https?:|mailto:)/.test(u);
  const kind = u => /\.pdf($|\?)/i.test(u) ? 'pdf' : u.startsWith('mailto:') ? 'mail' : /facebook\.com/.test(u) ? 'fb' : u.startsWith('#') ? 'page' : 'link';
  const kindLabel = { pdf: 'PDF', mail: 'Email', fb: 'Facebook', page: 'Page', link: 'Website' };
  const kindIcon = { pdf: 'doc', mail: 'mail', fb: 'fb', page: 'page', link: 'link' };
  const target = u => (isExternal(u) && !u.startsWith('mailto:')) || /^\/?(assets|uploads)\//.test(u) ? ' target="_blank" rel="noopener"' : '';

  // Inline markdown: **bold**, *em*, [text](url)
  const md = s => esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\[(.+?)\]\((.+?)\)/g, (_, t, u) => `<a href="${u}"${target(u)}>${t}</a>`);

  const docItem = (d, sub) => {
    const k = kind(d.u);
    return `<li><a href="${esc(d.u)}"${target(d.u)}><span class="k ${k}">${ic(kindIcon[k])}</span><span>${esc(d.t)}${sub ? `<small>${esc(sub)}</small>` : `<small>${kindLabel[k]}</small>`}</span>${isExternal(d.u) ? ic('ext', 'icon ext') : ''}</a></li>`;
  };

  /* ── Search index ── */
  const INDEX = [];
  const seenDoc = new Set();
  const blockText = b => [b.p, b.h, b.note, b.quote, ...(b.ul || []), ...(b.ol || []), ...(b.facts || []).flat(), ...(b.table || []).flat(),
    ...(b.timeline || []).flat(), ...(b.people || []).flatMap(x => [x.name, x.role]), b.person && b.person.name].filter(Boolean).join(' ');
  for (const [slug, pg] of Object.entries(PAGES)) {
    const sec = SEC[pg.section];
    INDEX.push({ type: 'Pages', title: pg.title, sub: `${sec.long} · ${pg.summary}`, url: pageUrl(slug), icon: sec.icon,
      hay: [pg.title, pg.keywords, pg.summary].join(' '), body: (pg.body || []).map(blockText).join(' ') });
    for (const d of pg.docs || []) {
      if (d.u.startsWith('#') || seenDoc.has(d.u + d.t)) continue;
      seenDoc.add(d.u + d.t);
      const k = kind(d.u);
      INDEX.push({ type: 'Documents & links', title: pg.special === 'journal' ? `Joondalup Journal ${d.t}` : d.t, sub: `${kindLabel[k]} · ${pg.title}${d.y ? ' · ' + d.y : ''}`, url: d.u, icon: kindIcon[k],
        hay: [d.t, pg.title, d.y, pg.special === 'journal' ? 'newsletter journal' : ''].join(' '), body: '' });
    }
    for (const b of pg.body || []) for (const p of b.people || (b.person ? [b.person] : [])) {
      INDEX.push({ type: 'People', title: p.name, sub: `${p.role} · ${pg.title}`, url: pageUrl(slug), icon: 'user', hay: `${p.name} ${p.role} ${pg.title} ${slug === 'jac-coaches' ? 'coach' : 'committee'}`, body: '' });
    }
  }
  for (const a of AGE_GROUPS) INDEX.push({ type: 'Age groups', title: `${a.replace('U', 'Under ')} (${a})`, sub: 'Coach, Facebook group and events', url: `#/age-groups/${a}`, icon: 'run', hay: `${a} age group coach coaches facebook events training`, body: '' });
  for (const [t, id] of EVENT_FB) INDEX.push({ type: 'Documents & links', title: `${t} Facebook group`, sub: 'Facebook · Event groups', url: FB(id), icon: 'fb', hay: `${t} facebook group`, body: '' });
  for (const p of PRODUCTS) INDEX.push({ type: 'Shop', title: p.name, sub: SITE.shopUrl ? p.tag : `$${p.price.toFixed(2)} · ${p.tag}`, url: p.url, icon: 'bag', hay: `${p.name} ${p.tag} shop buy`, body: '' });
  for (const s of SITE.sponsors.filter(s => s.profile)) INDEX.push({ type: 'Pages', title: `${s.name} (Gold sponsor)`, sub: s.tagline, url: `#/our-sponsors/${s.slug}`, icon: 'star', hay: `${s.name} sponsor gold ${s.tagline} ${s.profile.services.join(' ')}`, body: s.profile.about.join(' ') });
  INDEX.push({ type: 'Pages', title: 'Document library', sub: 'Every form, policy, program and result in one place', url: '#/documents', icon: 'folder', hay: 'documents library downloads pdf forms all files', body: '' });

  // "Under 10" and "U10" are treated as the same term everywhere.
  const norm = s => (s || '').toLowerCase().normalize('NFKD').replace(/[^\w\s]/g, ' ').replace(/\bunder\s+(\d{1,2})\b/g, 'u$1');
  const ALIAS = { u: 'under', xc: 'cross country', champs: 'championships', reg: 'registration', rego: 'registration', fees: 'fees', news: 'newsletter', comp: 'competition', pb: 'pb personal best' };
  function search(q, limit = 40) {
    const qn = norm(q).trim();
    if (!qn) return [];
    const terms = qn.split(/\s+/);
    const res = [];
    for (const e of INDEX) {
      const title = norm(e.title), hay = norm(e.hay), body = norm(e.body);
      let score = 0, ok = true;
      for (const t of terms) {
        const alt = ALIAS[t];
        const stem = t.length > 3 && t.endsWith('s') ? t.slice(0, -1) : null; // "spikes" also finds "spike"
        const hit = s => s.includes(t) || (alt && s.includes(alt)) || (stem && s.includes(stem));
        let s = 0;
        if (new RegExp(`\\b${stem || t}`).test(title)) s += 12; else if (hit(title)) s += 7;
        if (hit(hay)) s += 4;
        if (hit(body)) s += 1;
        if (!s) { ok = false; break; }
        score += s;
      }
      if (!ok) continue;
      if (title === qn) score += 30;
      if (e.type === 'Pages') score += 2;
      res.push({ ...e, score });
    }
    return res.sort((a, b) => b.score - a.score).slice(0, limit);
  }
  const hl = (s, q) => {
    let out = esc(s);
    for (const t of norm(q).split(/\s+/).filter(x => x.length > 1)) out = out.replace(new RegExp(`(${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'ig'), '<mark>$1</mark>');
    return out;
  };

  /* ── Chrome: header, drawer, footer ── */
  function renderChrome() {
    $('#topbar').innerHTML = `<div class="wrap">
      <a href="mailto:${SITE.email}">${ic('mail')}<span class="hide-sm">${SITE.email}</span></a>
      <a href="tel:${SITE.phone.replace(/\s/g, '')}">${ic('phone')}${SITE.phone}</a>
      <a href="${SITE.rosterSignup}" target="_blank" rel="noopener">${ic('hand')}Roster sign-up</a>
      <a href="${SITE.resultsHQ}" target="_blank" rel="noopener">${ic('chart')}Results HQ</a>
      <a href="${SITE.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${ic('fb')}</a>
      <a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ic('ig')}</a></div>`;
    const nav = SECTIONS.map(s => `<div>
      <button class="top" aria-expanded="false" aria-controls="m-${s.id}" data-sec="${s.id}">${s.title}${ic('chev', 'icon chev')}</button>
      <div class="menu" id="m-${s.id}">
        <div class="intro"><a href="#/${s.id}">${esc(s.long)} →</a>${esc(s.blurb)}</div>
        ${s.pages.map(p => `<a class="item" href="${pageUrl(p)}"><b>${esc(PAGES[p].title)}</b><span>${esc(PAGES[p].summary)}</span></a>`).join('')}
      </div></div>`).join('');
    $('#header').innerHTML = `<div class="wrap">
      <a class="brand" href="#/"><img src="${SITE.logo}" alt=""><span><b>Joondalup Athletics</b><small>${SITE.tagline}</small></span></a>
      <nav class="main" aria-label="Main">${nav}</nav>
      <button class="search-btn" data-open-search aria-label="Search the site">${ic('search')}<span class="lbl">Search…</span><kbd>⌘K</kbd></button>
      <a class="btn primary" href="${SITE.register}" target="_blank" rel="noopener">Register</a>
      <button class="burger" aria-label="Open menu" id="burger">${ic('menu')}</button></div>`;
    $('#drawer').innerHTML = `<div class="scrim" data-close></div><div class="panel" role="dialog" aria-label="Menu">
      <div class="head"><a class="brand" href="#/"><img src="${SITE.logo}" alt=""><b>JAC</b></a><button class="burger" style="display:block" data-close aria-label="Close menu">${ic('x')}</button></div>
      <button class="search-btn" data-open-search style="width:100%">${ic('search')}<span>Search the site…</span></button>
      ${SECTIONS.map(s => `<details><summary>${s.long}${ic('chev', 'icon chev')}</summary><a href="#/${s.id}"><b>Overview</b></a>${s.pages.map(p => `<a href="${pageUrl(p)}">${esc(PAGES[p].title)}</a>`).join('')}</details>`).join('')}
      <details><summary>More${ic('chev', 'icon chev')}</summary><a href="#/documents">Document library</a><a href="#/contact">Contact us</a></details>
      <div class="cta"><a class="btn primary" href="${SITE.register}" target="_blank" rel="noopener">Register now</a><a class="btn ghost" href="${SITE.rosterSignup}" target="_blank" rel="noopener">Roster sign-up</a><a class="btn ghost" href="${SITE.resultsHQ}" target="_blank" rel="noopener">Results HQ</a></div></div>`;
    $('#footer').innerHTML = `<div class="wrap"><div class="cols">
      <div class="contact"><h4>Joondalup Athletics Centre</h4>
        <p>${ic('pin')}<a href="${SITE.mapUrl}" target="_blank" rel="noopener">${SITE.address}</a></p>
        <p>${ic('mail')}<a href="mailto:${SITE.email}">${SITE.email}</a></p>
        <p>${ic('phone')}<a href="tel:${SITE.phone.replace(/\s/g, '')}">${SITE.phone}</a></p>
        <div class="social"><a href="${SITE.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${ic('fb')}</a><a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ic('ig')}</a></div></div>
      ${SECTIONS.filter(s => s.id !== 'shop').slice(0, 4).map(s => `<div><h4>${s.long}</h4><ul>${s.pages.slice(0, 7).map(p => `<li><a href="${pageUrl(p)}">${esc(PAGES[p].title)}</a></li>`).join('')}</ul></div>`).join('')}
      </div>
      <div class="foot-sponsors"><h4>Thank you to our sponsors</h4>
        <div class="fs-row gold">${SITE.sponsors.filter(s => s.tier === 'Gold').map(s => `<a href="#/our-sponsors/${s.slug}" title="${esc(s.name)} (Gold sponsor)"><img src="${s.img}" alt="${esc(s.name)}" loading="lazy"></a>`).join('')}</div>
        <div class="fs-row silver">${SITE.sponsors.filter(s => s.tier === 'Silver').map(s => s.url ? `<a href="${s.url}" target="_blank" rel="noopener" title="${esc(s.name)}"><img src="${s.img}" alt="${esc(s.name)}" loading="lazy"></a>` : `<span title="${esc(s.name)}"><img src="${s.img}" alt="${esc(s.name)}" loading="lazy"></span>`).join('')}</div></div>
      <div class="ack"><img src="${SITE.accreditation}" alt="Athletics West accreditation badge"><p>${SITE.acknowledgement}</p></div>
      <div class="legal">© ${TODAY.getFullYear()} Joondalup Athletics Centre · <a href="#/club">Our club</a> · <a href="#/policies">Policies</a> · <a href="#/documents">Document library</a> · <a href="#/shop">Shop</a></div></div>`;
  }

  const initials = n => n.split(/\s|&/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase();

  /* ── Page blocks ── */
  function block(b) {
    if (b.h) return `<h2>${md(b.h)}</h2>`;
    if (b.p && b.person) return `<div class="person"><img src="${b.person.img}" alt="${esc(b.person.name)}" loading="lazy"><div><h3>${esc(b.person.name)}</h3><p class="count">${esc(b.person.role)}</p><p>${md(b.p)}</p></div></div>`;
    if (b.p) return `<p>${md(b.p)}</p>`;
    if (b.ul) return `<ul>${b.ul.map(x => `<li>${md(x)}</li>`).join('')}</ul>`;
    if (b.ol) return `<ol>${b.ol.map(x => `<li>${md(x)}</li>`).join('')}</ol>`;
    if (b.note) return `<div class="note">${md(b.note)}</div>`;
    if (b.quote) return `<p class="quote">“${esc(b.quote)}”</p>`;
    if (b.facts) return `<dl class="facts">${b.facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${md(v)}</dd>`).join('')}</dl>`;
    if (b.table) return `<table class="t"><thead><tr>${b.table[0].map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${b.table.slice(1).map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    if (b.timeline) return `<ol class="timeline">${b.timeline.map(([d, t]) => `<li><b>${esc(d)}</b>${esc(t)}</li>`).join('')}</ol>`;
    if (b.coaches) return `<div class="coaches">${b.coaches.map(p => `<div class="coach">${p.img ? `<img src="${p.img}" alt="${esc(p.name)}" loading="lazy">` : `<span class="ph" aria-hidden="true">${esc(initials(p.name))}</span>`}<span><b>${esc(p.name)}</b><span>${esc(p.role)}</span></span></div>`).join('')}</div>`;
    if (b.people) return `<div class="people">${b.people.map(p => `<div class="p"><img src="${p.img}" alt="" loading="lazy"><b>${esc(p.name)}</b><span>${esc(p.role)}</span></div>`).join('')}</div>`;
    if (b.gallery) return `<div class="gallery">${b.gallery.map(g => `<figure><img src="${g.img}" alt="${esc(g.cap || '')}" loading="lazy" data-zoom>${g.cap ? `<figcaption>${esc(g.cap)}</figcaption>` : ''}</figure>`).join('')}</div>`;
    if (b.img) return `<figure class="${b.zoom ? 'zoom' : ''}"${b.small ? ' style="max-width:220px"' : ''}><img src="${b.img}" alt="${esc(b.alt || '')}" loading="lazy" data-zoom></figure>`;
    if (b.sponsors) return `<h2>Our sponsors</h2>${sponsorGrid()}`;
    if (b.season) return seasonTable();
    return '';
  }
  const sponsorTile = s => s.url
    ? `<a href="${s.url}" target="_blank" rel="noopener" title="${esc(s.name)}"><img src="${s.img}" alt="${esc(s.name)}" loading="lazy"></a>`
    : `<div title="${esc(s.name)}"><img src="${s.img}" alt="${esc(s.name)}" loading="lazy"></div>`;
  const goldCard = s => `<div class="gold-card">
      <a class="gold-logo" href="#/our-sponsors/${s.slug}" aria-label="About ${esc(s.name)}"><img src="${s.img}" alt="${esc(s.name)}" loading="lazy"></a>
      <div class="gold-body"><span class="gold-badge">${ic('star')}Gold sponsor</span><h4>${esc(s.name)}</h4><p>${esc(s.tagline || '')}</p>
        <div class="gold-links"><a class="btn primary sm" href="#/our-sponsors/${s.slug}">About ${esc(s.name)}</a>${s.url ? `<a class="btn ghost sm" href="${s.url}" target="_blank" rel="noopener">Visit website ${ic('ext')}</a>` : ''}</div></div>
    </div>`;
  const sponsorGrid = () => ['Gold', 'Silver', 'Bronze'].map(t => {
    const list = SITE.sponsors.filter(s => s.tier === t);
    if (!list.length) return '';
    if (t === 'Gold') return `<div class="sponsor-tier gold"><h3>Gold sponsors</h3><div class="gold-grid">${list.map(goldCard).join('')}</div></div>`;
    return `<div class="sponsor-tier ${t.toLowerCase()}"><h3>${t} sponsors</h3><div class="sponsor-grid">${list.map(sponsorTile).join('')}</div></div>`;
  }).join('');

  const seasonDate = e => {
    const f = (iso, opts) => new Date(iso + 'T00:00:00').toLocaleString('en-AU', opts);
    if (!e.end) return f(e.date, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    return `${f(e.date, { weekday: 'short', day: 'numeric', month: 'short' })} – ${f(e.end, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}`;
  };
  function seasonTable() {
    const today = PERTH_TODAY;
    return `<table class="t season"><thead><tr><th>Date</th><th>Event</th><th>Who</th><th>Where</th></tr></thead><tbody>${SEASON.map(e => {
      if (e.kind === 'break') return `<tr class="brk"><td colspan="4">${esc(e.title)}</td></tr>`;
      const past = (e.end || e.date) < today;
      const title = e.link ? `<a href="${e.link}">${esc(e.title)}</a>` : e.program ? `<a href="${e.program}" target="_blank" rel="noopener">${esc(e.title)}</a>` : esc(e.title);
      const who = e.who || (e.kind === 'jac' ? 'All age groups' : '');
      const where = e.where || (e.kind === 'jac' ? 'Arena Joondalup' : '');
      return `<tr class="${e.kind}${past ? ' past' : ''}"><td>${seasonDate(e)}</td><td>${title}${e.note && e.kind === 'off' ? `<small>${esc(e.note)}</small>` : ''}</td><td>${esc(who)}</td><td>${esc(where)}</td></tr>`;
    }).join('')}</tbody></table>`;
  }
  const fmtDate = iso => { const d = new Date(iso + 'T00:00:00'); return { day: d.getDate(), mon: d.toLocaleString('en-AU', { month: 'short' }), past: d < TODAY, yr: d.getFullYear() }; };

  function aside(slug, pg, extraDocs = '') {
    const sec = SEC[pg.section];
    const docs = (pg.docs || []);
    return `<aside class="side">
      ${docs.length || extraDocs ? `<div class="card"><h3>Documents & links</h3><ul class="doclist">${extraDocs}${docs.map(d => docItem(d, d.y && kind(d.u) === 'pdf' ? `PDF · ${d.y}` : null)).join('')}</ul></div>` : ''}
      <div class="card subnav-card"><h3>${esc(sec.long)}</h3><nav class="subnav" aria-label="${esc(sec.long)}">${sec.pages.map(p => `<a href="${pageUrl(p)}"${p === slug ? ' aria-current="page"' : ''}>${esc(PAGES[p].title)}</a>`).join('')}</nav></div>
    </aside>`;
  }

  function pager(slug, pg) {
    const list = SEC[pg.section].pages, i = list.indexOf(slug);
    const prev = list[i - 1], next = list[i + 1];
    return `<div class="pager">${prev ? `<a href="${pageUrl(prev)}"><small>← Previous</small><b>${esc(PAGES[prev].title)}</b></a>` : '<span></span>'}${next ? `<a href="${pageUrl(next)}" style="text-align:right"><small>Next →</small><b>${esc(PAGES[next].title)}</b></a>` : ''}</div>`;
  }

  function head(pg, crumbs) {
    const ev = pg.event ? `<div class="event-meta"><span>${ic('calendar')}${esc(pg.when)}</span><span>${ic('pin')}${esc(pg.where)}</span>${pg.state ? `<span>${ic('trophy')}Athletics West state event</span>` : ''}${fmtDate(pg.date).past ? `<span>${ic('clip')}Last held ${fmtDate(pg.date).yr} · new dates coming</span>` : ''}</div>` : '';
    const acts = (pg.actions || []).map(a => `<a class="btn ${a.primary ? 'primary' : 'ghost'}" href="${a.u}"${target(a.u)}>${esc(a.t)}</a>`).join('');
    return `<div class="wrap"><div class="crumbs"><a href="#/">Home</a>${crumbs.map(([t, u]) => ` / ${u ? `<a href="${u}">${esc(t)}</a>` : esc(t)}`).join('')}</div>
      <div class="page-head"><h1>${esc(pg.title)}</h1>${pg.summary ? `<p class="sum">${md(pg.summary)}</p>` : ''}${ev}${acts ? `<div class="actions">${acts}</div>` : ''}</div></div>`;
  }

  /* ── Views ── */
  function viewPage(slug) {
    const pg = PAGES[slug];
    const sec = SEC[pg.section];
    if (pg.special && SPECIAL[pg.special]) return SPECIAL[pg.special](slug, pg);
    document.title = `${pg.title} | Joondalup Athletics Centre`;
    const extra = pg.extra && EXTRA[pg.extra] ? EXTRA[pg.extra](pg) : '';
    const body = (pg.img ? `<img class="feature-img${pg.imgFull ? ' full' : ''}" src="${pg.img}" alt="${esc(pg.imgAlt || '')}"${pg.imgFull ? ' data-zoom' : ''}>` : '') + (pg.body || []).map(block).join('');
    return head(pg, [[sec.long, `#/${sec.id}`], [pg.title]]) +
      `<div class="wrap"><div class="layout"><article class="prose">${body || `<p>${md(pg.summary)}</p>`}${extra}${pager(slug, pg)}</article>${aside(slug, pg.extra === 'archive' ? { ...pg, docs: [] } : pg)}</div></div>`;
  }

  /* ── Extra content appended to normal pages ── */
  const photoSrc = id => /^(assets\/|https?:)/.test(id) ? id : IMG(id, 700);
  const photoGrid = (ids, alt) => `<div class="gallery">${ids.map(id => `<figure><img src="${photoSrc(id)}" alt="${esc(alt)}" loading="lazy" data-zoom></figure>`).join('')}</div>`;
  const EXTRA = {
    groups: pg => (pg.groups || []).map(g => `<h2>${esc(g.title)}</h2>${g.blurb ? `<p>${esc(g.blurb)}</p>` : ''}${g.slots ? `<div class="gallery">${g.photos.map(id => `<figure><img src="${photoSrc(id)}" alt="${esc(g.title)}" loading="lazy" data-zoom></figure>`).join('')}${Array.from({ length: Math.max(0, g.slots - g.photos.length) }, () => `<figure class="slot" aria-hidden="true"><span>Photo coming soon</span></figure>`).join('')}</div>` : g.photos.length ? photoGrid(g.photos, g.title) : `<div class="note">${esc(g.empty || 'Coming soon.')}</div>`}${(g.docs || []).length ? `<ul class="doclist card" style="padding:4px 12px">${g.docs.map(d => docItem(d)).join('')}</ul>` : ''}`).join(''),
    archive: pg => {
      const by = {};
      for (const d of pg.docs) (by[d.y || 'Other'] = by[d.y || 'Other'] || []).push(d);
      return Object.keys(by).sort().reverse().map(y => `<h2>${esc(y)} season</h2><ul class="doclist card" style="padding:4px 12px;margin-bottom:1.6em">${by[y].map(d => docItem(d, kind(d.u) === 'pdf' ? 'PDF' : null)).join('')}</ul>`).join('');
    },
    weekly: () => {
      const weeks = WEEKLY.length ? WEEKLY.map(w => `<section class="week card"><h2>${esc(w.title)}</h2>
        ${(w.awards || []).length ? `<h3>${ic('star')}Weekly awards</h3><ul>${w.awards.map(x => `<li>${md(x)}</li>`).join('')}</ul>` : ''}
        ${(w.records || []).length ? `<h3>${ic('trophy')}New records</h3><ul>${w.records.map(x => `<li>${md(x)}</li>`).join('')}</ul>` : ''}
        ${(w.photos || []).length ? photoGrid(w.photos, w.title) : ''}</section>`).join('')
        : `<div class="note">Weekly award winners and new centre records will be posted here each Saturday through the season.</div>`;
      const rb = GALLERY.find(g => g.id === 'records');
      return weeks + (rb && rb.photos.length ? `<h2>Record breakers</h2>${photoGrid(rb.photos, 'Record breakers')}` : '');
    },
  };

  function viewHub(id) {
    const s = SEC[id];
    document.title = `${s.long} | Joondalup Athletics Centre`;
    return head({ title: s.long, summary: s.blurb }, [[s.long]]) +
      `<div class="wrap"><div class="hub-list">${s.pages.map(p => {
        const pg = PAGES[p];
        const docs = (pg.docs || []).length;
        return `<a class="card" href="${pageUrl(p)}"><b>${esc(pg.title)}</b><span>${esc(pg.summary)}</span>
          <div class="meta">${pg.event ? `${ic('calendar')}${esc(pg.when)}` : docs ? `${ic('doc')}${docs} document${docs > 1 ? 's' : ''} & links` : ''}</div></a>`;
      }).join('')}</div></div>`;
  }

  function viewHome() {
    document.title = 'Joondalup Athletics Centre | Excellence in Athletics';
    const tw = SITE.thisWeek;
    const quick = [
      [`Register for ${SITE.seasonLabel}`, 'Join, renew or sign up for Tiny Tots', SITE.register, 'join'],
      [tw.off ? 'No competition this Saturday' : 'This Saturday’s program', tw.off ? tw.label : 'Events and start times', tw.url, 'clip'],
      ['Results HQ', 'Your athlete’s weekly results', SITE.resultsHQ, 'chart'],
      ['Roster sign-up', 'Book your volunteer shifts', SITE.rosterSignup, 'hand'],
      ['Season calendar', `Every date for ${SITE.seasonLabel}`, PAGES['competition-calendar'].docs[0].u, 'calendar'],
      ['Find your age group', 'Coach, Facebook group & events', '#/age-groups', 'run'],
      ['Training times', 'Age group & specialist schedules', '#/training', 'star'],
      ['Document library', 'Every form, policy & program', '#/documents', 'folder'],
    ];
    const events = Object.entries(PAGES).filter(([, p]) => p.event).sort((a, b) => a[1].date.localeCompare(b[1].date));
    return `
    <section class="hero"><div class="bg" style="background-image:url('${SITE.heroImage}')"></div>
      <div class="wrap">
        <span class="eyebrow">${ic('trophy', 'icon')}${SITE.award}</span>
        <h1>Run. Jump. Throw. <em>Belong.</em></h1>
        <p class="lead">Athletics for every age in Joondalup since 1992 — from Tiny Tots to Masters. Saturday competitions at Arena Joondalup, October to March.</p>
        <div class="ctas"><a class="btn primary" href="${SITE.register}" target="_blank" rel="noopener">Register for ${SITE.seasonLabel}</a><a class="btn on-dark" href="${SITE.rosterSignup}" target="_blank" rel="noopener">${ic('hand')}Parent roster sign-up</a></div>
        <div class="hero-search"><button data-open-search>${ic('search')}Search events, forms, policies, coaches…</button>
          <div class="chips">${['Fees', 'Program A', 'Program B', 'Training', 'Rosters', 'Centre Championships', 'Uniform', 'Newsletter'].map(t => `<a href="#/search?q=${encodeURIComponent(t)}">${t}</a>`).join('')}</div></div>
      </div></section>

    <div class="wrap this-week"><div class="card${tw.off ? ' off' : ''}">
      ${tw.date ? `<div class="date"><span>${new Date(tw.date + 'T00:00:00').toLocaleString('en-AU', { weekday: 'short' })}</span><b>${fmtDate(tw.date).day}</b><span>${fmtDate(tw.date).mon}</span></div>` : `<div class="date"><b>${ic('trophy')}</b></div>`}
      <div class="txt"><b>${tw.when ? `${tw.when}: ` : ''}${esc(tw.title)}</b><span>${esc(tw.note)}</span></div>
      <div class="tw-btns"><a class="btn purple" href="${tw.url}"${tw.url.startsWith('#') ? '' : ' target="_blank" rel="noopener"'}>${ic(tw.off ? 'calendar' : 'doc')}${esc(tw.label)}</a>${tw.off || !tw.date ? `<a class="btn ghost" href="#/competition-calendar">${ic('calendar')}Season calendar</a>` : `<a class="btn ghost" href="${SITE.rosterSignup}" target="_blank" rel="noopener">${ic('hand')}Volunteer this Saturday</a>`}</div></div></div>

    <section class="block"><div class="wrap">
      <div class="sec-head"><div><span class="kicker">Quick links</span><h2>What do you need today?</h2></div></div>
      <div class="grid g4 quick">${quick.map(([t, s, u, i]) => `<a class="card" href="${u}"${target(u)}><span class="ic">${ic(i)}</span><span><b>${t}</b><span>${s}</span></span></a>`).join('')}</div>
    </div></section>

    <section class="block alt"><div class="wrap">
      <div class="sec-head"><div><span class="kicker">New to JAC?</span><h2>Get started in four steps</h2></div><p>Age groups are based on year of birth, not school year. Athletes from age 6 compete; Tiny Tots is for 3 and 4 year olds.</p></div>
      <div class="grid g4 steps">
        <div class="card step"><h3>Find your age group</h3><p>Pick your child’s year of birth to see their age group, coaches and events.</p><a href="#/age-groups">Find your age group →</a></div>
        <div class="card step"><h3>Register</h3><p>Choose your membership. Fees, Tiny Tots and Come & Try details are on the registration page, and KidSport vouchers are accepted.</p><a href="#/registration-and-fees">Fees & registration →</a></div>
        <div class="card step"><h3>Join your group</h3><p>Request to join your age group’s Facebook group. That’s where training updates go.</p><a href="#/facebook-groups">Facebook groups →</a></div>
        <div class="card step"><h3>Gear up</h3><p>Grab a JAC singlet or polo, collect your bib, and read the Starter Guide.</p><a href="${SITE.starterGuide}" target="_blank" rel="noopener">Starter Guide (PDF) →</a></div>
      </div>
    </div></section>

    <section class="block"><div class="wrap">
      <div class="sec-head"><div><span class="kicker">Explore</span><h2>Everything in one place</h2></div><a class="btn ghost" href="#/documents">${ic('folder')}Browse all documents</a></div>
      <div class="grid g3 sections">${SECTIONS.map(s => `<a class="card sec" href="#/${s.id}"><span class="ic">${ic(s.icon)}</span><h3>${s.long}</h3><p>${esc(s.blurb)}</p><ul>${s.pages.slice(0, 5).map(p => `<li>${esc(PAGES[p].title)}</li>`).join('')}${s.pages.length > 5 ? `<li>+${s.pages.length - 5} more</li>` : ''}</ul></a>`).join('')}</div>
    </div></section>

    <section class="block alt"><div class="wrap">
      <div class="sec-head"><div><span class="kicker">Competitions</span><h2>Championships & state events</h2></div><p>Entry rules, dates and documents for every event our athletes can enter.</p></div>
      <div class="grid g3 events">${events.map(([slug, p]) => { const d = fmtDate(p.date); return `<a class="card ev" href="${pageUrl(slug)}"><span class="d"><b>${d.day}</b><span>${d.mon} ${String(d.yr).slice(2)}</span></span><span class="t"><b>${esc(p.title)}${p.state ? '<span class="badge state">State</span>' : ''}</b><span>${esc(p.where)} · ${esc(p.summary)}</span></span></a>`; }).join('')}</div>
    </div></section>

    <section class="block"><div class="wrap">
      <div class="award"><span class="trophy">${ic('trophy')}</span><div><h3>${SITE.award}</h3><p>Thank you to every athlete, coach, official and parent volunteer who made it happen.</p></div><a class="btn primary" href="#/about" style="margin-left:auto">About our club</a></div>
    </div></section>

    <section class="block"><div class="wrap">
      <div class="sec-head"><div><span class="kicker">Club life</span><h2>Photos from the track</h2></div><a class="btn ghost" href="#/club-life">See all photos</a></div>
      <div class="strip" tabindex="0" aria-label="Club photos, scroll sideways">${GALLERY.flatMap(g => g.photos.slice(0, 4).map(id => ({ id, g }))).slice(0, 14).map(({ id, g }) => `<a href="#/club-life" class="shot-tile"><img src="${IMG(id, 500)}" alt="${esc(g.title)}" loading="lazy"><span>${esc(g.title)}</span></a>`).join('')}</div>
    </div></section>

    <section class="block alt"><div class="wrap">
      <div class="sec-head"><div><span class="kicker">Thank you</span><h2>Our sponsors</h2></div><div class="sec-btns"><a class="btn ghost" href="#/our-sponsors">Meet our sponsors</a><a class="btn ghost" href="#/sponsorship">Become a sponsor</a></div></div>
      ${sponsorGrid()}
    </div></section>`;
  }

  function viewDocuments(q = '') {
    document.title = 'Document library | Joondalup Athletics Centre';
    const groups = SECTIONS.flatMap(s => s.pages.filter(p => (PAGES[p].docs || []).some(d => !d.u.startsWith('#'))).map(p => ({ sec: s, slug: p, pg: PAGES[p], docs: PAGES[p].docs.filter(d => !d.u.startsWith('#')) })))
      .sort((x, y) => (y.slug === 'policies') - (x.slug === 'policies'));  // Policies first
    const total = groups.reduce((n, g) => n + g.docs.length, 0);
    const html = head({ title: 'Document library', summary: `All ${total} forms, policies, programs, results and links from across the site, grouped by topic.` }, [['Document library']]) +
      `<div class="wrap" style="padding-bottom:72px"><div class="toolbar"><input id="docq" type="search" placeholder="Filter documents… e.g. policy, program, 2024" value="${esc(q)}" aria-label="Filter documents">
        <div class="chips" id="docchips"><button class="chip" aria-pressed="true" data-s="">All</button>${SECTIONS.map(s => `<button class="chip" aria-pressed="false" data-s="${s.id}">${s.title}</button>`).join('')}<button class="chip" aria-pressed="false" data-k="pdf">PDFs only</button></div></div>
        <p class="count" id="doccount"></p>
        <div class="lib" id="lib">${groups.map(g => `<div class="card grp" data-sec="${g.sec.id}"><h3><a href="${pageUrl(g.slug)}">${esc(g.pg.title)}</a> <span class="count">· ${esc(g.sec.title)}</span></h3><ul class="doclist">${g.docs.map(d => docItem(d, `${kindLabel[kind(d.u)]}${d.y ? ' · ' + d.y : ''}`).replace('<li>', `<li data-k="${kind(d.u)}" data-t="${esc(norm(d.t + ' ' + g.pg.title + ' ' + (d.y || '')))}">`)).join('')}</ul></div>`).join('')}</div></div>`;
    setTimeout(() => {
      let sec = '', pdf = false;
      const apply = () => {
        const qn = norm($('#docq').value).trim().split(/\s+/).filter(Boolean);
        let n = 0;
        $$('#lib .grp').forEach(g => {
          let any = 0;
          $$('li', g).forEach(li => {
            const show = (!sec || g.dataset.sec === sec) && (!pdf || li.dataset.k === 'pdf') && qn.every(t => li.dataset.t.includes(t));
            li.hidden = !show; if (show) any++;
          });
          g.hidden = !any; n += any;
        });
        $('#doccount').textContent = `Showing ${n} of ${total}`;
      };
      $('#docq').addEventListener('input', apply);
      $('#docchips').addEventListener('click', e => {
        const b = e.target.closest('.chip'); if (!b) return;
        if (b.dataset.k) { pdf = !pdf; b.setAttribute('aria-pressed', pdf); }
        else { sec = b.dataset.s; $$('#docchips .chip[data-s]').forEach(c => c.setAttribute('aria-pressed', c === b)); }
        apply();
      });
      apply();
    });
    return html;
  }

  function viewSearch(q) {
    document.title = `Search: ${q} | Joondalup Athletics Centre`;
    const r = search(q, 80);
    return head({ title: q ? `Results for “${q}”` : 'Search', summary: q ? `${r.length} result${r.length === 1 ? '' : 's'} across pages, documents, people and the shop.` : '' }, [['Search']]) +
      `<div class="wrap search-page" style="padding-bottom:72px"><div class="toolbar"><input id="sq" type="search" value="${esc(q)}" placeholder="Search the site" aria-label="Search the site" autofocus></div>
      <div class="results">${r.length ? resultsHTML(r, q) : `<div class="empty">No matches. Try a simpler word like “fees”, “U10” or “policy”, or browse the <a href="#/documents">document library</a>.</div>`}</div></div>`;
  }

  /* ── Special pages ── */
  const SPECIAL = {
    sponsors(slug, pg) {
      const sub = location.hash.split('/')[2];
      const sp = SITE.sponsors.find(s => s.slug === sub && s.profile);
      const side = `<aside class="side"><div class="card subnav-card"><h3>Our club</h3><nav class="subnav">${SEC.club.pages.map(p => `<a href="${pageUrl(p)}"${p === slug ? ' aria-current="page"' : ''}>${esc(PAGES[p].title)}</a>`).join('')}</nav></div></aside>`;
      if (!sp) {
        document.title = `${pg.title} | Joondalup Athletics Centre`;
        return head(pg, [['Our club', '#/club'], [pg.title]]) + `<div class="wrap"><div class="layout"><article class="prose">
          <p>Our sponsors help keep fees low, buy equipment and run events for hundreds of local athletes. When you need a service they offer, please think of them first and let them know you’re from Joondalup Athletics.</p>
          ${sponsorGrid()}
          <div class="note">Interested in supporting the club? See our <a href="#/sponsorship">sponsorship packages</a>.</div>
          ${pager(slug, pg)}</article>${side}</div></div>`;
      }
      const p = sp.profile;
      document.title = `${sp.name} | Gold sponsor | Joondalup Athletics Centre`;
      const others = SITE.sponsors.filter(s => s.tier === 'Gold' && s !== sp && s.profile);
      return head({ title: sp.name, summary: sp.tagline, actions: [{ t: p.cta.t, u: p.cta.u, primary: true }, { t: 'Visit website', u: sp.url }] }, [['Our club', '#/club'], ['Our sponsors', '#/our-sponsors'], [sp.name]]) +
        `<div class="wrap"><div class="layout"><article class="prose sponsor-profile">
          <div class="sp-hero"><img src="${sp.img}" alt="${esc(sp.name)} logo"><span class="gold-badge">${ic('star')}Proud Gold sponsor of Joondalup Athletics</span></div>
          <h2>About ${esc(sp.name)}</h2>${p.about.map(x => `<p>${md(x)}</p>`).join('')}
          <div class="sp-highlights">${p.highlights.map(([k, v]) => `<div><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join('')}</div>
          <h2>Services</h2><ul class="sp-services">${p.services.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
          <h2>Get in touch</h2><dl class="facts">${p.contact.map(([k, v, u]) => `<dt>${esc(k)}</dt><dd>${u ? `<a href="${u}"${u.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${esc(v)}</a>` : esc(v)}</dd>`).join('')}</dl>
          <p><a class="btn primary" href="${p.cta.u}" target="_blank" rel="noopener">${esc(p.cta.t)} ${ic('ext')}</a></p>
          ${others.length ? `<h2>Our other Gold sponsors</h2><div class="gold-grid">${others.map(goldCard).join('')}</div>` : ''}
          <p class="count"><a href="#/our-sponsors">← All our sponsors</a></p>
        </article>${side}</div></div>`;
    },
    gallery(slug, pg) {
      document.title = `${pg.title} | Joondalup Athletics Centre`;
      const groups = GALLERY.filter(g => g.photos.length);
      return head(pg, [['Our club', '#/club'], [pg.title]]) + `<div class="wrap" style="padding-bottom:72px">
        <nav class="chips" aria-label="Photo groups" style="margin-bottom:24px">${groups.map(g => `<a class="chip" href="#/club-life" data-jump="g-${g.id}">${esc(g.title)}</a>`).join('')}</nav>
        ${groups.map(g => `<section class="photo-group" id="g-${g.id}"><h2>${esc(g.title)}</h2><p class="count">${esc(g.blurb)}</p>
          <div class="gallery">${g.photos.map(id => `<figure><img src="${IMG(id, 700)}" alt="${esc(g.title)}" loading="lazy" data-zoom></figure>`).join('')}</div></section>`).join('')}
      </div>`;
    },
    agegroups(slug, pg) {
      const sel = location.hash.split('/')[2];
      const a = AGE_GROUPS.includes(sel) ? sel : null;
      document.title = `${a ? a.replace('U', 'Under ') : pg.title} | Joondalup Athletics Centre`;
      const years = Array.from({ length: 34 }, (_, i) => SEASON_YEAR - 3 - i);
      let card = '';
      if (a) {
        const d = AGE[a];
        const n = a.replace('U', 'Under ');
        card = `<div class="grid g2">
          <div class="card ag-card"><h3>${ic('user')}Coaches</h3>${d.coaches ? `<dl class="facts" style="margin:0"><dt>${n} Girls</dt><dd>${esc(d.coaches.Girls)}</dd><dt>${n} Boys</dt><dd>${esc(d.coaches.Boys)}</dd></dl>` : `<p class="count">From Under 13, athletes train in specialist event groups. See <a href="#/jac-coaches">specialist coaches</a> and the <a href="#/training">training schedule</a>.</p>`}</div>
          <div class="card ag-card"><h3>${ic('fb')}Facebook groups</h3><ul class="doclist">${docItem({ t: `${+a.slice(1) >= 15 ? 'U15+' : a} Girls`, u: FB(d.fb.Girls) })}${docItem({ t: `${+a.slice(1) >= 15 ? 'U15+' : a} Boys`, u: FB(d.fb.Boys) })}</ul></div>
          <div class="card ag-card"><h3>${ic('doc')}Events you can do</h3><ul class="doclist">${docItem({ t: `${n} event specifications`, u: d.spec })}${docItem({ t: 'Program A & B', u: '#/competition-programs' })}</ul></div>
          <div class="card ag-card"><h3>${ic('star')}Coaching &amp; officiating</h3><ul class="doclist">${docItem({ t: 'Become a coach (Athletics West)', u: 'https://www.athleticswest.com.au/coaches/become-a-coach' })}${docItem({ t: 'Officiating (Athletics West)', u: 'https://www.athleticswest.com.au/get-started/officiating/' })}${docItem({ t: 'Officiating videos (Little Athletics)', u: 'https://www.littleathletics.com.au/education-training/video-resources/officiating-video-resouces/' })}${docItem({ t: 'All coach & officials resources', u: '#/education' })}</ul></div>
          <div class="card ag-card"><h3>${ic('calendar')}Training</h3><ul class="doclist">${docItem({ t: 'Age Group Training Schedule', u: PAGES.training.docs[0].u })}${+a.slice(1) >= 10 ? docItem({ t: 'Event Training Schedule', u: PAGES.training.docs[1].u }) : ''}</ul></div>
        </div>`;
      }
      return head({ ...pg, title: a ? `${a.replace('U', 'Under ')} hub` : pg.title }, [['Join', '#/join'], [pg.title, '#/age-groups'], ...(a ? [[a]] : [])]) +
        `<div class="wrap" style="padding-bottom:72px">
        <div class="card yr"><label for="by"><b>Not sure?</b> Year of birth:</label><select id="by"><option value="">Choose…</option>${years.map(y => `<option>${y}</option>`).join('')}</select><output id="byout"></output>
          <span class="count" style="flex-basis:100%">Based on the club's official <a href="${AGE_GUIDE.url}" target="_blank" rel="noopener">${AGE_GUIDE.season} Age Group Guide</a>.</span></div>
        <nav class="ag-pick" aria-label="Age groups">${AGE_GROUPS.map(g => `<a href="#/age-groups/${g}"${g === a ? ' aria-current="page"' : ''}>${g}</a>`).join('')}</nav>
        ${card || '<p class="count">Choose an age group above.</p>'}</div>`;
    },
    fbgroups(slug, pg) {
      document.title = `${pg.title} | Joondalup Athletics Centre`;
      const ag = AGE_GROUPS.slice(0, 9).map(a => { const lbl = a === 'U15' ? 'U15+' : a; return [[`${lbl} Girls`, AGE[a].fb.Girls], [`${lbl} Boys`, AGE[a].fb.Boys]]; }).flat();
      const extra = `<li style="padding:6px 4px;font-size:.8rem;color:var(--ink-3);font-weight:700;text-transform:uppercase;letter-spacing:.08em">Main page</li>${docItem({ t: 'Joondalup Athletics on Facebook', u: SITE.facebook })}`;
      return head(pg, [['Join', '#/join'], [pg.title]]) + `<div class="wrap"><div class="layout"><article class="prose">${(pg.body || []).map(block).join('')}
        <h2>Age group groups</h2><div class="grid g2" style="margin-bottom:1.4em">${ag.map(([t, id]) => `<ul class="doclist card" style="padding:4px 12px">${docItem({ t, u: FB(id) })}</ul>`).join('')}</div>
        <h2>Event groups</h2><div class="grid g2">${EVENT_FB.map(([t, id]) => `<ul class="doclist card" style="padding:4px 12px">${docItem({ t, u: FB(id) })}</ul>`).join('')}</div>
        ${pager(slug, pg)}</article>${aside(slug, pg, extra)}</div></div>`;
    },
    journal(slug, pg) {
      document.title = `${pg.title} | Joondalup Athletics Centre`;
      const by = {};
      for (const d of pg.docs) (by[d.y] = by[d.y] || []).push(d);
      const latest = pg.docs[0];
      const issues = Object.keys(by).length ? Object.entries(by).map(([y, ds]) => `<h2>${y} season</h2><div class="grid g3" style="margin-bottom:1.6em">${ds.map(d => `<ul class="doclist card" style="padding:2px 12px">${docItem(d, 'PDF')}</ul>`).join('')}</div>`).join('') : `<div class="note">${pg.season} issues will appear here as they're published. Members receive each issue by email.</div>`;
      return head({ ...pg, actions: latest ? [{ t: `Read the latest — ${latest.t}`, u: latest.u, primary: true }] : [] }, [['Our club', '#/club'], [pg.title]]) +
        `<div class="wrap"><div class="layout"><article class="prose">${pg.body.map(block).join('')}
        ${issues}
        ${pager(slug, pg)}</article><aside class="side"><div class="card subnav-card"><h3>Our club</h3><nav class="subnav">${SEC.club.pages.map(p => `<a href="${pageUrl(p)}"${p === slug ? ' aria-current="page"' : ''}>${esc(PAGES[p].title)}</a>`).join('')}</nav></div></aside></div></div>`;
    },
    contact(slug, pg) {
      document.title = `${pg.title} | Joondalup Athletics Centre`;
      return head(pg, [['Our club', '#/club'], [pg.title]]) + `<div class="wrap"><div class="layout"><article class="prose">
        <div class="grid g2" style="margin-bottom:24px">
          <a class="card quick" style="display:block" href="mailto:${SITE.email}"><span style="display:flex;gap:14px;padding:18px"><span class="ic">${ic('mail')}</span><span><b>General enquiries</b><span>${SITE.email}</span></span></span></a>
          <a class="card quick" style="display:block" href="tel:${SITE.phone.replace(/\s/g, '')}"><span style="display:flex;gap:14px;padding:18px"><span class="ic">${ic('phone')}</span><span><b>Phone</b><span>${SITE.phone}</span></span></span></a>
          <a class="card quick" style="display:block" href="mailto:${SITE.fundraisingEmail}"><span style="display:flex;gap:14px;padding:18px"><span class="ic">${ic('star')}</span><span><b>Sponsorship & fundraising</b><span>${SITE.fundraisingEmail}</span></span></span></a>
          <a class="card quick" style="display:block" href="${SITE.mapUrl}" target="_blank" rel="noopener"><span style="display:flex;gap:14px;padding:18px"><span class="ic">${ic('pin')}</span><span><b>Find us</b><span>${SITE.address}</span></span></span></a>
        </div>
        <h2>Where we compete</h2><p>Saturday competitions and training are held at Arena Joondalup. See the <a href="#/competition-site-map">competition site map</a> for where each event takes place.</p>
        <h2>Follow us</h2><p>Club news is posted on our <a href="${SITE.facebook}" target="_blank" rel="noopener">Facebook page</a> and <a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram</a>. Members should also join their <a href="#/facebook-groups">age group Facebook group</a>.</p>
        <h2>Who to talk to</h2><p>Questions about competitions, rosters or the club? Any <a href="#/committee">committee member</a> is happy to help.</p>
        </article>${aside(slug, pg)}</div></div>`;
    },
    shop(slug, pg) {
      document.title = `${pg.title} | Joondalup Athletics Centre`;
      return head(pg, [[pg.title]]) + `<div class="wrap" style="padding-bottom:72px">
        ${SITE.shopUrl ? `<p style="margin:0 0 24px"><a class="btn primary" href="${SITE.shopUrl}" target="_blank" rel="noopener">${ic('bag')}Shop online</a></p>` : ''}<div class="products">${PRODUCTS.map(p => `<a class="card prod" href="${p.url}" target="_blank" rel="noopener"><div class="ph">${p.img ? `<img src="${p.img}" alt="${esc(p.name)}" loading="lazy"${p.img2 ? ` onmouseover="this.src='${p.img2}'" onmouseout="this.src='${p.img}'"` : ''}>` : ic('bag')}</div><div class="info"><small>${p.tag}</small><b>${esc(p.name)}</b>${SITE.shopUrl ? '' : `<span class="price">$${p.price.toFixed(2)}</span>`}</div></a>`).join('')}</div>
        <p class="count">${SITE.shopUrl ? 'Prices, sizes and stock are in the online shop.' : 'Buying opens the product in the current club store.'} Need a size? See the <a href="#/sizing-charts">sizing charts</a>. Uniform rules are on the <a href="#/uniforms">Uniforms</a> page.</p></div>`;
    },
  };

  /* ── Search palette ── */
  const pal = $('#palette');
  let sel = 0, lastRes = [];
  function resultsHTML(r, q) {
    const groups = {};
    r.forEach((x, i) => (groups[x.type] = groups[x.type] || []).push([x, i]));
    return Object.entries(groups).map(([t, xs]) => `<div class="grp-t">${t}</div>${xs.map(([x, i]) => `<a href="${esc(x.url)}"${target(x.url)} data-i="${i}" aria-selected="${i === sel}"><span class="k">${ic(x.icon)}</span><span style="min-width:0"><b>${hl(x.title, q)}</b><small>${hl(x.sub, q)}</small></span></a>`).join('')}`).join('');
  }
  const suggestions = () => `<div class="grp-t">Popular</div>${[['Registration & fees', '#/registration-and-fees', 'join'], ['Find your age group', '#/age-groups', 'run'], ['Competition programs', '#/competition-programs', 'clip'], ['Training', '#/training', 'calendar'], ['Parent rosters', '#/parent-roster-information', 'hand'], ['Policies', '#/policies', 'doc'], ['Document library', '#/documents', 'folder']].map(([t, u, i]) => `<a href="${u}"><span class="k">${ic(i)}</span><span><b>${t}</b></span></a>`).join('')}`;
  function openSearch(q = '') {
    pal.classList.add('open');
    const inp = $('#pq'); inp.value = q; renderPal(); inp.focus();
    document.body.style.overflow = 'hidden';
  }
  function closeSearch() { pal.classList.remove('open'); document.body.style.overflow = ''; }
  function renderPal() {
    const q = $('#pq').value;
    sel = 0; lastRes = search(q, 30);
    $('#pres').innerHTML = !q.trim() ? suggestions() : lastRes.length ? resultsHTML(lastRes, q) + `<a href="#/search?q=${encodeURIComponent(q)}"><span class="k">${ic('search')}</span><span><b>See all results for “${esc(q)}”</b></span></a>` : `<div class="empty">No matches for “${esc(q)}”.<br>Try “fees”, “U10”, “policy” or “results”.</div>`;
  }
  function movePal(d) {
    const links = $$('#pres a'); if (!links.length) return;
    sel = (sel + d + links.length) % links.length;
    links.forEach((a, i) => a.setAttribute('aria-selected', i === sel));
    links[sel].scrollIntoView({ block: 'nearest' });
  }

  /* ── Router ── */
  function route() {
    const h = decodeURIComponent(location.hash.slice(2));
    const [path, qs] = h.split('?');
    const slug = path.split('/')[0];
    const q = new URLSearchParams(qs || '').get('q') || '';
    let html;
    if (!slug) html = viewHome();
    else if (slug === 'search') html = viewSearch(q);
    else if (slug === 'documents') html = viewDocuments(q);
    else if (PAGES[slug]) html = viewPage(slug); // a page wins if a section shares its address (e.g. /shop)
    else if (SEC[slug]) html = viewHub(slug);
    else if (slug in REDIRECTS) { location.replace(`#/${REDIRECTS[slug]}`); return; }
    else html = head({ title: 'Page not found', summary: 'That page has moved or doesn’t exist. Try searching for it.' }, [['Not found']]) + `<div class="wrap" style="padding-bottom:72px"><button class="btn primary" data-open-search>${ic('search')}Search the site</button></div>`;
    $('#main').innerHTML = html;
    closeSearch(); closeMenus(); $('#drawer').classList.remove('open');
    const activeSec = PAGES[slug]?.section || (SEC[slug] ? slug : '');
    $$('nav.main button.top').forEach(b => b.classList.toggle('on', b.dataset.sec === activeSec));
    window.scrollTo(0, 0);
    $('#main').focus({ preventScroll: true });
    const sq = $('#sq');
    if (sq) {
      sq.addEventListener('keydown', e => { if (e.key === 'Enter') location.hash = `#/search?q=${encodeURIComponent(sq.value)}`; });
      if (q) { sq.focus(); sq.setSelectionRange(q.length, q.length); }
    }
    const by = $('#by');
    if (by) by.addEventListener('change', () => {
      const y = +by.value; if (!y) { $('#byout').textContent = ''; return; }
      const r = AGE_GUIDE.groupFor(y);
      $('#byout').innerHTML = `→ <a href="${r.link}">${esc(r.label)}</a> for ${AGE_GUIDE.season}`;
    });
  }

  function closeMenus() { $$('nav.main button.top').forEach(b => { b.setAttribute('aria-expanded', 'false'); $('#' + b.getAttribute('aria-controls')).classList.remove('open'); }); }

  /* ── Boot ── */
  renderChrome();
  document.addEventListener('click', e => {
    if (e.target.closest('[data-open-search]')) { e.preventDefault(); $('#drawer').classList.remove('open'); openSearch(); return; }
    const top = e.target.closest('nav.main button.top');
    if (top) { const open = top.getAttribute('aria-expanded') !== 'true'; closeMenus(); if (open) { top.setAttribute('aria-expanded', 'true'); $('#' + top.getAttribute('aria-controls')).classList.add('open'); } return; }
    if (!e.target.closest('.menu')) closeMenus();
    if (e.target.closest('#burger')) $('#drawer').classList.add('open');
    if (e.target.closest('#drawer [data-close]')) $('#drawer').classList.remove('open');
    if (e.target.closest('#palette .scrim, #palette .esc')) closeSearch();
    // On phones, open outside links in the same tab so the Back button still works.
    const ext = e.target.closest('a[target="_blank"]');
    if (ext && matchMedia('(pointer: coarse)').matches) ext.removeAttribute('target');
    const z = e.target.closest('[data-zoom]');
    if (z) { openLightbox(z); return; }
    if (e.target.closest('#lightbox .lb-prev')) { lbStep(-1); return; }
    if (e.target.closest('#lightbox .lb-next, #lightbox img')) { lbStep(1); return; }
    if (e.target.closest('#lightbox')) closeLightbox();
  });
  /* Lightbox: swipe, arrow keys or tap to move through every photo in the gallery. */
  const lb = $('#lightbox');
  lb.insertAdjacentHTML('beforeend', `<button class="lb-btn lb-close" type="button" aria-label="Close">✕</button><button class="lb-btn lb-prev" type="button" aria-label="Previous photo">‹</button><button class="lb-btn lb-next" type="button" aria-label="Next photo">›</button><span class="lb-count"></span>`);
  let lbList = [], lbIdx = 0;
  const big = src => src.replace(/w_\d+,h_\d+/, 'w_1600,h_1600');
  function lbShow() {
    const img = lb.querySelector('img');
    img.src = big(lbList[lbIdx].src);
    img.alt = lbList[lbIdx].alt || '';
    lb.querySelector('.lb-count').textContent = lbList.length > 1 ? `${lbIdx + 1} / ${lbList.length}` : '';
    lb.classList.toggle('single', lbList.length < 2);
  }
  function openLightbox(img) {
    const scope = img.closest('.photo-group') ? img.closest('main') : (img.closest('.gallery, .strip') || img.parentElement);
    lbList = Array.from(scope.querySelectorAll('[data-zoom]'));
    lbIdx = Math.max(0, lbList.indexOf(img));
    lbShow(); lb.classList.add('open');
  }
  function lbStep(d) { if (lbList.length < 2) return closeLightbox(); lbIdx = (lbIdx + d + lbList.length) % lbList.length; lbShow(); }
  function closeLightbox() { lb.classList.remove('open'); }
  let tx = null, ty = null;
  lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; tx = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { lbStep(dx < 0 ? 1 : -1); e.preventDefault(); }
    else if (dy > 80) { closeLightbox(); e.preventDefault(); }
  });
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.classList.contains('open') ? closeSearch() : openSearch(); }
    else if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
    else if (e.key === 'Escape') { closeSearch(); closeMenus(); $('#drawer').classList.remove('open'); $('#lightbox').classList.remove('open'); }
    else if ($('#lightbox').classList.contains('open') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) lbStep(e.key === 'ArrowRight' ? 1 : -1);
  });
  $('#pq').addEventListener('input', renderPal);
  $('#pq').addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); movePal(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); movePal(-1); }
    else if (e.key === 'Enter') { const a = $$('#pres a')[sel]; if (a) { e.preventDefault(); a.click(); closeSearch(); } }
  });
  $('#pres').addEventListener('click', e => { if (e.target.closest('a')) closeSearch(); });
  const toTop = document.createElement('button');
  toTop.className = 'to-top'; toTop.type = 'button'; toTop.setAttribute('aria-label', 'Back to top'); toTop.hidden = true;
  toTop.innerHTML = ic('chev');
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
  document.body.appendChild(toTop);
  addEventListener('scroll', () => { toTop.hidden = scrollY < 700; }, { passive: true });
  document.addEventListener('click', e => { const j = e.target.closest('[data-jump]'); if (j) { e.preventDefault(); document.getElementById(j.dataset.jump)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); } });
  window.addEventListener('hashchange', route);
  route();
})();
