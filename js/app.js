/* Japón 2027 · página estática para GitHub Pages (sin dependencias). */
(function () {
  'use strict';
  const D = window.JP_DATA;
  const SVGNS = 'http://www.w3.org/2000/svg';

  // ---------- Geografía del mapa (rejilla de píxeles) ----------
  const M = {
    lon0: 129.6, lat1: 37.6, dx: 0.06, dy: 0.06 * Math.cos(34.6 * Math.PI / 180),
    cols: 177, rows: 95, img: 'img/map_main.png', inset: 'img/map_inset.png'
  };
  const CITY = { KYO: '#d64541', FUK: '#ffcf5c', OSA: '#ff7b39', HAK: '#c77dff', TYO: '#9fd0ff' };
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
    { name: 'Tokaido Shinkansen', color: '#ff9f1c', st: ['shinagawa', 'shinyoko', 'odawara', 'atami', 'mishima', 'shizuoka', 'hamamatsu', 'toyohashi', 'nagoya', 'gifu', 'maibara', 'kyoto', 'shinosaka'] },
    { name: 'Sanyo Shinkansen', color: '#3fa9f5', st: ['shinosaka', 'shinkobe', 'himeji', 'okayama', 'fukuyama', 'hiroshima', 'shinyama', 'kokura', 'hakata'] },
    { name: 'Keikyu · Haneda–Shinagawa', color: '#e5383b', st: ['haneda', 'shinagawa'] },
    { name: 'Hakone Tozan · Odawara–Yumoto', color: '#c77dff', st: ['odawara', 'yumoto'] },
    { name: 'Excursión · Dazaifu y Futsukaichi', color: '#ffffff', st: ['hakata', 'dazaifu'], dash: true },
    { name: 'Excursión · Itoshima (bus)', color: '#ffffff', st: ['hakata', 'futamigaura'], dash: true },
    { name: 'Excursión · Ohara (metro + bus)', color: '#ffffff', st: ['kyoto', 'ohara'], dash: true }
  ];
  const TRIP = [
    { d: '18 feb', t: ['T1', 'T2'], st: ['haneda', 'shinagawa', 'shinyoko', 'odawara', 'atami', 'mishima', 'shizuoka', 'hamamatsu', 'toyohashi', 'nagoya', 'gifu', 'maibara', 'kyoto'] },
    { d: '23 feb', t: ['T3'], st: ['kyoto', 'shinosaka', 'shinkobe', 'himeji', 'okayama', 'fukuyama', 'hiroshima', 'shinyama', 'kokura', 'hakata'] },
    { d: '26 feb', t: ['T4'], st: ['hakata', 'kokura', 'shinyama', 'hiroshima', 'fukuyama', 'okayama', 'himeji', 'shinkobe', 'shinosaka'] },
    { d: '28 feb', t: ['T5'], st: ['shinosaka', 'kyoto', 'maibara', 'gifu', 'nagoya', 'toyohashi', 'hamamatsu', 'shizuoka', 'mishima', 'atami', 'odawara', 'yumoto'] },
    { d: '2 mar', t: ['T7', 'T8'], st: ['yumoto', 'odawara', 'shinyoko', 'shinagawa', 'haneda'] }
  ];
  const LABEL = { TYO: [2, -3, 'end'], KYO: [3, -2.5, 'start'], FUK: [0, 4.6, 'middle'], OSA: [-3, 3.6, 'end'], HAK: [-3, -2.5, 'end'] };

  let sel = 'KYO';

  // ---------- Utilidades ----------
  const fmt = (n) => Math.round(n).toLocaleString('en-US');
  const usd = (n) => '$' + fmt(n);
  const sum = (arr, f) => arr.reduce((a, x) => a + (+f(x) || 0), 0);
  const el = (tag, cls, txt) => { const n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; };
  const sv = (tag, attrs) => { const n = document.createElementNS(SVGNS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); return n; };
  const xyLL = (lon, lat) => [Math.floor((lon - M.lon0) / M.dx), Math.floor((M.lat1 - lat) / M.dy)];
  const xy = (k) => xyLL(S[k][0], S[k][1]);
  const darker = (hex) => { const v = parseInt(hex.slice(1), 16); const f = (c) => Math.round(c * 0.65); return '#' + [f(v >> 16), f((v >> 8) & 255), f(v & 255)].map((c) => c.toString(16).padStart(2, '0')).join(''); };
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

  // ---------- Totales ----------
  function totals() {
    const noches = sum(D.etapas, (e) => e.noches);
    const rec = D.alojamientos.filter((a) => a.eleccion === 'Recomendado');
    const amin = sum(rec, (a) => a.usd_min * a.noches), amax = sum(rec, (a) => a.usd_max * a.noches);
    const rate = +(D.supuestos.find((s) => s.clave === 'usd_jpy') || {}).valor || 157;
    const pers = +(D.supuestos.find((s) => s.clave === 'personas') || {}).valor || 2;
    const tu = Math.round(sum(D.transporte, (t) => t.yen_pp) * pers / rate);
    const set = (id, v) => { document.getElementById(id).textContent = v; };
    set('lead-aloj', usd(amin) + '–' + usd(amax)); set('lead-noches', noches); set('k-noches', noches);
    set('k-aloj', usd(amin) + '–' + usd(amax)); set('k-trans', usd(tu)); set('k-total', usd(amin + tu) + '–' + usd(amax + tu));
  }

  // ---------- Mapa ----------
  const map = { trainLayer: null };
  function drawMap() {
    const wrap = document.getElementById('map');
    const px = Math.max(280, wrap.clientWidth || 600) / M.cols;
    const svg = sv('svg', { viewBox: `0 0 ${M.cols} ${M.rows}`, 'shape-rendering': 'crispEdges', role: 'img',
      'aria-label': 'Mapa pixel art del sur de Japón con las líneas Tokaido y Sanyo Shinkansen y la ruta del viaje' });
    svg.append(sv('image', { href: M.img, width: M.cols, height: M.rows, preserveAspectRatio: 'none' }));
    const hit = new Map();

    const gl = sv('g', {});
    LINES.forEach((l) => cells(l.st).forEach(([x, y], i) => {
      if (l.dash && i % 2) return;
      gl.append(sv('rect', { x: x + 0.25, y: y + 0.25, width: 1, height: 1, fill: '#0d1626', opacity: 0.55 }));
      gl.append(sv('rect', { x, y, width: 1, height: 1, fill: (!l.dash && i % 3 === 0) ? darker(l.color) : l.color }));
      if (!hit.has(x + ',' + y)) hit.set(x + ',' + y, l.name);
    }));
    svg.append(gl);

    const gs = sv('g', {});
    Object.keys(S).forEach((k) => { const [x, y] = xy(k);
      gs.append(sv('rect', { x, y, width: 1, height: 1, fill: '#fff', stroke: '#0d1626', 'stroke-width': 0.25 }));
      hit.set(x + ',' + y, 'Estación · ' + S[k][2]); });
    svg.append(gs);

    // Minimapa de Japón con el recuadro visible
    const s = 0.42, dyI = 0.3 * Math.cos(38 * Math.PI / 180);
    const ins = sv('g', { transform: 'translate(2,2)' });
    ins.append(sv('rect', { x: -1, y: -1, width: 59 * s + 2, height: 63 * s + 2, fill: '#0d1626' }));
    ins.append(sv('image', { href: M.inset, width: 59 * s, height: 63 * s, preserveAspectRatio: 'none' }));
    ins.append(sv('rect', { x: (129.6 - 128.6) / 0.3 * s, y: (45.6 - 37.6) / dyI * s, width: 10.6 / 0.3 * s, height: 4.7 / dyI * s, fill: 'none', stroke: '#ffcf5c', 'stroke-width': 0.6 }));
    svg.append(ins);

    const fs = Math.max(2.2, 11 / px);
    D.etapas.slice().sort((a, b) => a.orden - b.orden).forEach((e) => {
      const [x, y] = xyLL(e.lon, e.lat), on = e.id === sel, r = on ? 2 : 1.5;
      const g = sv('g', { class: 'jp-pin', tabindex: 0, role: 'button', 'aria-label': e.ciudad + ', ' + e.fechas });
      g.append(sv('rect', { x: x - r - 0.5, y: y - r - 0.5, width: 2 * r + 2, height: 2 * r + 2, fill: on ? '#ffcf5c' : '#0d1626' }));
      g.append(sv('rect', { x: x - r + 0.5, y: y - r + 0.5, width: 2 * r, height: 2 * r, fill: CITY[e.id] || '#fff' }));
      const L = LABEL[e.id] || [2, 0, 'start'];
      const t = sv('text', { x: x + L[0], y: y + L[1], 'text-anchor': L[2], 'font-size': fs, 'font-weight': 800,
        'font-family': 'ui-monospace,Menlo,Consolas,monospace', fill: '#fff', stroke: '#0d1626', 'stroke-width': fs * 0.28, 'paint-order': 'stroke' });
      t.textContent = e.ciudad.replace(' (Haneda)', '').toUpperCase() + (e.noches ? ' ×' + e.noches : ' ✈');
      g.append(t);
      for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) hit.set((x + a) + ',' + (y + b), e);
      const go = () => select(e.id === 'TYO' ? 'HAK' : e.id);
      g.addEventListener('click', go);
      g.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); go(); } });
      svg.append(g);
    });

    map.trainLayer = sv('g', { 'pointer-events': 'none' });
    svg.append(map.trainLayer);

    const tip = el('div', 'jp-tip'); tip.hidden = true;
    svg.addEventListener('pointermove', (ev) => {
      const b = svg.getBoundingClientRect();
      const x = Math.floor((ev.clientX - b.left) / b.width * M.cols), y = Math.floor((ev.clientY - b.top) / b.height * M.rows);
      let v = null; for (const [a, c] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) { v = hit.get((x + a) + ',' + (y + c)); if (v) break; }
      if (!v) { tip.hidden = true; return; }
      tip.textContent = typeof v === 'string' ? v : v.ciudad + ' · ' + v.fechas + (v.noches ? ' · ' + v.noches + ' noches' : '');
      tip.hidden = false;
      const wb = wrap.getBoundingClientRect(), tw = tip.offsetWidth;
      let lx = ev.clientX - wb.left + 12; if (lx + tw > wb.width) lx = ev.clientX - wb.left - tw - 12;
      tip.style.left = Math.max(0, lx) + 'px'; tip.style.top = (ev.clientY - wb.top + 14) + 'px';
    });
    svg.addEventListener('pointerleave', () => { tip.hidden = true; });
    wrap.replaceChildren(svg, tip);
  }
  function drawTrain(c) {
    const g = map.trainLayer; if (!g) return; g.replaceChildren(); if (!c) return;
    const [x, y] = c;
    g.append(sv('rect', { x: x - 1.5, y: y - 1.5, width: 4, height: 4, fill: '#0d1626' }));
    g.append(sv('rect', { x: x - 1, y: y - 1, width: 3, height: 3, fill: '#fff' }));
    g.append(sv('rect', { x: x - 1, y: y - 1, width: 3, height: 1, fill: '#3f7fd6' }));
  }

  // ---------- Animación del viaje ----------
  function setupPlay() {
    const btn = document.getElementById('play'), now = document.getElementById('now');
    const steps = []; TRIP.forEach((l, i) => cells(l.st).forEach((c) => steps.push([c, i])));
    let raf = 0, k = 0, last = 0;
    const stop = () => { cancelAnimationFrame(raf); raf = 0; btn.textContent = '▶ Recorrer el viaje'; drawTrain(null); now.textContent = ''; };
    btn.addEventListener('click', () => {
      if (raf) { stop(); return; }
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const step = reduce ? 6 : 1, wait = reduce ? 120 : 28; k = 0; last = 0; btn.textContent = '■ Detener';
      const tick = (ts) => {
        if (ts - last > wait) {
          last = ts; k += step;
          if (k >= steps.length) { stop(); return; }
          const [c, i] = steps[k]; drawTrain(c);
          const leg = TRIP[i], rows = D.transporte.filter((t) => leg.t.includes(t.id));
          now.textContent = leg.d + ' · ' + rows.map((t) => t.tramo + ' (' + t.servicio + ')').join(' + ');
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
  }

  // ---------- Barra de días, detalle y hoteles ----------
  function drawDays() {
    document.getElementById('days').replaceChildren(...D.itinerario.map((r) => {
      const [w, n] = r.dia.split(' ');
      const b = el('button', 'jp-dbtn' + (r.etapa === sel || (sel === 'HAK' && r.etapa === 'TYO') ? ' is-sel' : '') + (r.hito === 'Maratón' ? ' is-race' : ''));
      b.type = 'button'; b.style.background = CITY[r.etapa] || '#ddd'; b.title = r.dia + ' · ' + r.plan;
      b.append(el('span', 'n', n), el('span', 'w', w));
      b.addEventListener('click', () => select(r.etapa === 'TYO' ? 'HAK' : r.etapa));
      return b;
    }));
  }
  function drawDetail() {
    const e = D.etapas.find((x) => x.id === sel) || D.etapas[1];
    const head = el('div', 'jp-city');
    head.append(el('span', 'jp-city-n jp-mono', e.ciudad.toUpperCase()));
    const pill = el('span', 'jp-pill jp-mono', e.fechas + ' · ' + e.noches + ' noches'); pill.style.background = CITY[e.id] || '#fff';
    head.append(pill);
    const ul = el('ul', 'jp-list');
    D.itinerario.filter((r) => r.etapa === e.id || (e.id === 'HAK' && r.etapa === 'TYO')).forEach((r) => {
      const li = el('li', r.hito ? 'h-' + r.hito : ''); li.append(el('span', 'jp-tag jp-mono', r.dia), el('span', null, r.plan)); ul.append(li);
    });
    document.getElementById('detalle').replaceChildren(head, ul);

    const box = el('div', 'jp-hotels');
    D.alojamientos.filter((a) => a.etapa === sel).forEach((a) => {
      const card = el('div', 'jp-hotel' + (a.eleccion === 'Recomendado' ? ' is-rec' : ''));
      const top = el('div', 'jp-htop'), nm = el('div');
      const name = /^https?:\/\//.test(a.fuente) ? Object.assign(el('a', 'jp-hname', a.nombre), { href: a.fuente, target: '_blank', rel: 'noopener' }) : el('span', 'jp-hname', a.nombre);
      nm.append(name, el('span', 'jp-badge jp-mono', a.eleccion));
      top.append(nm, el('div', 'jp-price jp-mono', '$' + a.usd_min + '–$' + a.usd_max));
      const meta = el('p', 'jp-meta', a.zona + ' · ' + a.cama + (a.meta && a.meta !== '—' ? ' · ' + a.meta : '') + ' · por noche · ');
      meta.append(el('span', 'c-' + a.confianza, a.confianza));
      card.append(top, meta, el('p', 'jp-pro', '＋ ' + a.ventaja), el('p', 'jp-pro', '－ ' + a.contra));
      box.append(card);
    });
    if (!box.children.length) box.append(el('p', 'jp-meta', 'Sin alojamiento en esta etapa.'));
    document.getElementById('hoteles').replaceChildren(box);
  }
  function drawTables() {
    const order = {}; D.etapas.forEach((e) => { order[e.id] = e.orden; });
    const td = (t, cls) => el('td', cls, t);
    document.getElementById('t-aloj').replaceChildren(...D.alojamientos.slice().sort((a, b) => order[a.etapa] - order[b.etapa]).map((a) => {
      const tr = el('tr', a.eleccion === 'Recomendado' ? 'is-rec' : '');
      tr.append(td(a.nombre), td(a.zona), td(a.eleccion), td(String(a.usd_min), 'jp-num'), td(String(a.usd_max), 'jp-num'), td(a.meta), td(a.confianza, 'c-' + a.confianza));
      return tr;
    }));
    document.getElementById('t-trans').replaceChildren(...D.transporte.map((t) => {
      const tr = el('tr'); tr.append(td(t.fecha), td(t.tramo), td(t.servicio), td(fmt(t.yen_pp), 'jp-num'), td(t.confianza, 'c-' + t.confianza)); return tr;
    }));
  }

  function select(id) { sel = id; drawMap(); drawDays(); drawDetail(); }

  totals(); drawTables(); select(sel); setupPlay();
  let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(drawMap, 150); });
})();
