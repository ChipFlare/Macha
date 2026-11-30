const $ = s => document.querySelector(s), m = window.macha;
const h = (t, p = {}, ...k) => { const e = Object.assign(document.createElement(t), p); e.append(...k); return e; };
const IC = { back: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>', fwd: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>', reload: '<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>', plus: '<path d="M5 12h14"/><path d="M12 5v14"/>', x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>', book: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>', shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>', panel: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>', chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>', globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>', spark: '<path d="M12 3v18"/><path d="M3 12h18"/><path d="m5.6 5.6 12.8 12.8"/><path d="m18.4 5.6-12.8 12.8"/>', ring: '<circle cx="12" cy="12" r="8"/><path d="M12 4a5 5 0 0 1 0 16 5 5 0 0 1 0-16"/>', star: '<path d="M12 2c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z"/>', send: '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>', download: '<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>', pin: '<path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>', pointer: '<path d="M12.586 12.586 19 19"/><path d="M3.688 3.037a.497.497 0 0 0-.651.651l6.5 15.998a.501.501 0 0 0 .947-.062l1.569-6.083a2 2 0 0 1 1.448-1.479l6.124-1.579a.5.5 0 0 0 .063-.947z"/>', kbd: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="M6 8h.01"/><path d="M10 8h.01"/><path d="M14 8h.01"/><path d="M18 8h.01"/><path d="M7 16h10"/>', down: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>', check: '<path d="M20 6 9 17l-5-5"/>', copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>', trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>', vol: '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>', mute: '<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M22 9l-6 6"/><path d="M16 9l6 6"/>', clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>', sliders: '<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>' };
const svg = (n, c = '') => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); e.setAttribute('viewBox', '0 0 24 24'); e.setAttribute('class', c); e.innerHTML = IC[n]; return e; };
let wallKey = null, cfgJ = '', onCfg = null, last = [], H = [], st = { vertical: true, space: 0, spaces: [{ emoji: '🏠', name: 'Personal' }], adblock: true, blocked: 0, cfg: { theme: 'light', engine: 'duckduckgo', accent: '#2f7d4f', layout: 'side', page: 'card', field: 'full', tint: '', wall: '', drawing: 'none', sw: 244, startup: 'continue', lazy: true, preload: true, profile: null, ai: null } };
document.querySelectorAll('[data-ic]').forEach(b => { b.append(svg(b.dataset.ic)); if (b.dataset.act) b.onclick = () => m.send(b.dataset.act); });
document.querySelectorAll('[data-nav]').forEach(b => b.onclick = () => m.send('nav', b.dataset.nav));
const EMO = [['😀', 'Smileys', '😀 grin|😃 smile|😄 happy|😁 beam|😆 laugh|😅 sweat|🤣 rofl|😂 joy|🙂 slight|😉 wink|😊 blush|😇 angel|🥰 love|😍 heart eyes|😘 kiss|😋 yum|😎 cool|🤩 star struck|🥳 party|😏 smirk|😌 relieved|🤔 think|😐 neutral|😴 sleep|🤯 mind blown|😭 cry|😡 angry|🥶 cold|🤗 hug|🙃 upside|🫡 salute|🙌 hands|👍 thumbs up|👋 wave|🙏 pray|💪 strong'],
  ['🐶', 'Animals', '🐶 dog|🐱 cat|🐭 mouse|🐰 rabbit|🦊 fox|🐻 bear|🐼 panda|🐨 koala|🐯 tiger|🦁 lion|🐮 cow|🐷 pig|🐸 frog|🐵 monkey|🐧 penguin|🦉 owl|🦋 butterfly|🐝 bee|🐢 turtle|🐙 octopus|🐬 dolphin|🐳 whale|🌵 cactus|🌲 tree|🌱 seedling|🌸 blossom|🌻 sunflower|🍀 clover|🍃 leaf'],
  ['🍵', 'Food', '🍎 apple|🍌 banana|🍇 grapes|🍓 strawberry|🥑 avocado|🍕 pizza|🍔 burger|🍟 fries|🌮 taco|🍣 sushi|🍜 noodles|🍩 donut|🍪 cookie|🎂 cake|🍫 chocolate|☕ coffee|🍵 tea matcha|🧋 boba|🍺 beer|🍷 wine'],
  ['⚽', 'Activity', '⚽ soccer|🏀 basketball|🎾 tennis|🎮 game|🎲 dice|🎯 target|🎨 art paint|🎬 movie|🎤 mic|🎧 headphones|🎸 guitar|🎹 piano|🏋️ gym|🚴 bike|🏊 swim|🧘 yoga|🏆 trophy'],
  ['🏠', 'Places', '🏠 home house|🏢 office|🏫 school|🏥 hospital|🏖️ beach|🏔️ mountain|🌍 earth world|🌙 moon|⭐ star|☀️ sun|🌈 rainbow|🔥 fire|❄️ snow|⚡ bolt|🚗 car|✈️ plane|🚀 rocket|🚲 bicycle|🚢 ship'],
  ['💡', 'Objects', '💡 idea bulb|💻 laptop computer|📱 phone|⌚ watch|📷 camera|📚 books|📝 note|✏️ pencil|📌 pin|🔒 lock|🔑 key|🛒 cart shopping|💼 briefcase work|🧰 toolbox|⚙️ gear|🔍 search|💰 money|🎁 gift|📦 package|🧪 science|💊 health'],
  ['❤️', 'Symbols', '❤️ heart|🧡 orange heart|💛 yellow heart|💚 green heart|💙 blue heart|💜 purple heart|🖤 black heart|✨ sparkles|💫 dizzy|✅ check|❌ cross|💯 hundred|🔔 bell|🎵 music|♻️ recycle|🏳️ flag']].map(([i, n, s]) => [i, n, s.split('|').map(x => { const k = x.indexOf(' '); return [x.slice(0, k), x.slice(k + 1)]; })]);
function emoPicker(anchor, pick) {
  document.querySelector('#emo')?.remove();
  const box = h('div', { id: 'emo' }), q = h('input', { className: 'fld', placeholder: 'Search emoji' }), tabs = h('div', { className: 'etabs' }), grid = h('div', { className: 'egrid' });
  const draw = (cat, text = '') => { grid.innerHTML = ''; const list = text ? EMO.flatMap(c => c[2]).filter(e => e[1].includes(text.toLowerCase())) : EMO[cat][2];
    list.forEach(([e]) => grid.append(h('button', { textContent: e, onclick: () => { pick(e); box.remove(); } }))); if (!list.length) grid.append(h('small', { textContent: 'Nothing found' })); };
  EMO.forEach((c, i) => tabs.append(h('button', { textContent: c[0], title: c[1], onclick: () => { q.value = ''; draw(i); } }))); q.oninput = () => draw(0, q.value.trim());
  box.append(q, tabs, grid); (anchor.closest('#welcome') || document.body).append(box); const r = anchor.getBoundingClientRect(); box.style.left = Math.max(8, Math.min(r.left, innerWidth - 336)) + 'px'; box.style.top = Math.min(r.bottom + 6, innerHeight - 330) + 'px'; draw(0); q.focus();
  setTimeout(() => document.addEventListener('mousedown', function f(e) { if (!box.contains(e.target)) { box.remove(); document.removeEventListener('mousedown', f); } }), 0);
}
const emojiBtn = (v, f) => { const b = h('button', { className: 'emobtn', textContent: v, title: 'Pick an emoji' }); b.get = () => b.textContent; b.onclick = () => emoPicker(b, x => { b.textContent = x; f && f(x); }); return b; };
const hostOf = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
const addr = $('#addr');
function ctxMenu(e, t) { e.preventDefault(); $('#cm')?.remove(); const mk = (l, f) => h('button', { textContent: l, onclick: () => { cm.remove(); m.send('overlay', false); f(); } });
  const cm = h('div', { id: 'cm' }, mk(t.pinned ? 'Unpin tab' : 'Pin tab', () => m.send('pin', t.id)), mk('Duplicate tab', () => m.send('dup', t.id)), mk('Copy link', () => m.send('copy', t.url)), mk('Close tab', () => m.send('close', t.id)));
  cm.style.left = Math.max(4, Math.min(e.clientX, innerWidth - 200)) + 'px'; cm.style.top = Math.min(e.clientY, innerHeight - 190) + 'px'; document.body.append(cm); m.send('overlay', true);
  setTimeout(() => document.addEventListener('mousedown', function f(ev) { if (!cm.contains(ev.target)) { cm.remove(); m.send('overlay', false); document.removeEventListener('mousedown', f); } }), 0); }
const dropId = e => { e.preventDefault(); document.body.classList.remove('dragging'); const t = last.find(x => x.id === +e.dataTransfer.getData('text/plain')); return t; };
$('#pins').ondragover = $('#list').ondragover = e => e.preventDefault();
$('#pins').ondrop = e => { const t = dropId(e); if (t && !t.pinned) m.send('pin', t.id); };
$('#list').ondrop = e => { const t = dropId(e); if (t && t.pinned) m.send('pin', t.id); };
$('#bDl').onclick = () => lib('downloads'); m.on('dls', d => $('#bDl').classList.toggle('busy', d.some(x => x.state === 'progressing')));
const DRAW = { browser: ['🌐', '🔍', '⭐'], life: ['🌱', '🌸', '☀️'], halloween: ['🎃', '👻', '🦇'] };
const drawUrl = k => { const e = DRAW[k]; if (!e) return 'none'; return 'url("data:image/svg+xml,' + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><g font-size='26' opacity='.22'><text x='10' y='40'>${e[0]}</text><text x='80' y='80'>${e[1]}</text><text x='20' y='120'>${e[2]}</text></g></svg>`) + '")'; };
// website icon: the page's favicon, else the site's /favicon.ico, else a globe
const globe = () => h('div', { className: 'fav' }, svg('globe', 'g'));
function fav(t) {
  let src = t.icon; if (!src && /^https?:/.test(t.url || '')) try { src = new URL(t.url).origin + '/favicon.ico'; } catch {}
  if (!src) return globe();
  const i = h('img', { className: 'fav', src }); i.onerror = () => i.replaceWith(globe()); return i;
}
function syncTb() { if (!$('#welcome').hidden) return; const cv = document.createElement('canvas'); cv.width = cv.height = 1; const g = cv.getContext('2d'); g.fillStyle = getComputedStyle(document.body).backgroundColor; g.fillRect(0, 0, 1, 1);
  const [r, gg, b] = g.getImageData(0, 0, 1, 1).data; m.send('tb', '#' + [r, gg, b].map(v => v.toString(16).padStart(2, '0')).join(''), 0.299 * r + 0.587 * gg + 0.114 * b < 140 ? '#f2f2ee' : '#1f1f1c'); }
matchMedia('(prefers-color-scheme: dark)').onchange = () => setTimeout(syncTb, 80); setTimeout(syncTb, 600);
let uiInit = false;
function applyUi(c) { const rs = document.documentElement.style, b = document.body.classList, T = (k, on) => b.toggle(k, !!on);
  rs.setProperty('--rowh', { compact: '32px', comfortable: '38px', spacious: '46px' }[c.density] || '38px'); rs.setProperty('--fs', (c.fs || 14) + 'px'); rs.setProperty('--rad', (c.radius == null ? 12 : c.radius) + 'px');
  rs.setProperty('--gap', (c.page === 'edge' ? 0 : (c.gap == null ? 8 : c.gap)) + 'px'); rs.setProperty('--rowr', (c.rowR == null ? 10 : c.rowR) + 'px'); rs.setProperty('--pillr', (c.pillR == null ? 11 : c.pillR) + 'px'); rs.setProperty('--pcols', c.pcols || 3); rs.setProperty('--pw', (c.aiPanelW || 316) + 'px');
  const ff = { serif: 'Georgia,"Times New Roman",serif', mono: 'ui-monospace,Consolas,monospace', rounded: '"Nunito","Segoe UI Variable Display","Segoe UI",system-ui,sans-serif' }[c.fontFamily]; ff ? rs.setProperty('--font', ff) : rs.removeProperty('--font');
  T('nofav', c.showFavicons === false); T('cb-always', c.closeBtn === 'always'); T('cb-never', c.closeBtn === 'never'); T('nopin', c.showPinBtn === false); T('nospace', c.showSpaceLabel === false); T('nontr', c.showNewTabRow === false);
  T('h-hist', c.topHistory === false); T('h-dl', c.topDownloads === false); T('h-set', c.topSettings === false); T('h-read', c.footReader === false); T('h-shield', c.footShield === false); T('h-ai', c.footAssist === false);
  T('noanim', c.animations === false); T('hc', c.highContrast); T('focusring', c.focusRing); T('noshadow', c.cardShadow === false); T('centeraddr', c.centerAddress);
  if (!uiInit) { uiInit = true; $('#ctx').checked = c.aiUsePage !== false; $('#agent').checked = !!c.aiAgentDefault; setTimeout(() => { syncTg(); ctxPill(); }, 0); } }
let sig = '', known = new Set();
function render() {
  const mine0 = last.filter(t => t.space === st.space), sg = JSON.stringify([mine0.map(t => [t.id, t.title, t.icon, t.pinned, t.active, t.loading, t.url, t.audible, t.muted]), st.space, st.spaces]);
  if (sg === sig) return; sig = sg;
  const mine = last.filter(t => t.space === st.space), pins = $('#pins'), list = $('#list');
  pins.innerHTML = list.innerHTML = '';
  const drag = t => ({ draggable: true, ondragstart: e => { e.dataTransfer.setData('text/plain', t.id); document.body.classList.add('dragging'); }, ondragend: () => document.body.classList.remove('dragging'), oncontextmenu: e => ctxMenu(e, t) });
  mine.filter(t => t.pinned).forEach(t => pins.append(h('div', { className: 'tile' + (t.active ? ' active' : '') + (t.loading ? ' loading' : ''), title: t.title, onclick: () => m.send('switch', t.id), ...drag(t) }, fav(t))));
  list.append(h('div', { className: 'row', title: 'New tab', onclick: () => st.cfg.newTabMode === 'page' ? m.send('new') : spotlight('new') }, svg('plus'), h('span', { textContent: 'New tab' })));
  mine.filter(t => !t.pinned).forEach(t => list.append(h('div', { className: 'row' + (t.active ? ' active' : '') + (t.loading ? ' loading' : '') + (known.has(t.id) ? '' : ' fresh'), onclick: () => m.send('switch', t.id), onauxclick: () => st.cfg.middleClose !== false && m.send('close', t.id), ...drag(t) },
    fav(t), h('span', { textContent: t.title }), (st.cfg.showAudio !== false && (t.audible || t.muted)) ? h('button', { className: 'aud', title: t.muted ? 'Unmute tab' : 'Mute tab', onclick: e => { e.stopPropagation(); m.send('mute', t.id); } }, svg(t.muted ? 'mute' : 'vol')) : '', h('button', { title: 'Pin tab', className: 'pinb', onclick: e => { e.stopPropagation(); m.send('pin', t.id); } }, svg('pin')), h('button', { title: 'Close', className: 'xb', onclick: e => { e.stopPropagation(); m.send('close', t.id); } }, svg('x')))));
  mine.forEach(t => known.add(t.id));
  const a = last.find(t => t.active); if (a && document.activeElement !== addr) addr.value = a.url;
  const ws = a && (a.url.match(/chromewebstore\.google\.com\/detail\/[^/]*\/([a-p]{32})/) || [])[1], wb = $('#wsBtn'); wb.hidden = !ws; wb.dataset.id = ws || '';
  $('#sec').hidden = !(a && /^http:/.test(a.url));
  const sp = st.spaces[st.space] || st.spaces[0]; $('#spname').textContent = sp.emoji + '  ' + sp.name;
  const box = $('#spaces'); box.innerHTML = '';
  st.spaces.forEach((s, i) => box.append(h('button', { textContent: s.emoji, title: s.name, className: i === st.space ? 'on' : '', onclick: () => m.send('space', i) })));
}
$('#wsBtn').onclick = async e => { const b = e.target; b.textContent = 'Adding...'; b.textContent = (await m.invoke('ext-add', b.dataset.id)).slice(0, 40); setTimeout(() => b.textContent = 'Add to Macha', 3000); };
m.on('tabs', l => { last = l; render(); });
m.on('state', s => { st = s; modelLine(); if (!!s.cfg.ai?.has !== hadAi) { hadAi = !!s.cfg.ai?.has; if (!msgs.length) paintEmpty(); } document.body.classList.toggle('c', !s.vertical && s.cfg.layout !== 'top'); document.body.classList.toggle('p', !!s.panelOpen);
  const c = s.cfg, rs = document.documentElement.style; rs.setProperty('--acc', c.accent); rs.setProperty('--sw', (c.sw || 244) + 'px'); applyUi(c); setTimeout(glowSync, 0);
  document.body.classList.toggle('top', c.layout === 'top'); document.body.classList.toggle('edge', c.page === 'edge'); document.body.classList.toggle('compact', c.field === 'compact');
  rs.setProperty('--tintbg', c.tint ? `color-mix(in srgb, ${c.tint} 22%, var(--bg))` : 'var(--bg)'); rs.setProperty('--draw', drawUrl(c.drawing));
  if (c.wall !== wallKey) { wallKey = c.wall; m.invoke('wall-get').then(u => rs.setProperty('--wall', u ? `url(${u})` : 'none')); }
  const cj = JSON.stringify(c); if (cj !== cfgJ) { cfgJ = cj; onCfg && onCfg(); setTimeout(syncTb, 80); }
  const b = $('#shield'); b.classList.toggle('on', s.adblock); b.dataset.n = s.blocked || ''; b.title = 'Ad blocker: ' + (s.adblock ? 'on, ' + s.blocked + ' blocked' : 'off'); render(); });
// overlays
const show = (node, sm) => { const c = $('#card'); c.className = sm ? 'sm' : ''; c.innerHTML = ''; c.append(node); $('#ov').hidden = false; m.send('overlay', true); };
const hide = () => { $('#ov').hidden = true; m.send('overlay', false); }; $('#ov').onclick = e => { if (e.target.id === 'ov') hide(); };
const row = (l, n) => h('div', { className: 'set' }, h('label', { textContent: l }), n);
let curTab = 'history';
const NAV = [['history', 'History'], ['downloads', 'Downloads'], ['extensions', 'Extensions'], '-', ['profile', 'Profile'], ['general', 'General'], ['appearance', 'Appearance'], ['spaces', 'Spaces'], ['search', 'Search'], ['privacy', 'Privacy'], ['permissions', 'Site permissions'], ['autofill', 'Autofill'], ['ai', 'AI assistant'], ['reader', 'Reading mode'], ['access', 'Accessibility'], ['shortcuts', 'Shortcuts'], ['performance', 'Performance'], ['advanced', 'Chromium engine'], ['developers', 'Developers'], ['about', 'About']];
const PAGE = Object.fromEntries(NAV.filter(k => k !== '-'));
function lib(tab = 'history', quiet) {
  if (tab === 'settings') tab = 'appearance'; curTab = tab; onCfg = () => { if (!$('#ov').hidden) lib(curTab, true); };
  const nav = h('div', { className: 'nav' }), body = h('div', { className: 'body' + (quiet ? ' q' : '') }), q = h('input', { className: 'fld', placeholder: 'Search settings' });
  const items = NAV.map(k => k === '-' ? h('hr') : h('button', { className: 'nb' + (k[0] === tab ? ' on' : ''), textContent: k[1], onclick: () => lib(k[0]) }));
  const fillBody = () => { body.replaceChildren(h('h1', { className: 'm3t', textContent: PAGE[tab] || tab })); V[tab](body); };
  q.oninput = () => { const s = q.value.trim().toLowerCase(); if (!s) return fillBody();
    const hit = SCHEMA.filter(r => (r[4] + ' ' + (r[7] || '') + ' ' + r[1]).toLowerCase().includes(s)).slice(0, 40), pg = NAV.filter(k => k !== '-' && k[1].toLowerCase().includes(s));
    body.replaceChildren(h('h1', { className: 'm3t', textContent: 'Search results' }), ...pg.map(k => h('button', { className: 'it res', onclick: () => lib(k[0]) }, h('div', { className: 'tx' }, h('b', { textContent: k[1] }), h('small', { textContent: 'Settings page' })))),
      ...hit.map(r => h('button', { className: 'it res', onclick: () => lib(r[0]) }, h('div', { className: 'tx' }, h('b', { textContent: r[4] }), h('small', { textContent: (PAGE[r[0]] || r[0]) + '  >  ' + r[1] })))), (!hit.length && !pg.length) ? h('div', { className: 'empty3', textContent: 'No settings match.' }) : ''); };
  nav.append(h('div', { className: 'm3h', textContent: 'Settings' }), q, ...items); fillBody(); show(h('div', { className: 'lib' }, nav, body));
}
const mini = (c, w = 84, hh = 54) => {
  const tp = c.layout === 'top', g = c.page === 'edge' ? 0 : 4, cp = c.field === 'compact';
  const bx = (a, cls, r) => h('i', { className: cls, style: `left:${a[0]}%;top:${a[1]}%;width:${a[2]}%;height:${a[3]}%;border-radius:${r || 2}px` });
  const pg = tp ? [g, 22, 100 - 2 * g, 78 - g] : [29, g, 71 - g, 100 - 2 * g], pl = tp ? (cp ? [32, 13, 28, 6] : [16, 13, 56, 6]) : (cp ? [8, 8, 13, 5] : [3, 8, 23, 5]);
  return h('div', { className: 'mini', style: `width:${w}px;height:${hh}px` }, bx(tp ? [0, 0, 100, 22] : [0, 0, 29, 100], 'mc'), bx(pg, 'mp', g ? 4 : 0), bx(pl, 'mf', 4));
};
const pickOpt = (title, key, ch, c) => row(title, h('div', { className: 'chips' }, ...ch.map(([v, l]) => h('button', { className: 'th' + (c[key] === v ? ' on' : ''), onclick: () => m.send('cfg', { [key]: v }) }, mini({ ...c, [key]: v }), h('small', { textContent: l })))));
const swatches = (cur, list, key) => h('div', { className: 'chips' }, ...list.map(a => h('button', { className: 'sw' + (a === cur ? ' on' : '') + (a ? '' : ' none'), style: a ? 'background:' + a : '', title: a || 'None', onclick: () => m.send('cfg', { [key]: a }) })));
const TINTS = ['', '#7aa2f7', '#e07a9b', '#e6b450', '#7cc78d', '#b08be0', '#6fb7c4', '#9a9a9a'], ACCS = ['#2f7d4f', '#3b6fd8', '#c2569b', '#d98a2b', '#7a5fd0'];
const themeChips = c => h('div', { className: 'chips' }, ...[['light', 'Light'], ['dark', 'Dark'], ['system', 'System']].map(([k, l]) => h('button', { className: 'chip' + (c.theme === k ? ' on' : ''), textContent: l, onclick: () => m.send('cfg', { theme: k }) })));
const tog = (label, on, f) => h('div', { className: 'trow' }, h('span', { textContent: label }), h('button', { className: 'sw3' + (on ? ' on' : ''), role: 'switch', 'aria-checked': String(!!on), onclick: f }));
const isDarkCfg = c => c.theme === 'dark' || (c.theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
const imgSrc = c => `img/lay-${c.layout === 'top' ? 'top' : 'side'}-${c.page === 'edge' ? 'edge' : 'card'}-${c.field === 'compact' ? 'compact' : 'full'}-${isDarkCfg(c) ? 'dark' : 'light'}.jpg`;
const pickImg = (title, key, ch, c) => row(title, h('div', { className: 'imgs' }, ...ch.map(([v, l]) => h('button', { className: 'imgopt' + (c[key] === v ? ' on' : ''), onclick: () => m.send('cfg', { [key]: v }) }, h('img', { src: imgSrc({ ...c, [key]: v }), alt: l }), h('small', { textContent: l })))));
const pvImage = c => { const reg = c.layout === 'top' ? 'left:0;top:0;width:100%;height:10.4%' : 'left:0;top:0;width:19.4%;height:100%';
  return h('div', { className: 'pvimgw' }, h('img', { className: 'pvimg', src: imgSrc(c), alt: '' }), c.tint ? h('i', { className: 'tintov', style: reg + ';background:' + c.tint }) : '', c.drawing && c.drawing !== 'none' ? h('i', { className: 'drwov', style: reg + ';background-image:' + drawUrl(c.drawing) }) : ''); };
const look = c => [row('Theme', themeChips(c)), pickImg('Tabs', 'layout', [['top', 'On top'], ['side', 'Sidebar']], c), pickImg('Page', 'page', [['edge', 'Edge to edge'], ['card', 'Card']], c), pickImg('Field', 'field', [['full', 'Full'], ['compact', 'Compact']], c)];
const colorsUI = c => [row('Accent color', swatches(c.accent, ACCS, 'accent')), row('Background color', h('div', { className: 'chips' }, swatches(c.tint, TINTS, 'tint'), h('input', { type: 'color', value: c.tint || '#7aa2f7', onchange: e => m.send('cfg', { tint: e.target.value }) }))),
  row('Wallpaper image', h('div', { className: 'chips' }, h('button', { className: 'btn', textContent: 'Choose image', onclick: () => m.invoke('wall-pick') }), c.wall ? h('button', { className: 'btn ghost', textContent: 'Remove', onclick: () => m.send('cfg', { wall: '' }) }) : '')),
  row('Drawings', h('div', { className: 'chips' }, ...[['none', 'None'], ['browser', 'Browser'], ['life', 'Life'], ['halloween', 'Halloween']].map(([k, l]) => h('button', { className: 'chip' + (c.drawing === k ? ' on' : ''), textContent: l, onclick: () => m.send('cfg', { drawing: k }) }))))];
const V = {
  async history(b) { const all = await m.invoke('hist'); const q = h('input', { className: 'fld', placeholder: 'Search history' }), l = h('div');
    const draw = () => { l.innerHTML = ''; all.filter(x => (x.title + x.url).toLowerCase().includes(q.value.toLowerCase())).slice(0, 100).forEach(x => l.append(h('div', { className: 'it', onclick: () => { hide(); m.send('new', x.url); } }, fav(x), h('div', { className: 'tx' }, h('b', { textContent: x.title || x.url }), h('small', { textContent: x.url })), h('small', { textContent: new Date(x.t).toLocaleString() })))); };
    q.oninput = draw; draw(); b.append(q, h('button', { className: 'btn ghost', textContent: 'Clear history', onclick: () => { m.send('hist-clear'); all.length = 0; draw(); } }), l); },
  async downloads(b) { const d = await m.invoke('dls-get'); b.append(h('button', { className: 'btn ghost', textContent: 'Open downloads folder', onclick: () => m.send('dl-folder') }));
    if (!d.length) b.append(h('div', { className: 'empty3', textContent: 'No downloads yet.' }));
    d.forEach(x => { const done = x.state === 'completed', view = /\.(pdf|html?|png|jpe?g|gif|webp|svg|txt)$/i.test(x.name);
      b.append(h('div', { className: 'set dl' }, h('div', { className: 'tx' }, h('b', { textContent: x.name }), h('small', { textContent: done ? 'Completed' : x.state === 'progressing' ? Math.round(100 * x.got / (x.total || 1)) + '%' : x.state })),
        done ? h('div', { className: 'chips' }, h('button', { className: 'btn', textContent: 'Open', onclick: () => m.send('dl-open', x.path) }), view ? h('button', { className: 'btn ghost', textContent: 'Open in Macha', onclick: () => { hide(); m.send('dl-tab', x.path); } }) : '', h('button', { className: 'btn ghost', textContent: 'Show in folder', onclick: () => m.send('dl-show', x.path) })) : '')); }); },
  autofill(b) { const c = st.cfg, F = [['name', 'Full name'], ['email', 'Email'], ['phone', 'Phone'], ['org', 'Company'], ['address', 'Street address'], ['city', 'City'], ['region', 'State / region'], ['zip', 'Postal code'], ['country', 'Country']], ins = {}, g = h('div', { className: 'grid2' });
    F.forEach(([k, l]) => { ins[k] = h('input', { className: 'fld', value: (c.autofill || {})[k] || '' }); g.append(h('label', { className: 'tf' }, h('small', { textContent: l }), ins[k])); });
    b.append(h('small', { textContent: 'Saved on this computer only. Macha offers a Fill button on matching form fields, and nothing is filled until you click it.' }), row('Offer to fill forms', tog('Autofill', c.autofillOn, () => m.send('cfg', { autofillOn: !c.autofillOn }))), g,
      h('button', { className: 'btn', textContent: 'Save details', onclick: () => { const o = {}; F.forEach(([k]) => o[k] = ins[k].value.trim()); m.send('cfg', { autofill: o }); } }), h('small', { textContent: 'Passwords and payment cards are not saved.' })); },
  async extensions(b) { const msg = h('small'), inp = h('input', { className: 'fld', placeholder: 'Chrome Web Store link or extension ID' });
    const list = h('div'), draw = async () => { list.innerHTML = ''; (await m.invoke('ext-list')).forEach(x => list.append(h('div', { className: 'it' }, h('div', { className: 'tx' }, h('b', { textContent: x.name })), h('button', { className: 'btn ghost', textContent: 'Remove', onclick: () => { m.send('ext-del', x.id); setTimeout(draw, 200); } })))); };
    b.append(h('button', { className: 'btn ghost', textContent: 'Browse Chrome Web Store', onclick: () => { hide(); m.send('new', 'https://chromewebstore.google.com'); } }), inp,
      h('button', { className: 'btn', textContent: 'Add', onclick: async () => { msg.textContent = 'Adding...'; msg.textContent = await m.invoke('ext-add', inp.value); draw(); } }), msg, list); draw(); },
  profile(b) { const c = st.cfg.profile || { name: '', emoji: '🙂' }, em = emojiBtn(c.emoji), nm = h('input', { className: 'fld', value: c.name, placeholder: 'Your name' });
    b.append(h('h2', { textContent: c.emoji + '  ' + (c.name || 'Your profile') }), h('small', { textContent: 'Your profile lives on this computer. There is no cloud account or sync.' }), row('Name and avatar', h('div', { className: 'row2' }, em, nm)), h('button', { className: 'btn', textContent: 'Save', onclick: () => m.send('cfg', { profile: { name: nm.value.trim(), emoji: em.get() || '🙂' } }) })); },
  appearance(b) { const c = st.cfg; b.append(...look(c), ...colorsUI(c), row('Sidebar width', h('input', { type: 'range', min: 200, max: 340, value: c.sw || 244, onchange: e => m.send('cfg', { sw: +e.target.value }) }))); },
  spaces(b) { const sp = h('div'); st.spaces.forEach((s, i) => sp.append(h('div', { className: 'it' }, h('div', { className: 'tx' }, h('b', { textContent: s.emoji + '  ' + s.name })), st.spaces.length > 1 ? h('button', { className: 'btn ghost', textContent: 'Delete', onclick: () => { m.send('space-del', i); hide(); } }) : ''))); b.append(sp, h('button', { className: 'btn', textContent: 'New space', onclick: newSpace })); },
  search(b) { const c = st.cfg, s = h('select', { className: 'fld', onchange: () => m.send('cfg', { engine: s.value }) }), u = h('input', { className: 'fld', placeholder: 'https://example.com/search?q={q}', value: c.engineUrl || '', onchange: e => m.send('cfg', { engineUrl: e.target.value }) });
    [['duckduckgo', 'DuckDuckGo'], ['google', 'Google'], ['bing', 'Bing'], ['custom', 'Custom URL']].forEach(([k, l]) => s.append(h('option', { value: k, textContent: l, selected: k === c.engine }))); b.append(row('Search engine', s), row('Custom search URL (use {q})', u)); },
  ai(b) { b.append(row('Connect an agent', aiForm(st.cfg.ai, null, true))); },
  privacy(b) { const msg = h('small'); b.append(row('Ad blocker', tog('Block ads and trackers', st.adblock, () => m.send('adblock'))), row('Browsing data', h('div', { className: 'chips' }, h('button', { className: 'btn ghost', textContent: 'Clear history', onclick: () => { m.send('hist-clear'); msg.textContent = 'History cleared.'; } }), h('button', { className: 'btn ghost', textContent: 'Clear cookies and cache', onclick: async () => msg.textContent = await m.invoke('clear-data') }))), msg); },
  performance(b) { const c = st.cfg; b.append(row('On startup', h('div', { className: 'chips' }, ...[['continue', 'Continue where I left off'], ['new', 'Open a new tab']].map(([k, l]) => h('button', { className: 'chip' + (c.startup === k ? ' on' : ''), textContent: l, onclick: () => m.send('cfg', { startup: k }) })))),
    row('Fast start', tog('Load restored tabs only when opened', c.lazy, () => m.send('cfg', { lazy: !c.lazy }))), row('Preload', tog('Connect to sites as you type', c.preload, () => m.send('cfg', { preload: !c.preload })))); },
  developers(b) { b.append(h('button', { className: 'btn ghost', textContent: 'Toggle DevTools for this tab', onclick: () => { hide(); m.send('devtools'); } }), h('button', { className: 'btn ghost', textContent: 'Open data folder', onclick: () => m.send('open-data') })); },
  async about(b) { const v = await m.invoke('about'); b.append(h('div', { className: 'logo', style: 'width:64px;height:64px;margin:8px 0' }, h('img', { src: '../build/ico.png', alt: 'Macha' })), h('h2', { textContent: 'Macha ' + v.macha }), h('small', { textContent: `Chromium ${v.chrome}  |  Electron ${v.electron}` }),
    h('small', { textContent: 'Design inspired by Yab (Apache License 2.0). Macha is independent and not affiliated with Yab. Toolbar icons: Lucide (ISC).' }), h('button', { className: 'btn ghost', textContent: 'Reset all settings', onclick: () => m.send('cfg-reset') })); }
};
function ctl(r, c) { const [, , key, type, , def, ex] = r, v = c[key] == null ? def : c[key], send = x => m.send('cfg', { [key]: x });
  if (type === 'sw') return h('button', { className: 'sw3' + (v ? ' on' : ''), role: 'switch', 'aria-checked': String(!!v), onclick: () => send(!v) });
  if (type === 'sel') { const s = h('select', { className: 'fld sm', onchange: () => send(s.value) }); ex.forEach(([k, l]) => s.append(h('option', { value: k, textContent: l, selected: String(k) === String(v) }))); return s; }
  if (type === 'rng') { const out = h('span', { className: 'rv', textContent: v + (ex[3] || '') }), i = h('input', { type: 'range', min: ex[0], max: ex[1], step: ex[2], value: v, oninput: () => out.textContent = i.value + (ex[3] || ''), onchange: () => send(+i.value) }); return h('div', { className: 'rng' }, i, out); }
  if (type === 'area') return h('textarea', { className: 'fld area', placeholder: ex || '', value: v, onchange: e => send(e.target.value) });
  return h('input', { className: 'fld sm' + (type === 'key' ? ' key' : ''), placeholder: ex || '', value: v, onchange: e => send(e.target.value.trim()) }); }
function schemaPage(b, page) { let grp = null, card = null;
  SCHEMA.filter(r => r[0] === page).forEach(r => { if (r[1] !== grp) { grp = r[1]; b.append(h('h3', { className: 'm3g', textContent: grp })); card = h('div', { className: 'm3card' }); b.append(card); }
    card.append(h('div', { className: 'li' + (r[3] === 'area' ? ' wide' : '') }, h('div', { className: 'lt' }, h('b', { textContent: r[4] }), r[7] ? h('small', { textContent: r[7] }) : ''), ctl(r, st.cfg))); }); }
const histHost = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
Object.assign(V, {
  general(b) { schemaPage(b, 'general'); }, search(b) { schemaPage(b, 'search'); }, permissions(b) { b.append(h('small', { textContent: 'Choose what sites may do. "Ask me" shows a prompt each time.' })); schemaPage(b, 'permissions'); },
  reader(b) { schemaPage(b, 'reader'); }, access(b) { schemaPage(b, 'access'); }, performance(b) { schemaPage(b, 'performance'); }, advanced(b) { b.append(h('small', { textContent: 'Macha runs on the Chromium engine. These switches are Chromium command-line options, applied when Macha starts.' })); schemaPage(b, 'advanced'); },
  shortcuts(b) { schemaPage(b, 'shortcuts'); b.append(h('button', { className: 'btn ghost', textContent: 'Reset shortcuts', onclick: () => m.send('cfg', Object.fromEntries(SCHEMA.filter(r => r[0] === 'shortcuts').map(r => [r[2], r[5]]))) }), h('small', { textContent: 'Use names like Ctrl+Shift+T, Alt+Left or F11.' })); },
  appearance(b) { const c = st.cfg; b.append(h('h3', { className: 'm3g', textContent: 'Look' }), ...look(c).slice(0, 1), ...colorsUI(c), h('h3', { className: 'm3g', textContent: 'Layout' }), ...look(c).slice(1), row('Sidebar width', h('input', { type: 'range', min: 200, max: 340, value: c.sw || 244, onchange: e => m.send('cfg', { sw: +e.target.value }) }))); schemaPage(b, 'appearance'); },
  privacy(b) { schemaPage(b, 'privacy'); const msg = h('small'); b.append(h('h3', { className: 'm3g', textContent: 'Clear data now' }), h('div', { className: 'm3card' }, h('div', { className: 'li wide' }, h('div', { className: 'chips' }, h('button', { className: 'btn ghost', textContent: 'Clear history', onclick: () => { m.send('hist-clear'); msg.textContent = 'History cleared.'; } }), h('button', { className: 'btn ghost', textContent: 'Clear cookies and cache', onclick: async () => msg.textContent = await m.invoke('clear-data') })), msg))); },
  ai(b) { b.append(row('Connect an agent', aiForm(st.cfg.ai, null, true))); schemaPage(b, 'ai'); },
  async history(b) { let all = await m.invoke('hist'); const q = h('input', { className: 'fld', placeholder: 'Search history' }), l = h('div', { className: 'hl' }), sel = h('select', { className: 'fld sm' }, ...[['3600000', 'Last hour'], ['86400000', 'Last 24 hours'], ['604800000', 'Last 7 days'], ['0', 'All time']].map(([v, t]) => h('option', { value: v, textContent: t })));
    const draw = () => { l.innerHTML = ''; const s = q.value.toLowerCase(), list = all.filter(x => (x.title + x.url).toLowerCase().includes(s)); if (!list.length) l.append(h('div', { className: 'empty3', textContent: 'Nothing here.' }));
      list.slice(0, 200).forEach(x => { const host = histHost(x.url);
        l.append(h('div', { className: 'it hi', onclick: () => { hide(); m.send('new', x.url); } }, fav(x), h('div', { className: 'tx' }, h('b', { textContent: x.title || x.url }), h('small', { textContent: host + '   ' + new Date(x.t).toLocaleString() })),
          h('button', { className: 'ib txt', title: 'Remove every visit to ' + host, textContent: 'Forget site', onclick: e => { e.stopPropagation(); m.send('hist-del', { host }); all = all.filter(y => histHost(y.url) !== host); draw(); } }),
          h('button', { className: 'ib', title: 'Remove from history', onclick: e => { e.stopPropagation(); m.send('hist-del', { url: x.url }); all = all.filter(y => y.url !== x.url); draw(); } }, svg('trash')))); }); };
    q.oninput = draw; draw(); b.append(q, h('div', { className: 'chips tools' }, sel, h('button', { className: 'btn ghost', textContent: 'Clear', onclick: () => { if (sel.value === '0') { m.send('hist-clear'); all = []; } else { m.send('hist-del', { since: +sel.value }); all = all.filter(x => x.t < Date.now() - (+sel.value)); } draw(); } })), l); },
  async about(b) { const v = await m.invoke('about'), msg = h('small'); b.append(h('div', { className: 'logo', style: 'width:64px;height:64px;margin:4px 0' }, h('img', { src: '../build/ico.png', alt: 'Macha' })), h('h2', { textContent: 'Macha ' + v.macha }), h('small', { textContent: `Chromium ${v.chrome}  |  Electron ${v.electron}` }),
    h('small', { textContent: 'Design inspired by Yab (Apache License 2.0). Macha is independent and not affiliated with Yab. Toolbar icons: Lucide (ISC).' }),
    h('div', { className: 'chips' }, h('button', { className: 'btn ghost', textContent: 'Export settings', onclick: async () => msg.textContent = await m.invoke('cfg-export') }), h('button', { className: 'btn ghost', textContent: 'Import settings', onclick: async () => msg.textContent = await m.invoke('cfg-import') }), h('button', { className: 'btn ghost', textContent: 'Reset all settings', onclick: () => m.send('cfg-reset') })), msg); }
});
function aiForm(ai, done, big) {
  const P = { claude: ['Claude', 'claude-sonnet-5-5', 'https://console.anthropic.com/settings/keys', ['claude-sonnet-5-5', 'claude-opus-5-5', 'claude-haiku-5-5'], 'claude.svg'], openai: ['ChatGPT', 'gpt-4o', 'https://platform.openai.com/api-keys', ['gpt-4o', 'gpt-4o-mini', 'gpt-4.1', 'o4-mini'], 'openai.svg'], gemini: ['Gemini', 'gemini-2.0-flash', 'https://aistudio.google.com/apikey', ['gemini-2.0-flash', 'gemini-2.5-flash', 'gemini-2.5-pro'], 'gemini-color.svg'], custom: ['Custom', '', '', [], ''] };
  let prov = ai?.provider || 'claude';
  const tiles = h('div', { className: big ? 'tiles' : 'chips' }), model = h('input', { className: 'fld', placeholder: 'Model name', autocomplete: 'off' }), dl = h('datalist', { id: 'dl' + Math.random().toString(36).slice(2) }), base = h('input', { className: 'fld', placeholder: 'Base URL, e.g. http://localhost:11434/v1' });
  model.setAttribute('list', dl.id); const key = h('input', { className: 'fld', type: 'password', placeholder: ai?.has ? 'Key saved. Type to replace it' : 'Paste your API key' }), status = h('small', { className: 'status' }), link = h('a', { className: 'lnk', textContent: 'Get an API key', onclick: () => m.send('open-ext', P[prov][2]) });
  const show = h('button', { className: 'btn ghost', textContent: 'Show', onclick: () => { key.type = key.type === 'password' ? 'text' : 'password'; show.textContent = key.type === 'password' ? 'Show' : 'Hide'; } });
  const draw = () => { tiles.innerHTML = ''; Object.entries(P).forEach(([k, [l, , , , logo]]) => { const go = () => { prov = k; model.value = P[k][1]; draw(); };
    tiles.append(big ? h('button', { className: 'tile2' + (k === prov ? ' on' : ''), onclick: go }, h('div', { className: 'ti ti-' + k }, k === 'custom' ? svg('sliders') : h('img', { src: 'icons/' + logo, alt: l })), h('b', { textContent: l }), h('small', { textContent: ai?.has && ai.provider === k ? 'Set up' : k === prov ? 'Selected' : 'Not set up' })) : h('button', { className: 'chip' + (k === prov ? ' on' : ''), textContent: l, onclick: go })); });
    base.style.display = prov === 'custom' ? '' : 'none'; link.style.display = prov === 'custom' ? 'none' : ''; dl.innerHTML = ''; P[prov][3].forEach(v => dl.append(h('option', { value: v }))); };
  model.value = ai?.model || P[prov][1]; base.value = ai?.base || ''; draw();
  const save = h('button', { className: 'btn', textContent: 'Save and test', onclick: async () => { m.send('ai-save', { provider: prov, model: model.value.trim(), base: base.value.trim(), key: key.value.trim() }); status.className = 'status'; status.textContent = 'Testing...';
    const r = await m.invoke('ai-test'); status.className = 'status ' + (r.ok ? 'ok' : 'bad'); status.textContent = r.ok ? 'Connected' : String(r.msg).slice(0, 160); if (r.ok && done) done(); } });
  return h('div', { className: 'ai agentf' }, tiles, h('div', { className: 'frm' }, h('label', {}, h('small', { textContent: 'Model' }), model, dl), base, h('label', {}, h('small', { textContent: 'API key' }), h('div', { className: 'keyrow' }, key, show)), h('div', { className: 'frow' }, save, link), status));
}
function newSpace() {
  const e = emojiBtn('⭐'), n = h('input', { className: 'fld', placeholder: 'Space name' });
  show(h('div', { className: 'ai' }, h('h3', { textContent: 'New space' }), h('div', { className: 'row2' }, e, n), h('button', { className: 'btn', textContent: 'Create', onclick: () => { m.send('space-add', e.get(), n.value.trim()); hide(); } })), true); n.focus();
}
$('#addSp').onclick = newSpace; $('#bLib').onclick = () => lib('history'); $('#bSet').onclick = () => lib('appearance'); m.on('lib', lib);
m.on('dls', () => { if ($('.nb.on')?.textContent === 'Downloads' && !$('#ov').hidden) lib('downloads'); });
// assistant panel: incremental chat, live workflow card, typed replies, markdown
const msgs = [], chat = $('#chat'), QUICK = ['Summarize this page', 'What are the key points?', 'Explain it simply'];
const AIL = { claude: 'Claude', openai: 'ChatGPT', gemini: 'Gemini', custom: 'Custom' };
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inl = s => s.replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/(^|\W)\*([^*\s][^*]*)\*/g, '$1<i>$2</i>');
function md(src) { return src.split('```').map((p, i) => { if (i % 2) return '<pre><code>' + esc(p.replace(/^[^\n]*\n/, '').replace(/\n$/, '')) + '</code></pre>';
  let out = '', list = null; const close = () => { if (list) { out += '</' + list + '>'; list = null; } };
  for (const ln of esc(p).split('\n')) { let k;
    if ((k = ln.match(/^\s*[-*]\s+(.*)/))) { if (list !== 'ul') { close(); out += '<ul>'; list = 'ul'; } out += '<li>' + inl(k[1]) + '</li>'; }
    else if ((k = ln.match(/^\s*\d+[.)]\s+(.*)/))) { if (list !== 'ol') { close(); out += '<ol>'; list = 'ol'; } out += '<li>' + inl(k[1]) + '</li>'; }
    else if ((k = ln.match(/^#{1,4}\s+(.*)/))) { close(); out += '<h4>' + inl(k[1]) + '</h4>'; }
    else if (!ln.trim()) close(); else { close(); out += '<p>' + inl(ln) + '</p>'; } } close(); return out; }).join(''); }
const renderTxt = (el, t) => { st.cfg.aiMarkdown === false ? el.textContent = t : el.innerHTML = md(t); };
const toEnd = () => chat.scrollTo({ top: chat.scrollHeight, behavior: 'smooth' });
const modelLine = () => { const ai = st.cfg.ai; $('#pModel').textContent = ai?.has ? (AIL[ai.provider] || 'AI') + (ai.model ? '  |  ' + ai.model : '') : 'Not connected'; };
function paintEmpty() { chat.innerHTML = ''; $('#ask').placeholder = 'Ask about this page...'; modelLine(); const ai = st.cfg.ai;
  chat.append(h('div', { className: 'empty' }, h('div', { className: 'orb' }), h('b', { textContent: ai?.has ? 'Ask about this page' : 'Connect an AI to start' }),
    ...(ai?.has ? String(st.cfg.aiQuick == null ? QUICK.join('\n') : st.cfg.aiQuick).split('\n').map(s => s.trim()).filter(Boolean).map(t => h('button', { className: 'chip', textContent: t, onclick: () => say(t) })) : [h('button', { className: 'btn', textContent: 'Connect an AI', onclick: () => lib('ai') })]))); }
const clearEmpty = () => chat.querySelector('.empty')?.remove();
function typeOut(el, full) { const tk = full.split(/(\s+)/), step = Math.max(1, Math.ceil(tk.length / 70)); let k = 0; (function tick() { k = Math.min(tk.length, k + step); renderTxt(el, tk.slice(0, k).join('')); toEnd(); if (k < tk.length) setTimeout(tick, 26); })(); }
function bubble(role, text, anim) { clearEmpty(); $('#ask').placeholder = 'Ask another question...'; const el = h('div', { className: 'msg ' + (role === 'user' ? 'u' : 'a') + ' in' }), tx = h('div', { className: 'txt' }); el.append(tx);
  if (role === 'user') tx.textContent = text; else { anim && st.cfg.aiTypewriter !== false ? typeOut(tx, text) : renderTxt(tx, text); el.append(h('button', { className: 'cp', title: 'Copy', onclick: () => m.send('copy', text) }, svg('copy'))); }
  chat.append(el); toEnd(); return el; }
const thinkingEl = () => { clearEmpty(); const el = h('div', { className: 'msg a in dots3' }, h('i'), h('i'), h('i')); chat.append(el); toEnd(); return el; };
function workflow(task) {
  clearEmpty(); const title = h('b', { textContent: 'Working on it' }), sub = h('small', { textContent: 'Starting' }), bar = h('i'), steps = h('div', { className: 'wf-s' }), spin = h('div', { className: 'spin' });
  const card = h('div', { className: 'wf' }, h('div', { className: 'wf-h', onclick: () => card.classList.toggle('col') }, spin, h('div', { className: 'wf-t' }, title, sub)), h('div', { className: 'wf-p' }, bar), steps); chat.append(card); toEnd();
  let row = null, n = 0; const mkRow = (cls, icon, label) => { const r = h('div', { className: 'st ' + cls }, h('div', { className: 'ic' }, icon), h('div', { className: 'tx2' }, h('b', { textContent: label }), h('small', { className: 'd1' }), h('small', { className: 'd2' }))); return r; };
  return { think(i) { n = i; row?.remove(); row = mkRow('think', svg('spark'), 'Thinking'); steps.append(row); sub.textContent = 'Step ' + i; bar.style.width = Math.min(95, i * 100 / 15) + '%'; toEnd(); },
    act(i, label, icon, say) { const nr = mkRow('run', svg(IC[icon] ? icon : 'spark'), say || label); if (say) nr.querySelector('.d1').textContent = label; row ? row.replaceWith(nr) : steps.append(nr); row = nr; sub.textContent = label; toEnd(); },
    res(ok, note, ttl, url, thumb) { if (!row) return; row.className = 'st ' + (ok ? 'ok' : 'bad'); row.querySelector('.ic').replaceChildren(svg(ok ? 'check' : 'x'));
      const d1 = row.querySelector('.d1'); if (ok && /^clicked /.test(note)) d1.textContent = 'Clicked "' + note.slice(8) + '"'; else if (!ok) d1.textContent = note.slice(0, 80);
      row.querySelector('.d2').textContent = ok ? [ttl, url].filter(Boolean).join('  |  ') : ''; if (thumb && ok) row.querySelector('.tx2').append(h('img', { className: 'stth', src: 'data:image/jpeg;base64,' + thumb })); row = null; toEnd(); },
    end(ok, label) { row?.remove(); card.classList.add(ok ? 'done' : 'stopped'); title.textContent = label + (n ? ' in ' + n + (n > 1 ? ' steps' : ' step') : ''); sub.textContent = ok ? 'Tap to collapse' : 'You can try again'; bar.style.width = '100%'; spin.replaceChildren(ok ? svg('check') : svg('x')); } };
}
let gl = null;
const glOpts = () => { const c = st.cfg, n = parseInt((c.accent || '#2f7d4f').slice(1), 16); return { mode: { rainbow: 0, aurora: 1, accent: 2 }[c.aiGlowStyle] || 0, intensity: (c.aiGlowIntensity == null ? 80 : c.aiGlowIntensity) / 100, size: (c.aiGlowSize || 26) / 26, speed: (c.aiGlowSpeed || 4) / 4, acc: [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255] }; };
const glRects = () => { const o = [], b = document.body.classList, c = st.cfg, bx = r => ({ x: r.left, y: r.top, w: r.width, h: r.height });
  if (b.contains('agent') && c.aiGlowFrame !== false) o.push({ ...bx($('#frame').getBoundingClientRect()), r: c.page === 'edge' ? 0 : (c.radius == null ? 12 : c.radius), s: 1 });
  if (b.contains('p') && b.contains('ai-busy') && c.aiGlowPanel !== false) o.push({ ...bx($('#panel').getBoundingClientRect()), r: 12, s: .8 });
  if (b.contains('p') && c.aiGlowInput !== false && (b.contains('ai-busy') || document.activeElement === $('#ask'))) o.push({ ...bx($('.pf').getBoundingClientRect()), r: 19, s: .45 });
  return o; };
function glowSync() { const b = document.body.classList, c = st.cfg, want = (b.contains('agent') && c.aiGlowFrame !== false) || (b.contains('p') && ((b.contains('ai-busy') && c.aiGlowPanel !== false) || (c.aiGlowInput !== false && (b.contains('ai-busy') || document.activeElement === $('#ask')))));
  if (want) { if (!gl && window.machaGlow) { gl = window.machaGlow($('#glowcv'), { rects: glRects, opts: glOpts, onstop: () => { gl = null; b.remove('glgl'); } }); if (gl) b.add('glgl'); } else if (gl) gl.fadeIn(); } else if (gl) gl.fadeOut(); }
$('#ask').addEventListener('focus', glowSync); $('#ask').addEventListener('blur', glowSync);
let running = false, wf = null;
m.on('agent-evt', e => { if (!wf) return; if (e.type === 'think') wf.think(e.n); else if (e.type === 'act') wf.act(e.n, e.label, e.icon, e.say); else if (e.type === 'res') wf.res(e.ok, e.note, e.title, e.url, e.thumb); });
async function say(text) { text = text.trim(); if (!text || running) return; msgs.push({ role: 'user', content: text }); $('#ask').value = ''; bubble('user', text);
  const agent = $('#agent').checked; running = true; document.body.classList.add('ai-busy'); if (agent) document.body.classList.add('agent'); if (st.cfg.aiAutoOpen !== false && !document.body.classList.contains('p')) m.send('panel'); glowSync(); $('#send').replaceChildren(svg('x')); $('#send').title = 'Stop'; let r;
  if (agent) { wf = workflow(text); document.body.classList.add('agent'); r = await m.invoke('agent-run', text); const ok = r !== 'Stopped.'; wf.end(ok, ok ? 'Done' : 'Stopped'); wf = null; document.body.classList.remove('agent'); }
  else { const a = last.find(t => t.active); if ($('#ctx').checked && a?.title) chat.append(h('div', { className: 'ctxchip in', textContent: 'Reading: ' + a.title })); const th = thinkingEl(); r = await m.invoke('ai-ask', msgs.filter(x => x.role !== 'log'), $('#ctx').checked); th.remove(); }
  running = false; document.body.classList.remove('ai-busy'); document.body.classList.remove('agent'); glowSync(); $('#send').replaceChildren(svg('send')); $('#send').title = 'Send'; msgs.push({ role: 'assistant', content: r }); bubble('assistant', r, true); }
$('#ask').onkeydown = e => { if (e.key === 'Enter' && (st.cfg.aiEnterSends !== false || e.ctrlKey)) say(e.target.value); }; $('#send').onclick = () => running ? m.send('agent-stop') : say($('#ask').value);
$('#pClear').onclick = () => { if (!running) { msgs.length = 0; paintEmpty(); } }; $('#pSet').onclick = () => lib('ai'); paintEmpty();
let hadAi = false;
// address bar suggestions: history, open tabs, web searches
const sug = $('#sug'); let tok = 0, pos = -1, items = [];
const draws = () => { sug.innerHTML = ''; items.forEach((x, i) => sug.append(h('div', { className: 'row' + (i === pos ? ' sel' : ''), onmousedown: () => go(x.go) }, x.url ? fav(x) : svg('globe', 'g'), h('span', { textContent: x.title || x.go }),
  x.hist ? h('button', { className: 'sx', title: 'Remove from history', onmousedown: e => { e.preventDefault(); e.stopPropagation(); m.send('hist-del', { url: x.go }); H = H.filter(y => y.url !== x.go); addr.oninput(); } }, svg('x')) : '', h('small', { textContent: x.tag })))); sug.hidden = !items.length; };
const go = t => { if (/^https?:/.test(t)) m.send('preconnect', t); m.send('go', t); sug.hidden = true; addr.blur(); };
addr.onfocus = async () => { if (st.cfg.addrSpotlight !== false) { addr.blur(); return spotlight('current', last.find(t => t.active)?.url || ''); } addr.select(); H = await m.invoke('hist'); };
addr.onblur = () => setTimeout(() => sug.hidden = true, 150);
addr.oninput = async () => { const c = st.cfg, q = addr.value.trim().toLowerCase(), my = ++tok; if (!q) { items = []; return draws(); }
  const seen = new Set(), sites = [], max = c.suggMax || 6, src = [...(c.suggTabs === false ? [] : last.map(x => ({ ...x, tab: 1 }))), ...(c.suggHist === false ? [] : H)];
  src.forEach(x => { if (x.url && (x.title + x.url).toLowerCase().includes(q) && !seen.has(x.url) && sites.length < max) { seen.add(x.url); sites.push({ url: x.url, title: x.title || x.url, go: x.url, tag: x.tab ? 'Tab' : 'Site', hist: !x.tab }); } });
  items = [{ go: addr.value.trim(), title: addr.value.trim(), tag: 'Go' }, ...sites]; pos = -1; draws();
  if (c.webSuggest === false) return; const web = await m.invoke('suggest', q); if (my !== tok) return; items = [...items, ...web.slice(0, Math.max(0, max - sites.length)).map(p => ({ go: p, title: p, tag: 'Search' }))]; draws(); };
addr.onkeydown = e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); pos = Math.max(-1, Math.min(items.length - 1, pos + (e.key === 'ArrowDown' ? 1 : -1))); draws(); }
  else if (e.key === 'Escape') sug.hidden = true; else if (e.key === 'Enter' && addr.value.trim()) go(pos >= 0 ? items[pos].go : addr.value); };
m.on('focus-address', () => addr.focus());
// tab finder
const fin = $('#finder'), fq = $('#fq'), fl = $('#fl'); let hits = [], sel = 0;
const drawF = () => { const q = fq.value.toLowerCase(); hits = last.filter(t => (t.title + t.url).toLowerCase().includes(q)); sel = 0; fl.innerHTML = '';
  hits.forEach((t, i) => fl.append(h('div', { className: i ? '' : 'sel', onclick: () => pick(t) }, h('span', { textContent: t.title }), h('small', { textContent: t.url })))); };
const closeF = () => { fin.hidden = true; m.send('overlay', false); }; const pick = t => { closeF(); if (t.space !== st.space) m.send('space', t.space); m.send('switch', t.id); };
m.on('finder', () => spotlight('find'));
fq.oninput = drawF; fin.onclick = e => { if (e.target === fin) closeF(); };
fq.onkeydown = e => { if (e.key === 'Escape') closeF(); else if (e.key === 'Enter' && hits[sel]) pick(hits[sel]);
  else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { sel = Math.max(0, Math.min(hits.length - 1, sel + (e.key === 'ArrowDown' ? 1 : -1))); [...fl.children].forEach((d, i) => d.className = i === sel ? 'sel' : ''); } };
// onboarding (dark, like Yab): welcome, profile, agent, layout, colors
const pvWindow = c => {
  const pal = h('div', { className: 'pv-pal' }, ...[['Welcome to Macha', 'Switch to Tab'], ['Page keeps its scroll', 'Switch to Tab'], ['macha tea', 'Search'], ['Sidebar width', 'github.com']].map(([a, b], i) => h('div', { className: i ? '' : 'sel' }, h('span', { textContent: a }), h('small', { textContent: b }))));
  return h('div', { className: 'pvw' + (c.layout === 'top' ? ' ptop' : '') + (c.page === 'edge' ? ' pedge' : '') + (c.field === 'compact' ? ' pcompact' : ''), style: `--pvtint:${c.tint || 'transparent'};--draw:${drawUrl(c.drawing)}` },
    h('div', { className: 'pv-side' }, h('div', { className: 'pv-pill', textContent: 'Search or enter address' }), h('i', { textContent: '+  New tab' }), h('i', { className: 'on', textContent: 'Welcome to Macha' }), h('i', { textContent: 'Reading list' }), h('i', { textContent: 'Sidebar width' })),
    h('div', { className: 'pv-page' }, h('small', { textContent: 'Design  |  M-214' }), h('h3', { textContent: 'Page keeps its scroll' }), pal));
};
function dotGrid(c) {
  const cv = h('canvas', { width: 330, height: 130, className: 'dots2' }), g = cv.getContext('2d'), N = 30, R = 5.2;
  for (let x = 0; x < N; x++) for (let y = 0; y < 12; y++) { g.fillStyle = `hsl(${x / N * 360},${y === 0 ? 0 : 70}%,${y === 0 ? 20 + x / N * 70 : 82 - y * 4.5}%)`; g.beginPath(); g.arc(6 + x * 11, 6 + y * 10.6, R, 0, 7); g.fill(); }
  cv.onclick = e => { const r = cv.getBoundingClientRect(), p = g.getImageData((e.clientX - r.left) * 330 / r.width, (e.clientY - r.top) * 130 / r.height, 1, 1).data; if (p[3]) m.send('cfg', { tint: '#' + [...p.slice(0, 3)].map(v => v.toString(16).padStart(2, '0')).join('') }); };
  return cv;
}
(async () => {
  if (!(await m.firstRun())) return m.send('ready');
  const w = $('#welcome'), box = $('#slides'), dots = w.querySelector('.dots');
  const pav = emojiBtn('🙂'), pnm = h('input', { className: 'fld', placeholder: 'Your name' }), emo = emojiBtn('🏠'), nm = h('input', { className: 'fld', value: 'Personal' });
  const look1 = h('div', { className: 'look' }), look2 = h('div', { className: 'look' });
  const T = (t, s) => [h('h2', { textContent: t }), h('p', { textContent: s })];
  const S = [h('div', {}, h('div', { className: 'logo' }, h('img', { src: '../build/ico.png', alt: 'Macha' })), h('h1', { textContent: 'Macha' }), h('p', { textContent: 'A small, quiet browser.' })),
    h('div', {}, ...T('Create your profile.', 'Kept on this computer. No sign-up needed.'), h('div', { className: 'form' }, h('label', { textContent: 'You' }), h('div', { className: 'row2' }, pav, pnm), h('label', { textContent: 'Your first space' }), h('div', { className: 'row2' }, emo, nm))),
    h('div', {}, ...T('Connect your agent.', 'Choose Claude, ChatGPT, Gemini or your own, with your own API key.'), aiForm(null, null, true)),
    h('div', {}, ...T('Make it yours.', 'Where your tabs go, and what the page sits on.'), look1),
    h('div', {}, ...T('Colors and drawings.', 'Pick a color, an image or a drawing.'), look2)];
  S.forEach((e, k) => { e.className = 'slide' + (k >= 3 ? ' wide' : ''); box.append(e); }); S.forEach(() => dots.append(h('i'))); let i = 0;
  const fill = () => { const c = st.cfg;
    look1.replaceChildren(pvImage(c), h('div', { className: 'opts' }, ...look(c)));
    const dr = h('div', { className: 'chips drw' }, ...[['none', 'None'], ['browser', 'Browser'], ['life', 'Life'], ['halloween', 'Halloween']].map(([k, l]) => h('button', { className: 'dtile' + (c.drawing === k ? ' on' : ''), style: `--draw:${drawUrl(k)}`, onclick: () => m.send('cfg', { drawing: k }) }, h('i'), h('small', { textContent: l }))));
    look2.replaceChildren(pvImage(c), h('div', { className: 'opts' }, row('Color', h('div', {}, dotGrid(c), swatches(c.tint, TINTS, 'tint'))), row('Drawings', dr), row('Wallpaper image', h('button', { className: 'btn ghost', textContent: c.wall ? 'Change image' : 'Choose image', onclick: () => m.invoke('wall-pick') })))); };
  onCfg = fill; fill();
  const upd = () => { S.forEach((e, k) => e.classList.toggle('on', k === i)); [...dots.children].forEach((e, k) => e.classList.toggle('on', k === i)); $('#next').textContent = i === S.length - 1 ? 'Start browsing' : 'Continue'; };
  w.hidden = false; upd(); m.send('titlebar', true);
  $('#next').onclick = () => { if (++i < S.length) return upd(); w.hidden = true; m.send('titlebar', false); onCfg = null; m.send('onboarded', nm.value.trim(), emo.get(), pnm.value.trim(), pav.get()); };
})();

// ===== spotlight bar (Arc-style): new tab, edit address, find tab =====
const spot = $('#spot'), spq = $('#spq'), spl = $('#spl'); let spMode = 'new', spItems = [], spPos = 0, spTok = 0;
const ACTIONS = [['New space', 'plus', () => newSpace()], ['Settings', 'sliders', () => lib('appearance')], ['History', 'clock', () => lib('history')], ['Downloads', 'download', () => lib('downloads')], ['Toggle assistant', 'chat', () => m.send('panel')], ['Reading mode', 'book', () => m.send('reader')], ['Toggle sidebar', 'panel', () => m.send('vertical')], ['Clear history', 'trash', () => m.send('hist-clear')]];
const topSitesFrom = hh => { const o = {}; hh.forEach(x => { const k = hostOf(x.url); if (k) { o[k] = o[k] || { ...x, n: 0 }; o[k].n++; } }); return Object.values(o).sort((p, q) => q.n - p.n); };
$('.sp-ic').append(svg('globe', 'g'));
function spotlight(mode, text = '') { spMode = mode; spPos = 0; spot.hidden = false; m.send('overlay', true); spq.value = text; $('#spmode').textContent = { new: 'New tab', current: 'This tab', find: 'Find a tab' }[mode]; spq.placeholder = mode === 'find' ? 'Find an open tab' : 'Search or enter address'; spDraw(); spq.focus(); spq.select(); if (!H.length) m.invoke('hist').then(x => { H = x; spDraw(); }); }
const spClose = () => { spot.hidden = true; m.send('overlay', false); };
const spGo = t => { spClose(); if (/^https?:/.test(t)) m.send('preconnect', t); spMode === 'current' ? m.send('go', t) : m.send('new', t); };
function spDraw() { const c = st.cfg, q = spq.value.trim(), ql = q.toLowerCase(), my = ++spTok, items = [];
  if (q && spMode !== 'find') items.push({ title: /^(https?:\/\/|[\w-]+(\.[\w-]+)+(\/|$))/.test(q) ? 'Open ' + q : 'Search for "' + q + '"', right: 'Enter', icon: 'globe', run: () => spGo(q) });
  if (c.suggTabs !== false || spMode === 'find') last.filter(t => !ql || (t.title + t.url).toLowerCase().includes(ql)).slice(0, q ? 5 : 6).forEach(t => items.push({ t, title: t.title || t.url, sub: hostOf(t.url), right: 'Switch to Tab', run: () => { spClose(); if (t.space !== st.space) m.send('space', t.space); m.send('switch', t.id); } }));
  if (spMode !== 'find' && c.suggHist !== false) { const seen = new Set(last.map(t => t.url)); (q ? H.filter(x => (x.title + x.url).toLowerCase().includes(ql)) : topSitesFrom(H)).filter(x => !seen.has(x.url)).slice(0, q ? 4 : 5).forEach(x => items.push({ t: x, title: x.title || x.url, sub: hostOf(x.url), right: spMode === 'new' ? 'Open in New Tab' : 'Open', hist: true, run: () => spGo(x.url) })); }
  if (spMode !== 'find' && q) ACTIONS.filter(a => a[0].toLowerCase().includes(ql)).forEach(a => items.push({ title: a[0], icon: a[1], right: 'Action', run: () => { spClose(); a[2](); } }));
  spItems = items; spPos = Math.max(0, Math.min(spPos, items.length - 1)); spRender();
  if (q && spMode !== 'find' && c.webSuggest !== false) m.invoke('suggest', ql).then(w => { if (my !== spTok) return; w.slice(0, 4).forEach(p => items.push({ title: p, icon: 'globe', right: 'Search', run: () => spGo(p) })); spRender(); }); }
function spRender() { spl.innerHTML = ''; spItems.forEach((x, i) => spl.append(h('div', { className: 'sp-row' + (i === spPos ? ' sel' : ''), onmousemove: () => { if (spPos !== i) { spPos = i; [...spl.children].forEach((d, k) => d.classList.toggle('sel', k === i)); } }, onmousedown: e => { e.preventDefault(); x.run(); } },
  x.t ? fav(x.t) : h('div', { className: 'fav' }, svg(x.icon || 'globe', 'g')), h('div', { className: 'sp-t' }, h('b', { textContent: x.title }), x.sub ? h('small', { textContent: x.sub }) : ''),
  x.hist ? h('button', { className: 'sx', title: 'Remove from history', onmousedown: e => { e.preventDefault(); e.stopPropagation(); m.send('hist-del', { url: x.t.url }); H = H.filter(y => y.url !== x.t.url); spDraw(); } }, svg('x')) : '', h('span', { className: 'sp-r', textContent: x.right })))); spl.querySelector('.sel')?.scrollIntoView({ block: 'nearest' }); }
spq.oninput = () => { spPos = 0; spDraw(); };
spq.onkeydown = e => { if (e.key === 'Escape') spClose(); else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); spPos = (spPos + (e.key === 'ArrowDown' ? 1 : -1) + spItems.length) % Math.max(1, spItems.length); spRender(); const it = spItems[spPos]; if (it?.hist) m.send('preconnect', it.t.url); }
  else if (e.key === 'Enter') { e.preventDefault(); const it = spItems[spPos]; if (it) it.run(); else if (spq.value.trim()) spGo(spq.value.trim()); } };
spot.onmousedown = e => { if (e.target === spot) spClose(); };
m.on('spotlight', mode => spotlight(mode, mode === 'current' ? (last.find(t => t.active)?.url || '') : ''));
// ===== assistant panel (Dia-style): tab context pill, toggle chips =====
function syncTg() { $('#tPage').classList.toggle('on', $('#ctx').checked); $('#tAgent').classList.toggle('on', $('#agent').checked); }
$('#tPage').append(svg('book'), h('span', { textContent: 'This page' })); $('#tAgent').append(svg('pointer'), h('span', { textContent: 'Control browser' }));
$('#tPage').onclick = () => { $('#ctx').checked = !$('#ctx').checked; syncTg(); ctxPill(); }; $('#tAgent').onclick = () => { $('#agent').checked = !$('#agent').checked; syncTg(); };
function ctxPill() { const a = last.find(t => t.active), box = $('#pctx'); box.replaceChildren(); if (!a || !$('#ctx').checked) { box.hidden = true; return; } box.hidden = false;
  box.append(fav(a), h('div', { className: 'pc-t' }, h('b', { textContent: a.title || 'New tab' }), h('small', { textContent: hostOf(a.url) })), h('button', { title: 'Stop using this page', onclick: () => { $('#ctx').checked = false; syncTg(); ctxPill(); } }, svg('x'))); }
m.on('tabs', () => { clearTimeout(ctxPill.t); ctxPill.t = setTimeout(ctxPill, 60); }); setTimeout(() => { syncTg(); ctxPill(); }, 300);

// ===== Easter egg: triple-click the logo -> little ASCII coffee animation =====
// Internet-sourced ASCII art (see renderer/coffee-ascii.js). Window-level
// capture listener so it works for any .logo (onboarding + Settings about),
// independent of element handlers or stopPropagation on inner content.
(() => {
  const COFFEE = (window.MACHA_COFFEE_ASCII && window.MACHA_COFFEE_ASCII.FRAMES) || ['( ( )\n ) )\n | | ]\n \\  /\n `-`'];
  let clicks = 0, timer = null, playing = false;
  const OVERLAY_ID = 'ascii-coffee';
  const reducedMotion = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; } };

  function playCoffeeASCII() {
    if (playing) return; playing = true;
    document.getElementById(OVERLAY_ID)?.remove();
    const pre = document.createElement('pre');
    pre.className = 'ascii-coffee-art';
    const ov = document.createElement('div');
    ov.id = OVERLAY_ID;
    ov.setAttribute('role', 'status');
    ov.setAttribute('aria-live', 'polite');
    ov.setAttribute('aria-label', 'ascii coffee animation');
    ov.tabIndex = 0;
    const close = h('button', { className: 'ascii-coffee-close', textContent: 'x', title: 'Close', onclick: stop });
    const label = h('small', { className: 'ascii-coffee-label', textContent: 'macha coffee break - esc or click to close' });
    ov.append(pre, label, close);
    document.body.append(ov);
    ov.addEventListener('click', e => { if (e.target === ov || e.target === pre) stop(); });
    function onKey(e) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); stop(); } }
    document.addEventListener('keydown', onKey, true);
    ov.focus();

    let i = 0;
    const reduce = reducedMotion();
    const frameMs = reduce ? 100000 : 240; // ~4 fps original; reduced-motion -> single static frame
    const show = n => { pre.textContent = COFFEE[n % COFFEE.length]; };
    show(0);
    const iv = reduce ? null : setInterval(() => { i++; show(i); }, frameMs);
    const total = reduce ? 4200 : 6 * frameMs + 1600; // ~7 frames + pause, or show static
    const endTimer = setTimeout(stop, total);
    ov._iv = iv; ov._end = endTimer; ov._onKey = onKey;

    function stop() {
      if (iv) clearInterval(iv); clearTimeout(endTimer);
      document.removeEventListener('keydown', onKey, true);
      ov.remove(); playing = false;
    }
    ov._stop = stop;
  }
  window.playCoffeeASCII = playCoffeeASCII;

  document.addEventListener('click', e => {
    const logo = e.target && e.target.closest ? e.target.closest('.logo') : null;
    if (!logo) { clicks = 0; if (timer) clearTimeout(timer); timer = null; return; }
    clicks++; if (timer) clearTimeout(timer);
    if (clicks >= 3) { clicks = 0; if (timer) clearTimeout(timer); timer = null; playCoffeeASCII(); return; }
    timer = setTimeout(() => { clicks = 0; timer = null; }, 600);
  }, true); // capture phase
})();
