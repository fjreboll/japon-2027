/* Japón 2027 · Material 3 Expressive · sin dependencias */
(function () {
  'use strict';
  const D = window.JP_DATA;
  const SVGNS = 'http://www.w3.org/2000/svg';
  const $ = (id) => document.getElementById(id);
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } }
  };
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Tema ----------
  const root = document.documentElement;
  const sysDark = window.matchMedia('(prefers-color-scheme: dark)');
  function applyTheme(t) {
    const dark = t ? t === 'dark' : sysDark.matches;
    root.dataset.theme = dark ? 'dark' : 'light';
    $('theme-icon').textContent = dark ? 'light_mode' : 'dark_mode';
  }
  applyTheme(store.get('jp-theme', null));
  $('theme').addEventListener('click', () => { const t = root.dataset.theme === 'dark' ? 'light' : 'dark'; store.set('jp-theme', t); applyTheme(t); redrawAll(); });
  sysDark.addEventListener('change', () => { if (!store.get('jp-theme', null)) { applyTheme(null); redrawAll(); } });
  window.addEventListener('scroll', () => $('appbar').classList.toggle('is-scrolled', window.scrollY > 8), { passive: true });

  // ---------- Datos geográficos ----------
  const M = { lon0: 129.6, lat1: 37.6, dx: 0.025, dy: 0.025 * Math.cos(34.6 * Math.PI / 180), cols: 424, rows: 228, img: 'img/map_main.png', inset: 'img/map_inset.png' };
  const cssVar = (n) => getComputedStyle(root).getPropertyValue(n).trim();
  const CITY = (id) => cssVar('--c-' + id) || '#888';
  const S = {
    haneda: [139.784, 35.549, 'Aeropuerto de Haneda'], shinagawa: [139.739, 35.628, 'Shinagawa'], shinyoko: [139.617, 35.507, 'Shin-Yokohama'],
    odawara: [139.155, 35.256, 'Odawara'], atami: [139.078, 35.104, 'Atami'], mishima: [138.911, 35.126, 'Mishima'], shizuoka: [138.389, 34.972, 'Shizuoka'],
    hamamatsu: [137.735, 34.704, 'Hamamatsu'], toyohashi: [137.382, 34.763, 'Toyohashi'], nagoya: [136.882, 35.171, 'Nagoya'], gifu: [136.686, 35.316, 'Gifu-Hashima'],
    maibara: [136.29, 35.314, 'Maibara'], kyoto: [135.759, 34.986, 'Kioto'], shinosaka: [135.5, 34.733, 'Shin-Osaka'], shinkobe: [135.196, 34.707, 'Shin-Kobe'],
    himeji: [134.691, 34.827, 'Himeji'], okayama: [133.918, 34.666, 'Okayama'], fukuyama: [133.362, 34.489, 'Fukuyama'], hiroshima: [132.476, 34.398, 'Hiroshima'],
    shinyama: [131.396, 34.093, 'Shin-Yamaguchi'], kokura: [130.883, 33.887, 'Kokura'], hakata: [130.42, 33.59, 'Hakata'], yumoto: [139.106, 35.232, 'Hakone-Yumoto'],
    dazaifu: [130.535, 33.521, 'Dazaifu'], futamigaura: [130.15, 33.63, 'Itoshima · Futamigaura'], ohara: [135.834, 35.12, 'Ohara'],
    heian: [135.782, 35.016, 'Meta · Santuario Heian'], osakajo: [135.526, 34.687, 'Meta · Castillo de Osaka'], intex: [135.42, 34.637, 'INTEX Osaka (dorsal)']
  };
  const LINES = [
    { id: 'tokaido', name: 'Tokaido Shinkansen', color: '#FF8A00', st: ['shinagawa', 'shinyoko', 'odawara', 'atami', 'mishima', 'shizuoka', 'hamamatsu', 'toyohashi', 'nagoya', 'gifu', 'maibara', 'kyoto', 'shinosaka'] },
    { id: 'sanyo', name: 'Sanyo Shinkansen', color: '#2FA4F5', st: ['shinosaka', 'shinkobe', 'himeji', 'okayama', 'fukuyama', 'hiroshima', 'shinyama', 'kokura', 'hakata'] },
    { id: 'keikyu', name: 'Keikyu · Haneda', color: '#E53935', st: ['haneda', 'shinagawa'] },
    { id: 'tozan', name: 'Hakone Tozan', color: '#B36BFF', st: ['odawara', 'yumoto'] },
    { id: 'exc', name: 'Excursiones', color: '#FFFFFF', dash: true, multi: [['hakata', 'dazaifu'], ['hakata', 'futamigaura'], ['kyoto', 'ohara']] }
  ];
  const TRIP = [
    { d: '18 feb', t: ['T1', 'T2'], st: ['haneda', 'shinagawa', 'shinyoko', 'odawara', 'atami', 'mishima', 'shizuoka', 'hamamatsu', 'toyohashi', 'nagoya', 'gifu', 'maibara', 'kyoto'] },
    { d: '23 feb', t: ['T3'], st: ['kyoto', 'shinosaka', 'shinkobe', 'himeji', 'okayama', 'fukuyama', 'hiroshima', 'shinyama', 'kokura', 'hakata'] },
    { d: '26 feb', t: ['T4'], st: ['hakata', 'kokura', 'shinyama', 'hiroshima', 'fukuyama', 'okayama', 'himeji', 'shinkobe', 'shinosaka'] },
    { d: '28 feb', t: ['T5'], st: ['shinosaka', 'kyoto', 'maibara', 'gifu', 'nagoya', 'toyohashi', 'hamamatsu', 'shizuoka', 'mishima', 'atami', 'odawara', 'yumoto'] },
    { d: '2 mar', t: ['T7', 'T8'], st: ['yumoto', 'odawara', 'shinyoko', 'shinagawa', 'haneda'] }
  ];
  const LABEL = { TYO: [-7, -12, 'end'], KYO: [9, -8, 'start'], FUK: [8, -5, 'start'], OSA: [-9, -4, 'end'], HAK: [0, 7, 'middle'] };
  const LABEL_SM = { TYO: [4, -17, 'end'], KYO: [0, -16, 'middle'], FUK: [0, 6, 'middle'], OSA: [0, 6, 'middle'], HAK: [-8, -4, 'end'] };
  const SPR = {"KYO":{"pal":{"K":"#5d4b5c","R":"#d64541","Y":"#ffcf5c","W":"#f4e6c8","S":"#8a8f99"},"px":["......Y......","......Y......","......Y......","...KKKKKKK...","..K.RRRRR.K..","..KKKKKKKKK..","....RRRRR....",".KKKKKKKKKKK.","....RRRRR....","KKKKKKKKKKKKK","....RRRRR....","KKKKKKKKKKKKK","....RWYWR....","....RWYWR....",".SSSSSSSSSSS."]},"OSA":{"pal":{"G":"#2fa58f","W":"#f4f1e8","K":"#2b2f3a","S":"#8a8f99","Y":"#ffcf5c"},"px":["..Y.......Y..","..GGGGGGGGG..","....WWWWW....","...GGGGGGG...","....WKWKW....","..GGGGGGGGG..","...WWWWWWW...","..WKWWKWWKW..",".GGGGGGGGGGG.","..WWWWWWWWW..","..WKWWKWWKW..","..WWWWWWWWW..",".SSSSSSSSSSS.","SSSSSSSSSSSSS"]},"FUK":{"pal":{"S":"#c9d3e0","B":"#3f8fd6","L":"#9fd0ff","K":"#2b2f3a","Y":"#ffcf5c"},"px":["....Y....","....S....","....S....","...SBS...","...SLS...","...SBS...","..SBLBS..","..SBBBS..","..SLBBS..",".SBBLBBS.",".SBBBBBS.",".SSSSSSS.",".SBLBBBS.","SBBBLBBBS","SSSSSSSSS"]},"HAK":{"pal":{"K":"#2b2f3a","R":"#e5383b","D":"#a32628","B":"#3f8fd6","L":"#9fd0ff"},"px":["KK.........KK","KKKKKKKKKKKKK",".RRRRRRRRRRR.","...RR...RR...",".DDDDDDDDDDD.","...RR...RR...","...RR...RR...","...RR...RR...","...RR...RR...","...RR...RR...","BBBDDBBBDDBBB","LBBBBLBBBBLBB","BBLBBBBBLBBBB"]},"TYO":{"pal":{"R":"#ff5a36","W":"#f4f1e8","Y":"#ffcf5c"},"px":[".....Y.....",".....R.....",".....W.....",".....R.....","....RWR....","....RRR....","...WWWWW...","...RRRRR...","...R.R.R...","...RWWWR...","..R..R..R..","..WWWWWWW..",".R.......R.",".R.......R.","RR.......RR"]}};
  const SPR_NAME = { KYO: 'Pagoda de Kioto', OSA: 'Castillo de Osaka', FUK: 'Fukuoka Tower', HAK: 'Torii del lago Ashi', TYO: 'Tokyo Tower' };
  function drawSprite(g, id, outline) {
    const s = SPR[id]; if (!s) return;
    const filled = new Set(); s.px.forEach((r, y) => [...r].forEach((c, x) => { if (c !== '.') filled.add(x + ',' + y); }));
    const out = new Set();
    filled.forEach((k) => { const [x, y] = k.split(',').map(Number); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const q = (x + a) + ',' + (y + b); if (!filled.has(q)) out.add(q); } });
    const r = (k, f) => { const [x, y] = k.split(',').map(Number); g.append(sv('rect', { x, y, width: 1.02, height: 1.02, fill: f })); };
    out.forEach((k) => r(k, outline || '#0b1220'));
    s.px.forEach((row, y) => [...row].forEach((c, x) => { if (c !== '.') r(x + ',' + y, s.pal[c]); }));
  }
  function spriteSVG(id) {
    const s = SPR[id], h = s.px.length, w = Math.max(...s.px.map((r) => r.length));
    const svg = sv('svg', { viewBox: `-1 -1 ${w + 2} ${h + 2}`, 'shape-rendering': 'crispEdges', role: 'img', 'aria-label': SPR_NAME[id] || id });
    const g = sv('g', {}); svg.append(g); drawSprite(g, id); return svg;
  }
  const isSmall = () => ($('map').clientWidth || 800) < 620;
  const STAGES = D.etapas.filter((e) => e.noches > 0).sort((a, b) => a.orden - b.orden);

  let sel = 'ALL';
  let hidden = new Set(store.get('jp-lines-off', []));

  // ---------- Utilidades ----------
  const fmt = (n) => Math.round(n).toLocaleString('en-US');
  const usd = (n) => '$' + fmt(n);
  const sum = (arr, f) => arr.reduce((a, x) => a + (+f(x) || 0), 0);
  const el = (tag, cls, txt) => { const n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; };
  const icon = (name) => el('span', 'ms', name);
  const sv = (tag, a) => { const n = document.createElementNS(SVGNS, tag); for (const k in a) n.setAttribute(k, a[k]); return n; };
  const xyLL = (lon, lat) => [Math.floor((lon - M.lon0) / M.dx), Math.floor((M.lat1 - lat) / M.dy)];
  const xy = (k) => xyLL(S[k][0], S[k][1]);
  const shade = (hex, f) => { const v = parseInt(hex.slice(1), 16); const c = (x) => Math.max(0, Math.min(255, Math.round(x * f))); return '#' + [c(v >> 16), c((v >> 8) & 255), c(v & 255)].map((x) => x.toString(16).padStart(2, '0')).join(''); };
  function cells(keys) {
    const out = [];
    for (let i = 0; i < keys.length - 1; i++) {
      let [x0, y0] = xy(keys[i]); const [x1, y1] = xy(keys[i + 1]);
      const dx = Math.abs(x1 - x0), sx = x0 < x1 ? 1 : -1, dy = -Math.abs(y1 - y0), sy = y0 < y1 ? 1 : -1;
      let err = dx + dy;
      for (;;) {
        const l = out[out.length - 1];
        if (!l || l[0] !== x0 || l[1] !== y0) out.push([x0, y0]);
        if (x0 === x1 && y0 === y1) break;
        const e2 = 2 * err; if (e2 >= dy) { err += dy; x0 += sx; } if (e2 <= dx) { err += dx; y0 += sy; }
      }
    }
    return out;
  }
  // Spring M3 Expressive (espacial por defecto: rigidez 380, amortiguación 0.8)
  function spring(k, z) {
    const w = Math.sqrt(k), wd = w * Math.sqrt(1 - z * z);
    return (t) => 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + (z * w / wd) * Math.sin(wd * t));
  }
  const springDefault = spring(380, 0.8);

  // ---------- Totales y cuenta regresiva ----------
  const rate = +(D.supuestos.find((s) => s.clave === 'usd_jpy') || {}).valor || 157;
  const pers = +(D.supuestos.find((s) => s.clave === 'personas') || {}).valor || 2;
  const rec = D.alojamientos.filter((a) => a.eleccion === 'Recomendado');
  const T = { noches: sum(D.etapas, (e) => e.noches), amin: sum(rec, (a) => a.usd_min * a.noches), amax: sum(rec, (a) => a.usd_max * a.noches), trans: Math.round(sum(D.transporte, (t) => t.yen_pp) * pers / rate) };
  $('k-noches').textContent = T.noches;
  $('k-aloj').textContent = usd(T.amin) + '–' + usd(T.amax);
  $('k-trans').textContent = usd(T.trans);
  $('k-total').textContent = usd(T.amin + T.trans) + '–' + usd(T.amax + T.trans);
  (function countdown() {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const start = new Date(2027, 1, 18), end = new Date(2027, 2, 2);
    const days = Math.round((start - today) / 864e5);
    $('countdown').textContent = days > 1 ? `Faltan ${days} días` : days === 1 ? 'Mañana parten' : today <= end ? '¡De viaje!' : 'Viaje completado';
  })();

  // ---------- Grupo de destinos ----------
  function drawStages() {
    const g = $('stages');
    const opts = [{ id: 'ALL', ciudad: 'Todo' }].concat(STAGES);
    g.replaceChildren(...opts.map((e) => {
      const b = el('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', String(e.id === sel));
      if (e.id !== 'ALL') { const d = el('span', 'dot'); d.style.background = CITY(e.id); b.append(d); } else b.append(icon('map'));
      b.append(document.createTextNode(e.ciudad));
      b.addEventListener('click', () => select(e.id));
      return b;
    }));
  }

  // ---------- Mapa ----------
  const map = { svg: null, vb: [0, 0, M.cols, M.rows], anim: 0, train: null, labels: [], pins: [], hit: new Map() };
  function targetVB(id) {
    if (id === 'ALL') return [0, 0, M.cols, M.rows];
    const e = D.etapas.find((x) => x.id === id); const [x, y] = xyLL(e.lon, e.lat);
    const w = 150, h = w * M.rows / M.cols;
    const cx = id === 'FUK' ? x + 2 : x, cy = y;
    return [Math.max(0, Math.min(M.cols - w, cx - w / 2)), Math.max(0, Math.min(M.rows - h, cy - h / 2)), w, h];
  }
  function setVB(vb) {
    map.vb = vb; map.svg.setAttribute('viewBox', vb.join(' '));
    const px = (map.svg.clientWidth || 800) / vb[2];
    const fs = (isSmall() ? 11 : 14) / px;
    const u = Math.max(0.45, Math.min(2.4, (isSmall() ? 1.4 : 3.2) / px));
    map.labels.forEach((t) => { t.setAttribute('font-size', fs); t.setAttribute('stroke-width', fs * 0.32); });
    map.pins.forEach((p) => {
      p.spr.setAttribute('transform', `translate(${p.cx + 1 - p.w * u / 2},${p.cy + 1 - p.h * u}) scale(${u})`);
      p.halo.setAttribute('x', p.cx + 1 - (p.w + 6) * u / 2); p.halo.setAttribute('y', p.cy + 1 - (p.h + 3) * u);
      p.halo.setAttribute('width', (p.w + 6) * u); p.halo.setAttribute('height', (p.h + 5) * u); p.halo.setAttribute('stroke-width', u * 0.9);
      p.halo.setAttribute('stroke-dasharray', `${2 * u} ${u}`);
      p.shadow.setAttribute('x', p.cx + 1 - (p.w - 2) * u / 2); p.shadow.setAttribute('y', p.cy + 1 + 0.6 * u); p.shadow.setAttribute('width', (p.w - 2) * u); p.shadow.setAttribute('height', u);
      p.text.setAttribute('x', p.cx + 1 + p.L[0] * u); p.text.setAttribute('y', p.cy + 1 + p.L[1] * u);
    });
    map.u = u;
  }
  function animateVB(to) {
    cancelAnimationFrame(map.anim);
    const from = map.vb.slice();
    if (reduceMotion()) { setVB(to); return; }
    const t0 = performance.now(), dur = 700;
    const step = (now) => {
      const t = Math.min(1, (now - t0) / dur), p = t >= 1 ? 1 : springDefault(t * 0.62);
      setVB(from.map((f, i) => f + (to[i] - f) * p));
      if (t < 1) map.anim = requestAnimationFrame(step);
    };
    map.anim = requestAnimationFrame(step);
  }
  function drawMap() {
    const wrap = $('map');
    const svg = sv('svg', { viewBox: map.vb.join(' '), 'shape-rendering': 'crispEdges', role: 'img',
      'aria-label': 'Mapa pixel art del sur de Japón con las líneas Tokaido y Sanyo Shinkansen y la ruta del viaje' });
    svg.append(sv('image', { href: M.img, width: M.cols, height: M.rows, preserveAspectRatio: 'none' }));
    const hit = new Map(); map.labels = []; map.pins = [];
    LINES.forEach((l) => {
      if (hidden.has(l.id)) return;
      const g = sv('g', {});
      (l.multi || [l.st]).forEach((seg) => cells(seg).forEach(([x, y], i) => {
        if (l.dash && i % 3 === 2) return;
        g.append(sv('rect', { x: x + 0.8, y: y + 0.8, width: 2, height: 2, fill: '#0b1220', opacity: 0.5 }));
        g.append(sv('rect', { x, y, width: 2, height: 2, fill: (!l.dash && i % 4 === 0) ? shade(l.color, 0.7) : l.color }));
        for (let a = -1; a <= 2; a++) for (let b = -1; b <= 2; b++) if (!hit.has((x + a) + ',' + (y + b))) hit.set((x + a) + ',' + (y + b), l.name);
      }));
      svg.append(g);
    });
    const gs = sv('g', {});
    Object.keys(S).forEach((k) => { const [x, y] = xy(k);
      gs.append(sv('rect', { x: x - 1, y, width: 4, height: 2, fill: '#0b1220' }));
      gs.append(sv('rect', { x, y: y - 1, width: 2, height: 4, fill: '#0b1220' }));
      gs.append(sv('rect', { x, y, width: 2, height: 2, fill: '#fff' }));
      for (let a = -1; a <= 2; a++) for (let b = -1; b <= 2; b++) hit.set((x + a) + ',' + (y + b), 'Estación · ' + S[k][2]); });
    svg.append(gs);
    // minimapa
    const s = 1, dyI = 0.3 * Math.cos(38 * Math.PI / 180);
    const ins = sv('g', { transform: 'translate(6,6)' });
    ins.append(sv('rect', { x: -2, y: -2, width: 59 * s + 4, height: 63 * s + 4, rx: 5, fill: '#0b1220', opacity: 0.9 }));
    ins.append(sv('image', { href: M.inset, width: 59 * s, height: 63 * s, preserveAspectRatio: 'none' }));
    ins.append(sv('rect', { x: (129.6 - 128.6) / 0.3 * s, y: (45.6 - 37.6) / dyI * s, width: 10.6 / 0.3 * s, height: 4.7 / dyI * s, rx: 1, fill: 'none', stroke: '#FFD166', 'stroke-width': 1.2 }));
    svg.append(ins);
    // destinos
    D.etapas.slice().sort((a, b) => a.orden - b.orden).forEach((e) => {
      const [x, y] = xyLL(e.lon, e.lat), on = e.id === sel;
      const g = sv('g', { class: 'pin' + (on ? ' is-on' : ''), tabindex: 0, role: 'button', 'aria-label': e.ciudad + ', ' + e.fechas });
      const s = SPR[e.id], sw = Math.max(...s.px.map((r) => r.length)), sh = s.px.length;
      const shadow = sv('rect', { fill: '#0b1220', opacity: 0.45 });
      const halo = sv('rect', { class: 'halo', fill: 'none', stroke: '#FFD166' });
      const spr = sv('g', { class: 'spr' }); drawSprite(spr, e.id);
      const bob = sv('g', { class: 'bob' }); bob.append(spr);
      g.append(shadow, halo, bob);
      const L = (isSmall() ? LABEL_SM : LABEL)[e.id] || [8, 0, 'start'];
      const t = sv('text', { 'text-anchor': L[2], 'font-weight': 750, 'font-family': 'Google Sans Flex, Google Sans, system-ui, sans-serif',
        fill: '#fff', stroke: '#0b1220', 'paint-order': 'stroke', 'stroke-linejoin': 'round', 'shape-rendering': 'auto' });
      t.textContent = e.ciudad.replace(' (Haneda)', '') + (isSmall() ? '' : (e.noches ? ' · ' + e.noches + 'n' : ' ✈'));
      g.append(t); map.labels.push(t); map.pins.push({ halo, shadow, spr, text: t, cx: x, cy: y, L, w: sw, h: sh });
      const uh = 2.4;
      for (let a = Math.floor(x - sw * uh / 2); a <= x + sw * uh / 2 + 2; a++) for (let b = Math.floor(y - sh * uh); b <= y + 2; b++) hit.set(a + ',' + b, e);
      const go = () => select(e.id === 'TYO' ? 'HAK' : e.id);
      g.addEventListener('click', go);
      g.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); go(); } });
      svg.append(g);
    });
    map.train = sv('g', { 'pointer-events': 'none' }); svg.append(map.train);
    const tip = el('div', 'tip'); tip.hidden = true;
    svg.addEventListener('pointermove', (ev) => {
      const b = svg.getBoundingClientRect(), [vx, vy, vw, vh] = map.vb;
      const x = Math.floor(vx + (ev.clientX - b.left) / b.width * vw), y = Math.floor(vy + (ev.clientY - b.top) / b.height * vh);
      let v = null; for (const [a, c] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) { v = hit.get((x + a) + ',' + (y + c)); if (v) break; }
      if (!v) { tip.hidden = true; return; }
      tip.textContent = typeof v === 'string' ? v : v.ciudad + ' · ' + (SPR_NAME[v.id] || '') + ' · ' + v.fechas + (v.noches ? ' · ' + v.noches + ' noches' : '');
      tip.hidden = false;
      const wb = $('map').getBoundingClientRect(), tw = tip.offsetWidth;
      let lx = ev.clientX - wb.left + 14; if (lx + tw > wb.width) lx = ev.clientX - wb.left - tw - 14;
      tip.style.left = Math.max(4, lx) + 'px'; tip.style.top = (ev.clientY - wb.top + 16) + 'px';
    });
    svg.addEventListener('pointerleave', () => { tip.hidden = true; });
    wrap.replaceChildren(svg, tip);
    map.svg = svg; map.hit = hit;
    setVB(map.vb);
  }
  function drawTrain(c) {
    const g = map.train; if (!g) return; g.replaceChildren(); if (!c) return;
    const [x, y] = c, k = map.u || 1;
    g.append(sv('rect', { x: x - 3 * k, y: y - 2 * k, width: 8 * k, height: 5 * k, rx: 1.5 * k, fill: '#0b1220' }));
    g.append(sv('rect', { x: x - 2 * k, y: y - k, width: 6 * k, height: 3 * k, rx: k, fill: '#fff' }));
    g.append(sv('rect', { x: x - 2 * k, y: y + k, width: 6 * k, height: k, fill: '#2FA4F5' }));
    g.append(sv('rect', { x: x + 2 * k, y: y - k, width: k, height: k, fill: '#9fd0ff' }));
  }

  // ---------- Chips de líneas ----------
  function drawChips() {
    $('lines').replaceChildren(...LINES.map((l) => {
      const on = !hidden.has(l.id);
      const b = el('button', 'fchip'); b.type = 'button'; b.setAttribute('aria-pressed', String(on));
      const sw = el('span', 'sw'); sw.style.background = l.color; if (l.dash) sw.style.background = 'repeating-linear-gradient(90deg,#fff 0 4px,transparent 4px 7px)'; sw.style.border = l.dash ? '1px solid var(--md-outline)' : '0';
      b.append(on ? icon('check') : sw, document.createTextNode(l.name));
      b.addEventListener('click', () => { on ? hidden.add(l.id) : hidden.delete(l.id); store.set('jp-lines-off', [...hidden]); drawChips(); drawMap(); });
      return b;
    }));
  }

  // ---------- Animación del viaje ----------
  (function setupPlay() {
    const btn = $('play'), now = $('now');
    const steps = []; TRIP.forEach((l, i) => cells(l.st).forEach((c) => steps.push([c, i])));
    let raf = 0, k = 0, last = 0;
    const stop = () => { cancelAnimationFrame(raf); raf = 0; btn.classList.remove('is-playing'); $('play-icon').textContent = 'play_arrow'; $('play-label').textContent = 'Recorrer el viaje'; drawTrain(null); now.classList.remove('is-on'); };
    btn.addEventListener('click', () => {
      if (raf) { stop(); return; }
      if (sel !== 'ALL') select('ALL');
      const step = reduceMotion() ? 6 : 1, wait = reduceMotion() ? 140 : 30; k = 0; last = 0;
      btn.classList.add('is-playing'); $('play-icon').textContent = 'stop'; $('play-label').textContent = 'Detener';
      const tick = (ts) => {
        if (ts - last > wait) {
          last = ts; k += step;
          if (k >= steps.length) { stop(); return; }
          const [c, i] = steps[k]; drawTrain(c);
          const leg = TRIP[i], rows = D.transporte.filter((t) => leg.t.includes(t.id));
          now.textContent = leg.d + ' · ' + rows.map((t) => t.tramo).join(' → ');
          now.classList.add('is-on');
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
  })();

  // ---------- Carrusel de días ----------
  function drawDays() {
    const box = $('days');
    box.replaceChildren(...D.itinerario.map((r) => {
      const stage = r.etapa === 'TYO' ? 'HAK' : r.etapa;
      const [w, n] = r.dia.split(' ');
      const b = el('button', 'day' + (sel === stage ? ' is-on' : '')); b.type = 'button';
      b.setAttribute('aria-label', r.dia + ': ' + r.plan);
      const top = el('div', 'day-top'); top.append(el('span', 'day-n', n), el('span', 'day-w', w + (r.fecha.slice(5, 7) === '03' ? ' · mar' : ' · feb')));
      const city = el('span', 'day-city'); const dot = el('span', 'dot'); dot.style.background = CITY(r.etapa);
      city.append(dot, document.createTextNode((D.etapas.find((e) => e.id === r.etapa) || {}).ciudad || r.etapa));
      b.append(top, city, el('span', 'day-plan', r.plan));
      if (r.hito) { const bd = el('span', 'day-badge ' + ({ 'Maratón': 'race', 'Pokémon': 'poke', 'Vuelo': 'fly' }[r.hito] || '')); bd.append(icon({ 'Maratón': 'sprint', 'Pokémon': 'catching_pokemon', 'Vuelo': 'flight_takeoff' }[r.hito] || 'star')); b.append(bd); }
      b.addEventListener('click', () => select(stage));
      return b;
    }));
  }
  document.querySelectorAll('[data-scroll]').forEach((b) => b.addEventListener('click', () => {
    const c = $('days'); c.scrollBy({ left: +b.dataset.scroll * c.clientWidth * 0.8, behavior: reduceMotion() ? 'auto' : 'smooth' });
  }));

  // ---------- Detalle y hoteles ----------
  function kanjiBox(id) { const k = el('div', 'kanji'); k.append(spriteSVG(id)); const j = el('span', 'kanji-jp', (D.kanji || {})[id] || ''); j.style.background = CITY(id); k.append(j); k.title = SPR_NAME[id] || ''; return k; }
  function drawDetail() {
    const box = $('detalle');
    if (sel === 'ALL') {
      const h = el('h2', 'title-l'); h.append(icon('route'), document.createTextNode('Resumen del viaje'));
      const grid = el('div', 'overview');
      STAGES.forEach((e) => {
        const b = el('button', 'ov'); b.type = 'button';
        const t = el('div'); t.append(el('div', 'city-name', e.ciudad), el('div', 'city-meta', e.fechas + ' · ' + e.noches + ' noches'));
        t.querySelector('.city-name').style.fontSize = '20px';
        b.append(kanjiBox(e.id), t); b.addEventListener('click', () => select(e.id));
        grid.append(b);
      });
      box.replaceChildren(h, grid);
      return;
    }
    const e = D.etapas.find((x) => x.id === sel);
    const head = el('div', 'city-head'); const t = el('div');
    t.append(el('div', 'city-name', e.ciudad), el('div', 'city-meta', e.fechas + ' · ' + e.noches + ' noches · ' + e.tipo + ' · ' + (SPR_NAME[e.id] || '')));
    head.append(kanjiBox(e.id), t);
    const ul = el('ul', 'list');
    D.itinerario.filter((r) => r.etapa === e.id || (e.id === 'HAK' && r.etapa === 'TYO')).forEach((r) => {
      const li = el('li', r.hito ? 'h-' + r.hito : ''); li.append(el('span', 'tag', r.dia), el('span', null, r.plan)); ul.append(li);
    });
    box.replaceChildren(head, ul);
  }
  function drawHotels() {
    const box = $('hoteles');
    const list = sel === 'ALL' ? rec : D.alojamientos.filter((a) => a.etapa === sel);
    box.replaceChildren(...list.map((a) => {
      const card = el('article', 'hotel' + (a.eleccion === 'Recomendado' ? ' is-rec' : ''));
      const top = el('div', 'h-top'), nm = el('div');
      const name = /^https?:\/\//.test(a.fuente) ? Object.assign(el('a', 'h-name', a.nombre), { href: a.fuente, target: '_blank', rel: 'noopener' }) : el('span', 'h-name', a.nombre);
      const badge = el('div'); const bd = el('span', 'badge'); bd.append(icon(a.eleccion === 'Recomendado' ? 'verified' : 'swap_horiz'), document.createTextNode(a.eleccion)); badge.append(bd);
      nm.append(name, badge);
      const pr = el('div', 'price'); pr.append(el('div', 'price-v', '$' + a.usd_min + '–' + a.usd_max));
      const ps = el('div', 'price-s', 'USD/noche · '); ps.append(el('span', 'conf c-' + a.confianza, a.confianza)); pr.append(ps);
      top.append(nm, pr);
      const pro = el('p', 'h-pro'); pro.append(icon('add_circle'), el('span', null, a.ventaja));
      const con = el('p', 'h-pro'); con.append(icon('remove_circle'), el('span', null, a.contra));
      card.append(top, el('p', 'h-meta', a.zona + ' · ' + a.cama + (a.meta && a.meta !== '—' ? ' · ' + a.meta : '')), pro, con);
      return card;
    }));
  }

  // ---------- Costos ----------
  function drawChart() {
    const box = $('chart');
    const rows = STAGES.map((e) => { const r = rec.find((a) => a.etapa === e.id); return { e, min: r ? r.usd_min * e.noches : 0, max: r ? r.usd_max * e.noches : 0 }; });
    const maxV = Math.max(...rows.map((r) => r.max), T.trans) * 1.05;
    const mk = (label, color, min, max, txt) => {
      const row = el('div', 'bar-row');
      const lb = el('div', 'bar-label'); const d = el('span', 'dot'); d.style.background = color; lb.append(d, document.createTextNode(label));
      const tr = el('div', 'bar-track'); tr.setAttribute('role', 'img'); tr.setAttribute('aria-label', label + ': ' + txt);
      const rg = el('div', 'bar-range'); rg.style.width = (max / maxV * 100) + '%'; rg.style.background = color;
      const mn = el('div', 'bar-min'); mn.style.width = (min / maxV * 100) + '%'; mn.style.background = color;
      tr.append(rg, mn);
      row.append(lb, tr, el('div', 'bar-v', txt));
      return row;
    };
    const items = rows.map((r) => mk(r.e.ciudad, CITY(r.e.id), r.min, r.max, usd(r.min) + '–' + usd(r.max)));
    items.push(mk('Trenes', 'var(--md-outline)', T.trans, T.trans, usd(T.trans)));
    const tot = el('div', 'bar-row bar-total');
    tot.append(el('div', 'bar-label', 'Total'), el('div', 'support', 'Color sólido = mínimo estimado · tenue = máximo'), el('div', 'bar-v', usd(T.amin + T.trans) + '–' + usd(T.amax + T.trans)));
    items.push(tot);
    box.classList.remove('is-in'); box.replaceChildren(...items);
    const io = new IntersectionObserver((en) => { if (en.some((x) => x.isIntersecting)) { requestAnimationFrame(() => box.classList.add('is-in')); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(box);
  }
  function drawTables() {
    const order = {}; D.etapas.forEach((e) => { order[e.id] = e.orden; });
    const td = (t, cls) => el('td', cls, t);
    $('t-aloj').replaceChildren(...D.alojamientos.slice().sort((a, b) => order[a.etapa] - order[b.etapa]).map((a) => {
      const tr = el('tr', a.eleccion === 'Recomendado' ? 'is-rec' : '');
      tr.append(td(a.nombre), td(a.zona), td(a.eleccion), td(String(a.usd_min), 'num'), td(String(a.usd_max), 'num'), td(a.meta), td(a.confianza, 'conf c-' + a.confianza));
      return tr;
    }));
    $('t-trans').replaceChildren(...D.transporte.map((t) => {
      const tr = el('tr'); tr.append(td(t.fecha), td(t.tramo), td(t.servicio), td(fmt(t.yen_pp), 'num'), td(t.confianza, 'conf c-' + t.confianza)); return tr;
    }));
  }
  (function tabs() {
    const tabs = [...document.querySelectorAll('.tab')];
    const show = (t) => { tabs.forEach((x) => { const on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; $(x.getAttribute('aria-controls')).hidden = !on; }); };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => show(t));
      t.addEventListener('keydown', (ev) => { const d = ev.key === 'ArrowRight' ? 1 : ev.key === 'ArrowLeft' ? -1 : 0; if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; show(n); n.focus(); } });
    });
    show(tabs[0]);
  })();

  // ---------- Pendientes ----------
  function drawChecklist() {
    const done = new Set(store.get('jp-done', []));
    const items = D.pendientes || [];
    $('checklist').replaceChildren(...items.map((p) => {
      const li = el('li'); const lab = el('label', 'check' + (done.has(p.id) ? ' is-done' : ''));
      const cb = el('input'); cb.type = 'checkbox'; cb.checked = done.has(p.id);
      cb.addEventListener('change', () => { cb.checked ? done.add(p.id) : done.delete(p.id); store.set('jp-done', [...done]); lab.classList.toggle('is-done', cb.checked); progress(); });
      const t = el('div'); const when = el('div', 'c-when'); when.append(icon('schedule'), document.createTextNode(p.plazo));
      t.append(el('div', 'c-task', p.tarea), when);
      lab.append(cb, t); li.append(lab); return li;
    }));
    function progress() {
      const n = items.filter((p) => done.has(p.id)).length, f = items.length ? n / items.length : 0;
      $('pend-count').textContent = `${n} de ${items.length} listos`;
      const w = $('wavy'); const W = 200, amp = 3, per = 14; let d = 'M0 8';
      for (let x = 0; x <= W; x += 2) d += ` L${x} ${8 + amp * Math.sin(x / per * 2 * Math.PI)}`;
      const total = W * 1.15;
      w.replaceChildren(
        sv('path', { d: `M${Math.max(f * W + 6, 0)} 8 L${W} 8`, stroke: 'var(--md-secondary-container)', 'stroke-width': 4, 'stroke-linecap': 'round', fill: 'none' }),
        sv('path', { d, stroke: 'var(--md-primary)', 'stroke-width': 4, 'stroke-linecap': 'round', fill: 'none', 'stroke-dasharray': `${f * total} ${total}`, style: 'transition:stroke-dasharray 500ms var(--spring-default)' }),
        sv('circle', { cx: W, cy: 8, r: 2, fill: 'var(--md-primary)' })
      );
    }
    progress();
  }

  // ---------- Selección ----------
  function select(id) {
    sel = id;
    drawStages(); drawDays(); drawDetail(); drawHotels();
    map.svg && map.svg.querySelectorAll('.pin').forEach((p) => p.classList.toggle('is-on', p.getAttribute('aria-label').startsWith((D.etapas.find((e) => e.id === id) || {}).ciudad || '§')));
    animateVB(targetVB(id));
    const c = $('days'), on = c.querySelector('.day.is-on');
    if (on) c.scrollTo({ left: on.offsetLeft - c.offsetLeft - 4, behavior: reduceMotion() ? 'auto' : 'smooth' });
  }

  function redrawAll() { drawStages(); drawChips(); drawMap(); drawDays(); drawDetail(); drawHotels(); drawChart(); }
  $('party').replaceChildren(...['KYO', 'FUK', 'OSA', 'HAK', 'TYO'].map(spriteSVG));
  redrawAll(); drawTables(); drawChecklist();
  let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { drawMap(); }, 150); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => setVB(map.vb));
})();
