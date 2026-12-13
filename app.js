/* Ideas en el tiempo — grafo 3D de conceptos filosóficos.
   Datos: data/datos.js (window.DATOS). Los cambios hechos en «Tablas» se guardan en localStorage. */
(() => {
'use strict';

const LS_DATA = 'ideas3.datos.v1';
const LS_UI = 'ideas3.ui.v1';
const TIPOS = ['choque directo', 'choque indirecto', 'afinidad', 'tema'];
const TIPO_LABEL = { 'choque directo': 'Choque directo', 'choque indirecto': 'Choque indirecto', 'afinidad': 'Afinidad / influencia', 'tema': 'Pertenece a tema' };
const K = 7;          // unidades 3D por año (eje X = tiempo)
const Y0 = 1900;      // año que cae en x = 0

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clone = o => JSON.parse(JSON.stringify(o));
const norm = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  del(k) { try { localStorage.removeItem(k); } catch {} },
};

/* ================= datos ================= */
function normalize(d) {
  d = d || {};
  const out = {
    temas: (d.temas || []).map(t => ({ id: String(t.id), nombre: t.nombre || t.id, descripcion: t.descripcion || '' })),
    autores: (d.autores || []).map(a => ({ id: String(a.id), nombre: a.nombre || a.id, color: a.color || '#888888' })),
    etapas: (d.etapas || []).map(e => ({ autor: e.autor, n: +e.n || 1, nombre: e.nombre || '', obras: e.obras || '' })),
    conceptos: (d.conceptos || []).map(c => ({
      id: String(c.id), nombre: c.nombre || c.id, autor: c.autor, etapa: +c.etapa || 0, libro: c.libro || '',
      anio: Number.isFinite(+c.anio) ? +c.anio : 1900,
      temas: Array.isArray(c.temas) ? c.temas : String(c.temas || '').split(/[;,]/).map(s => s.trim()).filter(Boolean),
      importancia: clamp(+c.importancia || 3, 1, 5), dominio: clamp(+c.dominio || 1, 1, 5), definicion: c.definicion || '',
    })),
    enlaces: (d.enlaces || []).map(e => ({
      origen: e.origen, destino: e.destino, tipo: TIPOS.includes(e.tipo) ? e.tipo : 'afinidad',
      fuerza: clamp(+e.fuerza || 1, 1, 3), explicacion: e.explicacion || '',
    })),
  };
  return out;
}

let D = normalize(store.get(LS_DATA) || clone(window.DATOS || {}));
let hasLocal = !!store.get(LS_DATA);
const ui = Object.assign({
  theme: null, mode: 'tiempo', labels: false, hiddenAuthors: [], hiddenTipos: [],
  desde: null, hasta: null, ventana: 0, filtersOpen: window.innerWidth > 820, tabla: 'conceptos',
  temasFiltro: [], paso: { on: false, idx: 0, acum: true }, estudiados: {},
  panel: 'filtros', an: { metric: 'btw', red: 'todas', size: false, hi: false },
}, store.get(LS_UI) || {});
ui.paso = Object.assign({ on: false, idx: 0, acum: true }, ui.paso);
ui.an = Object.assign({ metric: 'btw', red: 'todas', size: false, hi: false }, ui.an);
const saveUI = () => store.set(LS_UI, ui);
let saveTimer = null;
function saveData() {
  hasLocal = true;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => store.set(LS_DATA, D), 150);
  updateNote();
}

const peso = c => c.importancia * (6 - c.dominio);           // 1 … 25
const autorById = id => D.autores.find(a => a.id === id);
const temaById = id => D.temas.find(t => t.id === id);
const conceptoById = id => D.conceptos.find(c => c.id === id);
const etapasDe = autor => D.etapas.filter(e => e.autor === autor).sort((a, b) => a.n - b.n);
const etapaNombre = c => {
  if (!c.etapa) return autorById(c.autor)?.nombre || c.autor;
  return etapasDe(c.autor).find(e => e.n === c.etapa)?.nombre || `${autorById(c.autor)?.nombre || c.autor} ${c.etapa}`;
};

/* ---- color: autor = color base; etapa = tono (1 claro → última fuerte) ---- */
function hexToHsl(hex) {
  let h = hex.replace('#', ''); if (h.length === 3) h = h.split('').map(x => x + x).join('');
  const r = parseInt(h.slice(0, 2), 16) / 255, g = parseInt(h.slice(2, 4), 16) / 255, b = parseInt(h.slice(4, 6), 16) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let H = 0, S = 0; const L = (mx + mn) / 2;
  if (mx !== mn) {
    const d = mx - mn; S = L > .5 ? d / (2 - mx - mn) : d / (mx + mn);
    H = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; H /= 6;
  }
  return [H * 360, S * 100, L * 100];
}
function hslToHex(h, s, l) {
  s /= 100; l /= 100;
  const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return '#' + [f(0), f(8), f(4)].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('');
}
function toneOf(autorId, n) {
  const base = autorById(autorId)?.color || '#888888';
  const et = etapasDe(autorId);
  if (!n || et.length < 2) return base;
  const idx = Math.max(0, et.findIndex(e => e.n === n));
  const t = idx / (et.length - 1);
  const [H, S, L] = hexToHsl(base);
  const light = Math.min(L + 22, 84), strong = Math.max(L - 8, 22);
  return hslToHex(H, clamp(S + (t - .5) * 10, 0, 100), light + (strong - light) * t);
}
const isDark = () => document.documentElement.dataset.theme === 'dark';
const temaColor = () => isDark() ? '#cfccc4' : '#7c818a';
function colorOf(n) { return n.kind === 'tema' ? temaColor() : toneOf(n.ref.autor, n.ref.etapa); }

/* ================= tema claro/oscuro ================= */
function applyTheme() {
  const t = ui.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = t;
}
applyTheme();

/* ================= grafo 3D ================= */
const T = window.THREE;
const el = $('#graph');
let Graph;
try {
  Graph = new window.ForceGraph3D(el, { controlType: 'orbit' });
} catch (err) {
  el.innerHTML = '<div class="sin-webgl"><b>Este navegador no puede mostrar gráficos 3D.</b><br>Activa la «aceleración por hardware» en la configuración del navegador y vuelve a abrir la página, o prueba con otro navegador.</div>';
  throw err;
}
let graphData = { nodes: [], links: [] };
const sel = { id: null };      // id de nodo seleccionado (concepto o 't:tema')
let hoverId = null;
let cursorYear = 1900;
let yMin = 1830, yMax = 2010;

const xOf = y => (y - Y0) * K;
const radius = n => {
  if (n.kind === 'tema') return 13;
  if (ui.an.size && M && M.byId[n.id]) return 2.4 + Math.sqrt(metricNorm(n.id)) * 9.5;
  return 2.6 + Math.sqrt(peso(n.ref)) * 1.55;
};

function nodeIdFor(rawId) {
  if (conceptoById(rawId)) return rawId;
  if (temaById(rawId)) return 't:' + rawId;
  return null;
}

function buildData() {
  const prev = new Map(graphData.nodes.map(n => [n.id, n]));
  const keep = n => {
    const p = prev.get(n.id);
    if (p) ['x', 'y', 'z', 'vx', 'vy', 'vz'].forEach(k => { n[k] = p[k]; });
    else if (n.kind === 'concepto') { n.x = xOf(n.ref.anio); n.y = (Math.random() - .5) * 80; n.z = (Math.random() - .5) * 80; }
    return n;
  };
  const nodes = [];
  D.temas.forEach(t => nodes.push(keep({ id: 't:' + t.id, kind: 'tema', ref: t })));
  D.conceptos.forEach(c => nodes.push(keep({ id: c.id, kind: 'concepto', ref: c })));
  const links = [];
  D.conceptos.forEach(c => c.temas.forEach(t => {
    if (temaById(t)) links.push({ source: c.id, target: 't:' + t, tipo: 'tema', fuerza: 2, auto: true });
  }));
  D.enlaces.forEach(e => {
    const s = nodeIdFor(e.origen), t = nodeIdFor(e.destino);
    if (s && t && s !== t) links.push({ source: s, target: t, tipo: e.tipo, fuerza: e.fuerza, ref: e });
  });
  const ys = D.conceptos.map(c => c.anio);
  if (ys.length) { yMin = Math.floor((Math.min(...ys) - 5) / 10) * 10; yMax = Math.ceil((Math.max(...ys) + 5) / 10) * 10; }
  graphData = { nodes, links };
  updateVisibility();
  applyFix();
  return graphData;
}

/* ---- texturas ---- */
let glowTexture = null;
function glowTex() {
  if (glowTexture) return glowTexture;
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.25, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  glowTexture = new T.CanvasTexture(c);
  return glowTexture;
}
function makeLabel(text, strong, h) {
  const fs = 56, pad = 14;
  const c = document.createElement('canvas'), g = c.getContext('2d');
  const font = `${strong ? 700 : 600} ${fs}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
  g.font = font;
  const w = Math.ceil(g.measureText(text).width) + pad * 2;
  c.width = w; c.height = fs + pad * 2;
  g.font = font; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.lineWidth = 12; g.strokeStyle = isDark() ? 'rgba(14,16,19,.9)' : 'rgba(244,243,239,.92)';
  g.strokeText(text, pad, c.height / 2);
  g.fillStyle = isDark() ? (strong ? '#ffffff' : '#e7e8ea') : (strong ? '#15171a' : '#2a2e34');
  g.fillText(text, pad, c.height / 2);
  // Los píxeles vacíos llevan el color del borde; si fueran negros, al reducirse ensuciarían la etiqueta.
  const img = g.getImageData(0, 0, c.width, c.height), px = img.data, bg = isDark() ? [14, 16, 19] : [244, 243, 239];
  for (let i = 0; i < px.length; i += 4) if (!px[i + 3]) { px[i] = bg[0]; px[i + 1] = bg[1]; px[i + 2] = bg[2]; }
  const tex = new T.CanvasTexture(img);
  tex.colorSpace = T.SRGBColorSpace; tex.minFilter = T.LinearMipmapLinearFilter; tex.generateMipmaps = true; tex.anisotropy = 4;
  const sp = new T.Sprite(new T.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false }));
  sp.scale.set(h * c.width / c.height, h, 1);
  sp.renderOrder = 10;
  return sp;
}
const short = (s, n = 34) => s.length > n ? s.slice(0, n - 1) + '…' : s;

function nodeObject(n) {
  const g = new T.Group();
  const r = radius(n), col = new T.Color(colorOf(n));
  const mat = new T.MeshLambertMaterial({
    color: col, emissive: col, emissiveIntensity: isDark() ? .35 : .12, transparent: true, opacity: n.kind === 'tema' ? .9 : 1,
  });
  const mesh = new T.Mesh(new T.SphereGeometry(r, 28, 18), mat);
  g.add(mesh);
  let halo = null;
  if (isDark()) {
    halo = new T.Sprite(new T.SpriteMaterial({ map: glowTex(), color: col, transparent: true, opacity: n.kind === 'tema' ? .25 : .5, blending: T.AdditiveBlending, depthWrite: false }));
    halo.scale.set(r * 4.4, r * 4.4, 1);
    g.add(halo);
  }
  const name = n.kind === 'tema' ? n.ref.nombre.toUpperCase() : short(n.ref.nombre);
  const label = makeLabel(name, n.kind === 'tema', n.kind === 'tema' ? 18 : 8.5);
  label.position.y = r + (n.kind === 'tema' ? 11 : 5.5);
  g.add(label);
  n.__o = { mesh, mat, halo, label, baseOpacity: mat.opacity, haloOpacity: halo ? halo.material.opacity : 0 };
  styleNode(n);
  return g;
}

/* ---- enlaces: sólido (cilindro, grosor = fuerza), punteado, o línea fina de tema ---- */
function linkStyle(l) {
  const dark = isDark();
  const neutral = dark ? '#d5d8de' : '#3d434c';
  if (l.tipo === 'tema') return { kind: 'line', color: dark ? '#8a8f97' : '#9aa0a8', opacity: dark ? .16 : .28 };
  if (l.tipo === 'choque indirecto') return { kind: 'dash', color: neutral, opacity: .45 + .15 * l.fuerza };
  if (l.tipo === 'afinidad') return { kind: 'tube', color: dark ? '#e3b341' : '#b07d12', opacity: .75, width: .16 + .2 * l.fuerza };
  return { kind: 'tube', color: neutral, opacity: .7, width: .16 + .2 * l.fuerza };
}
function linkObject(l) {
  const st = linkStyle(l);
  let obj;
  if (st.kind === 'tube') {
    const geo = new T.CylinderGeometry(st.width, st.width, 1, 8, 1, true);
    geo.rotateX(Math.PI / 2); geo.translate(0, 0, .5);
    obj = new T.Mesh(geo, new T.MeshBasicMaterial({ color: st.color, transparent: true, opacity: st.opacity, depthWrite: false }));
  } else {
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute([0, 0, 0, 0, 0, 1], 3));
    const mat = st.kind === 'dash'
      ? new T.LineDashedMaterial({ color: st.color, dashSize: 2.6, gapSize: 2.2, transparent: true, opacity: st.opacity, depthWrite: false })
      : new T.LineBasicMaterial({ color: st.color, transparent: true, opacity: st.opacity, depthWrite: false });
    obj = new T.Line(geo, mat);
    obj.userData.dash = st.kind === 'dash';
  }
  l.__o = { obj, base: st.opacity };
  styleLink(l);
  return obj;
}
function linkPositionUpdate(obj, { start, end }) {
  if (!start || !end) return true;
  if (obj.isLine) {
    const p = obj.geometry.attributes.position;
    p.setXYZ(0, start.x, start.y, start.z); p.setXYZ(1, end.x, end.y, end.z); p.needsUpdate = true;
    obj.geometry.computeBoundingSphere();
    if (obj.userData.dash) obj.computeLineDistances();
  } else {
    const dx = end.x - start.x, dy = end.y - start.y, dz = end.z - start.z;
    obj.position.set(start.x, start.y, start.z);
    obj.scale.set(1, 1, Math.max(Math.hypot(dx, dy, dz), .001));
    obj.lookAt(end.x, end.y, end.z);
  }
  return true;
}

/* ---- visibilidad (filtros) ---- */
/* VIS: qué conceptos se ven. Filtros base (tema, autores, años) + modo «autor por autor». */
let VIS = { set: new Set(), autores: [], cur: null, base: new Set() };
function baseVisible(c) {
  if (ui.hiddenAuthors.includes(c.autor)) return false;
  if (ui.desde != null && c.anio < ui.desde) return false;
  if (ui.hasta != null && c.anio > ui.hasta) return false;
  if (ui.temasFiltro.length && !c.temas.some(t => ui.temasFiltro.includes(t))) return false;
  return true;
}
function updateVisibility() {
  const base = D.conceptos.filter(baseVisible);
  const first = {};
  base.forEach(c => { first[c.autor] = Math.min(first[c.autor] ?? Infinity, c.anio); });
  const autores = Object.keys(first).sort((a, b) => first[a] - first[b] || a.localeCompare(b));
  let cur = null, allowed = null;
  if (ui.paso.on && autores.length) {
    ui.paso.idx = clamp(ui.paso.idx, 0, autores.length - 1);
    cur = autores[ui.paso.idx];
    allowed = new Set(ui.paso.acum ? autores.slice(0, ui.paso.idx + 1) : [cur]);
  }
  VIS = {
    base: new Set(base.map(c => c.id)),
    set: new Set(base.filter(c => !allowed || allowed.has(c.autor)).map(c => c.id)),
    autores, cur,
  };
}
function nodeVisible(n) {
  if (n.kind === 'tema') return !ui.temasFiltro.length || ui.temasFiltro.includes(n.ref.id);
  return VIS.set.has(n.ref.id);
}
const endId = e => typeof e === 'object' ? e.id : e;
const endNode = e => typeof e === 'object' ? e : graphData.nodes.find(n => n.id === e);
function linkVisible(l) {
  if (ui.hiddenTipos.includes(l.tipo)) return false;
  const s = endNode(l.source), t = endNode(l.target);
  return s && t && nodeVisible(s) && nodeVisible(t);
}

/* ---- resaltado: selección, tema, ventana de tiempo ---- */
function focusSet() {
  if (!sel.id && ui.an.hi && M) {
    const top = new Set(M.rank[ui.an.metric].slice(0, 10));
    const soft = new Set();
    graphData.links.forEach(l => {
      if (l.tipo === 'tema' || !linkVisible(l)) return;
      const s = endId(l.source), t = endId(l.target);
      if (top.has(s)) soft.add(t);
      if (top.has(t)) soft.add(s);
    });
    return { set: top, soft, isTop: true };
  }
  if (!sel.id) return null;
  const f = new Set([sel.id]);
  const isTema = sel.id.startsWith('t:');
  graphData.links.forEach(l => {
    if (!linkVisible(l)) return;
    const s = endId(l.source), t = endId(l.target);
    if (s === sel.id) f.add(t);
    if (t === sel.id) f.add(s);
  });
  return { set: f, isTema };
}
let FS = null;   // conjunto resaltado actual (se reaplica también a objetos recién creados)
function styleNode(n) {
  const o = n.__o; if (!o) return;
  let a = 1;
  if (FS) a = FS.set.has(n.id) ? 1 : FS.soft?.has(n.id) ? .45 : .07;
  else if (ui.paso.on && ui.paso.acum && n.kind === 'concepto' && n.ref.autor !== VIS.cur) a = .28;
  else if (ui.ventana && n.kind === 'concepto' && Math.abs(n.ref.anio - cursorYear) > ui.ventana) a = .1;
  o.mat.opacity = o.baseOpacity * a;
  o.mat.depthWrite = a > .5;
  if (o.halo) o.halo.material.opacity = o.haloOpacity * a;
  const big = n.kind === 'concepto' && (ui.an.size && M ? M.top15.has(n.id) : peso(n.ref) >= 20);
  const curAutor = ui.paso.on && n.kind === 'concepto' && n.ref.autor === VIS.cur;
  const showLabel = n.kind === 'tema' || ui.labels || hoverId === n.id || curAutor || (FS ? FS.set.has(n.id) : big);
  o.label.visible = showLabel && a > .3;
  o.label.material.opacity = a;
}
function styleLink(l) {
  const o = l.__o; if (!o) return;
  const s = endId(l.source), t = endId(l.target);
  let a = 1;
  if (FS) {
    if (FS.isTop) a = (FS.set.has(s) || FS.set.has(t)) && l.tipo !== 'tema' ? 1.3 : .04;
    else if (FS.isTema) a = (FS.set.has(s) && FS.set.has(t)) ? (l.tipo === 'tema' ? 2.5 : 1.3) : .04;
    else a = (s === sel.id || t === sel.id) ? (l.tipo === 'tema' ? 2.5 : 1.35) : .04;
  } else if (ui.ventana) {
    const sn = endNode(l.source), tn = endNode(l.target);
    const far = n => n && n.kind === 'concepto' && Math.abs(n.ref.anio - cursorYear) > ui.ventana;
    if (far(sn) || far(tn)) a = .12;
  }
  o.obj.material.opacity = Math.min(1, o.base * a);
}
function refresh() {
  FS = focusSet();
  graphData.nodes.forEach(styleNode);
  graphData.links.forEach(styleLink);
}

/* ---- fuerzas ---- */
function tubeForce(k) {   // mantiene los nodos cerca del eje del tiempo (y,z → 0)
  let nodes = [];
  const f = alpha => nodes.forEach(n => { n.vy -= n.y * k * alpha; n.vz -= n.z * k * alpha; });
  f.initialize = ns => { nodes = ns; };
  return f;
}
function bookForce(k) {   // junta en (y,z) los conceptos del mismo libro
  let nodes = [];
  const f = alpha => {
    const g = new Map();
    nodes.forEach(n => { if (n.kind !== 'concepto') return; const key = n.ref.autor + '|' + n.ref.libro; const v = g.get(key) || { y: 0, z: 0, c: 0 }; v.y += n.y; v.z += n.z; v.c++; g.set(key, v); });
    nodes.forEach(n => { if (n.kind !== 'concepto') return; const v = g.get(n.ref.autor + '|' + n.ref.libro); if (v.c < 2) return; n.vy += (v.y / v.c - n.y) * k * alpha; n.vz += (v.z / v.c - n.z) * k * alpha; });
  };
  f.initialize = ns => { nodes = ns; };
  return f;
}
const RING = 190;   // radio del anillo de temas alrededor del eje del tiempo
function temaAngle(id) { const i = D.temas.findIndex(t => t.id === id); return i / Math.max(1, D.temas.length) * Math.PI * 2; }
function applyFix() {
  const midX = xOf((yMin + yMax) / 2);
  graphData.nodes.forEach(n => {
    delete n.fx; delete n.fy; delete n.fz;
    if (ui.mode !== 'tiempo') return;
    if (n.kind === 'concepto') n.fx = xOf(n.ref.anio);
    else { const a = temaAngle(n.ref.id); n.fx = midX; n.fy = Math.cos(a) * RING * 1.25; n.fz = Math.sin(a) * RING * 1.25; }
  });
}
function temaForce(k) {   // en modo tiempo: cada concepto se orienta (y,z) hacia sus temas
  let nodes = [];
  const f = alpha => nodes.forEach(n => {
    if (n.kind !== 'concepto' || !n.ref.temas.length) return;
    let y = 0, z = 0;
    n.ref.temas.forEach(t => { const a = temaAngle(t); y += Math.cos(a); z += Math.sin(a); });
    y = y / n.ref.temas.length * RING * .75; z = z / n.ref.temas.length * RING * .75;
    n.vy += (y - n.y) * k * alpha; n.vz += (z - n.z) * k * alpha;
  });
  f.initialize = ns => { nodes = ns; };
  return f;
}
function applyMode() {
  applyFix();
  const tiempo = ui.mode === 'tiempo';
  Graph.d3Force('tube', tiempo ? tubeForce(.01) : null);
  Graph.d3Force('tema', tiempo ? temaForce(.08) : null);
  Graph.d3Force('book', tiempo ? bookForce(.06) : null);
  Graph.d3Force('charge').strength(n => n.kind === 'tema' ? (tiempo ? -60 : -420) : (tiempo ? -30 : -55));
  Graph.d3Force('link')
    .distance(l => l.tipo === 'tema' ? (tiempo ? 70 : 55) : 42)
    .strength(l => l.tipo === 'tema' ? (tiempo ? 0 : .12) : (tiempo ? .03 + .03 * l.fuerza : .08 + .07 * l.fuerza));
  axis.visible = tiempo;
  $$('#modeSeg button').forEach(b => b.classList.toggle('on', b.dataset.mode === ui.mode));
  Graph.d3ReheatSimulation();
}

/* ---- eje del tiempo en 3D ---- */
const axis = new T.Group();
let ring = null;
function buildAxis() {
  axis.clear();
  const dark = isDark();
  const lineCol = dark ? 0x6c727b : 0x9aa0a8;
  const geo = new T.BufferGeometry().setFromPoints([new T.Vector3(xOf(yMin - 10), 0, 0), new T.Vector3(xOf(yMax + 10), 0, 0)]);
  axis.add(new T.Line(geo, new T.LineBasicMaterial({ color: lineCol, transparent: true, opacity: .55 })));
  for (let y = Math.ceil(yMin / 10) * 10; y <= yMax; y += 10) {
    const major = y % 50 === 0;
    const tg = new T.BufferGeometry().setFromPoints([new T.Vector3(xOf(y), -(major ? 6 : 3), 0), new T.Vector3(xOf(y), major ? 6 : 3, 0)]);
    axis.add(new T.Line(tg, new T.LineBasicMaterial({ color: lineCol, transparent: true, opacity: .7 })));
    const lb = makeLabel(String(y), major, major ? 6 : 4.2);
    lb.material.opacity = major ? .85 : .55;
    lb.position.set(xOf(y), -(major ? 12 : 9), 0);
    axis.add(lb);
  }
  const accent = dark ? 0x7fc1db : 0x2c6e8a;
  ring = new T.Group();
  const rg = new T.Mesh(new T.RingGeometry(150, 151.5, 128), new T.MeshBasicMaterial({ color: accent, transparent: true, opacity: .35, side: T.DoubleSide, depthWrite: false }));
  const disc = new T.Mesh(new T.CircleGeometry(150, 96), new T.MeshBasicMaterial({ color: accent, transparent: true, opacity: dark ? .035 : .045, side: T.DoubleSide, depthWrite: false }));
  ring.add(rg, disc);
  ring.rotation.y = Math.PI / 2;
  ring.position.x = xOf(cursorYear);
  axis.add(ring);
}

/* ---- cámara ---- */
function lookTarget() { const c = Graph.controls(); return c && c.target ? c.target.clone() : new T.Vector3(); }
function moveToYear(y, ms = 0) {
  cursorYear = clamp(Math.round(y), yMin, yMax);
  $('#year').value = cursorYear;
  $('#yearLbl').textContent = cursorYear;
  if (ring) ring.position.x = xOf(cursorYear);
  if (ui.mode === 'tiempo') {
    const cam = Graph.camera(), tgt = lookTarget();
    const off = cam.position.clone().sub(tgt);
    const nt = new T.Vector3(xOf(cursorYear), tgt.y, tgt.z);
    const np = nt.clone().add(off);
    Graph.cameraPosition({ x: np.x, y: np.y, z: np.z }, { x: nt.x, y: nt.y, z: nt.z }, ms);
  }
  if (ui.ventana) refresh();
}
function flyToNodes(filter, minDist = 260) {   // centra la cámara en un grupo de nodos sin acercarse demasiado
  const ns = graphData.nodes.filter(n => n.x != null && filter(n));
  if (!ns.length) return;
  const c = new T.Vector3();
  ns.forEach(n => c.add(new T.Vector3(n.x, n.y, n.z)));
  c.divideScalar(ns.length);
  const ext = Math.max(...ns.map(n => c.distanceTo(new T.Vector3(n.x, n.y, n.z))));
  const dir = Graph.camera().position.clone().sub(lookTarget());
  if (dir.length() < 1) dir.set(-.5, .3, 1);
  dir.setLength(Math.max(minDist, ext * 2.4));
  const p = c.clone().add(dir);
  Graph.cameraPosition({ x: p.x, y: p.y, z: p.z }, { x: c.x, y: c.y, z: c.z }, 800);
}
function flyToNode(n) {
  if (n.x == null) return;
  const cam = Graph.camera();
  const v = new T.Vector3(cam.position.x - n.x, cam.position.y - n.y, cam.position.z - n.z);
  if (v.length() < 1) v.set(0, 0, 1);
  v.setLength(n.kind === 'tema' ? 340 : 240);
  Graph.cameraPosition({ x: n.x + v.x, y: n.y + v.y, z: n.z + v.z }, { x: n.x, y: n.y, z: n.z }, 900);
  if (n.kind === 'concepto') {
    cursorYear = n.ref.anio; $('#year').value = cursorYear; $('#yearLbl').textContent = cursorYear;
    if (ring) ring.position.x = xOf(cursorYear);
  }
}

/* ---- configuración del grafo ---- */
Graph
  .backgroundColor(getComputedStyle(document.documentElement).getPropertyValue('--graph-bg').trim() || '#0e1013')
  .showNavInfo(false)
  .nodeThreeObject(nodeObject)
  .nodeVisibility(nodeVisible)
  .linkVisibility(linkVisible)
  .linkThreeObject(linkObject)
  .linkThreeObjectExtend(false)
  .linkPositionUpdate(linkPositionUpdate)
  .nodeLabel(n => n.kind === 'tema'
    ? `<b>${esc(n.ref.nombre)}</b><br><small>Tema</small>`
    : `<b>${esc(n.ref.nombre)}</b><br><small>${esc(etapaNombre(n.ref))} · ${esc(n.ref.libro)}, ${n.ref.anio}</small>`)
  .enableNodeDrag(true)
  .warmupTicks(60)
  .cooldownTime(9000)
  .onNodeHover(n => { hoverId = n ? n.id : null; el.style.cursor = n ? 'pointer' : 'grab'; refresh(); })
  .onNodeClick(n => select(n.id, true))
  .onBackgroundClick(() => select(null))
  .onNodeDragEnd(n => { if (ui.mode === 'tiempo' && n.kind === 'concepto') n.fx = xOf(n.ref.anio); });

Graph.scene().add(axis);
Graph.lights().forEach(l => { if (l.isAmbientLight) l.intensity = 1.4; });

/* Zona libre del lienzo: lo que no tapan el panel izquierdo ni la línea de tiempo. */
function freeArea() {
  const w = el.clientWidth, h = el.clientHeight;
  const left = ui.filtersOpen && w > 820 ? 312 : 0;
  return { w, h, left, top: 16, right: w, bottom: h - 96 };
}
function fitSize() {
  if (!el.clientWidth || !el.clientHeight) return;   // vista oculta
  Graph.width(el.clientWidth).height(el.clientHeight);
}
/* Encuadra todo lo visible dentro de la zona libre, sea cual sea el tamaño de la ventana. */
function fitView(ms = 800) {
  const ns = graphData.nodes.filter(n => n.x != null && nodeVisible(n));
  const A = freeArea();
  if (!ns.length || !A.w || !A.h) return;
  const pts = ns.map(n => new T.Vector3(n.x, n.y, n.z));
  const cam = Graph.camera().clone();
  const dir = cam.position.clone().sub(lookTarget()).normalize();
  if (!dir.lengthSq()) dir.set(-.5, .3, .8).normalize();
  cam.aspect = A.w / A.h; cam.updateProjectionMatrix();
  const tgt = new T.Box3().setFromPoints(pts).getCenter(new T.Vector3());
  const M2 = 34;   // margen en px para esferas y etiquetas
  const fw = A.right - A.left - 2 * M2, fh = A.bottom - A.top - 2 * M2;
  let dist = 1500;
  for (let i = 0; i < 12; i++) {
    cam.position.copy(tgt).addScaledVector(dir, dist); cam.lookAt(tgt); cam.updateMatrixWorld();
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    pts.forEach(p => {
      const q = p.clone().project(cam), x = (q.x + 1) / 2 * A.w, y = (1 - q.y) / 2 * A.h;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    });
    const pxToWorld = 2 * dist * Math.tan(cam.fov * Math.PI / 360) / A.h;
    const right = new T.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), up = new T.Vector3().setFromMatrixColumn(cam.matrixWorld, 1);
    tgt.addScaledVector(right, ((x0 + x1) / 2 - (A.left + A.right) / 2) * pxToWorld);
    tgt.addScaledVector(up, ((A.top + A.bottom) / 2 - (y0 + y1) / 2) * pxToWorld);
    dist = clamp(dist * clamp(Math.max((x1 - x0) / fw, (y1 - y0) / fh), .6, 1.6), 260, 6000);
  }
  const p = tgt.clone().addScaledVector(dir, dist);
  Graph.cameraPosition({ x: p.x, y: p.y, z: p.z }, { x: tgt.x, y: tgt.y, z: tgt.z }, ms);
}
addEventListener('resize', fitSize);

function rebuildGraph() {
  const data = buildData();
  computeMetrics();
  Graph.graphData(data);
  buildAxis();
  applyMode();
  renderFilters();
  renderAnalysis();
  renderTimeline();
  refresh();
  if (sel.id && !graphData.nodes.some(n => n.id === sel.id)) select(null);
  else if (sel.id) renderDetail();
}
function restyle() {   // tras cambiar tema claro/oscuro o tamaños
  Graph.nodeThreeObject(nodeObject).linkThreeObject(linkObject);
  setTimeout(refresh, 0);
}

/* ================= selección y panel de detalle ================= */
function select(id, fly) {
  sel.id = id;
  refresh();
  renderDetail();
  if (id && fly) { const n = graphData.nodes.find(x => x.id === id); if (n) flyToNode(n); }
}

const typeIcon = tipo => {
  const s = { 'choque directo': 'stroke-width="2.6"', 'choque indirecto': 'stroke-width="2" stroke-dasharray="3 3"', 'afinidad': 'stroke-width="2.6" stroke="var(--gold)"', 'tema': 'stroke-width="1" opacity=".6"' }[tipo];
  return `<svg width="22" height="8" viewBox="0 0 22 8"><line x1="1" y1="4" x2="21" y2="4" stroke="currentColor" ${s}/></svg>`;
};
const strengthDots = f => '●'.repeat(f) + '○'.repeat(3 - f);

function scaleHtml(key, val) {
  return `<span class="scale" data-key="${key}">${[1, 2, 3, 4, 5].map(i => `<button data-v="${i}" class="${i === val ? 'on' : ''}">${i}</button>`).join('')}</span>`;
}

function renderDetail() {
  const box = $('#detail');
  const n = sel.id && graphData.nodes.find(x => x.id === sel.id);
  if (!n) { box.hidden = true; return; }
  box.hidden = false;
  const closeBtn = `<button class="icon close" id="dClose" aria-label="Cerrar"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`;

  if (n.kind === 'tema') {
    const t = n.ref;
    const cs = D.conceptos.filter(c => c.temas.includes(t.id) && nodeVisible({ kind: 'concepto', ref: c })).sort((a, b) => a.anio - b.anio);
    const byAutor = new Map();
    cs.forEach(c => { if (!byAutor.has(c.autor)) byAutor.set(c.autor, []); byAutor.get(c.autor).push(c); });
    box.innerHTML = `${closeBtn}
      <div class="eyebrow">Tema · ${cs.length} conceptos</div>
      <h2>${esc(t.nombre)}</h2>
      ${t.descripcion ? `<p class="def">${esc(t.descripcion)}</p>` : ''}
      <h4>Conceptos por autor</h4>
      ${[...byAutor].map(([a, list]) => `
        <div class="group-author"><span class="dot" style="--c:${toneOf(a, 0)}"></span>${esc(autorById(a)?.nombre || a)}</div>
        <ul class="rels">${list.map(c => `<li data-go="${esc(c.id)}"><div class="t"><span class="dot" style="--c:${toneOf(c.autor, c.etapa)}"></span>${esc(c.nombre)}<small>${c.anio}</small></div></li>`).join('')}</ul>`).join('')}`;
  } else {
    const c = n.ref;
    const rels = graphData.links.filter(l => l.tipo !== 'tema' && (endId(l.source) === n.id || endId(l.target) === n.id));
    const temas = c.temas.map(temaById).filter(Boolean);
    box.innerHTML = `${closeBtn}
      <div class="eyebrow"><span class="dot" style="--c:${toneOf(c.autor, c.etapa)}"></span>${esc(etapaNombre(c))} · ${c.anio}</div>
      <h2>${esc(c.nombre)}</h2>
      <div class="book">${esc(c.libro)}</div>
      <div class="chips">${temas.map(t => `<button class="chip" data-tema="${esc(t.id)}">${esc(t.nombre)}</button>`).join('')}</div>
      ${c.definicion ? `<p class="def">${esc(c.definicion)}</p>` : ''}
      <div class="prio">
        <div class="lab">Importancia ${scaleHtml('importancia', c.importancia)}</div>
        <div class="lab">Dominio ${scaleHtml('dominio', c.dominio)}</div>
        <div class="lab"><span>Tamaño ${c.importancia} × ${6 - c.dominio} = <b style="color:var(--ink)">${peso(c)}</b></span></div>
        <div class="sizebar"><i style="width:${peso(c) / 25 * 100}%"></i></div>
      </div>
      ${metricsHtml(n.id)}
      <h4>Relaciones (${rels.length})</h4>
      ${rels.length ? `<ul class="rels">${rels.map(l => {
        const other = endNode(endId(l.source) === n.id ? l.target : l.source);
        const oc = other.kind === 'tema' ? temaColor() : toneOf(other.ref.autor, other.ref.etapa);
        const oname = other.kind === 'tema' ? other.ref.nombre : other.ref.nombre;
        const who = other.kind === 'tema' ? 'Tema' : etapaNombre(other.ref);
        return `<li data-go="${esc(other.id)}">
          <div class="t">${typeIcon(l.tipo)}<span class="dot" style="--c:${oc}"></span>${esc(oname)}<small>${strengthDots(l.fuerza)}</small></div>
          <p><b>${esc(TIPO_LABEL[l.tipo])}</b> con ${esc(who)}${l.ref?.explicacion ? ' — ' + esc(l.ref.explicacion) : ''}</p></li>`;
      }).join('')}</ul>` : '<p class="muted">Sin relaciones todavía. Agrégalas en Tablas → Enlaces.</p>'}
      <p><button class="link" id="dEdit">Editar en la tabla →</button></p>`;
    box.querySelectorAll('.scale button').forEach(b => b.onclick = () => {
      c[b.parentElement.dataset.key] = +b.dataset.v;
      saveData(); restyle(); renderDetail(); renderTimeline(); tablesDirty = true;
    });
    $('#dEdit').onclick = () => { ui.tabla = 'conceptos'; showView('tablas'); flashRow(c); };
  }
  $('#dClose').onclick = () => select(null);
  box.querySelectorAll('[data-go]').forEach(li => li.onclick = () => select(li.dataset.go, true));
  box.querySelectorAll('[data-tema]').forEach(b => b.onclick = () => select('t:' + b.dataset.tema, true));
}

/* ================= filtros ================= */
function renderFilters() {
  $('#filters').classList.toggle('filters-collapsed', !ui.filtersOpen);
  ui.temasFiltro = ui.temasFiltro.filter(id => temaById(id));
  $('#fTemas').innerHTML = D.temas.map(t => `<button class="chip${ui.temasFiltro.includes(t.id) ? ' on' : ''}" data-id="${esc(t.id)}" title="Mostrar solo las ideas de este tema">${esc(t.nombre)}</button>`).join('');
  $$('#fTemas .chip').forEach(b => b.onclick = () => {
    const id = b.dataset.id, i = ui.temasFiltro.indexOf(id);
    if (i >= 0) ui.temasFiltro.splice(i, 1); else ui.temasFiltro.push(id);
    b.classList.toggle('on', i < 0);
    ui.paso.idx = 0;
    if (sel.id?.startsWith('t:')) sel.id = null;
    filtersChanged();
    setTimeout(() => flyToNodes(n => n.kind === 'concepto' && nodeVisible(n), 400), 350);
  });
  renderStudy();
  showPanel(ui.panel);

  const counts = {}; D.conceptos.forEach(c => { counts[c.autor] = (counts[c.autor] || 0) + 1; });
  $('#fAutores').innerHTML = D.autores.map(a => {
    const et = etapasDe(a.id);
    const tones = et.length > 1 ? `<span class="tones">${et.map(e => `<i style="--c:${toneOf(a.id, e.n)}" title="${esc(e.nombre)}: ${esc(e.obras)}"></i>`).join('')}</span>` : '<span class="tones"></span>';
    return `<li><button data-a="${esc(a.id)}" class="${ui.hiddenAuthors.includes(a.id) ? 'off' : ''}" title="Mostrar / ocultar">
      <span class="dot" style="--c:${a.color}"></span>${esc(a.nombre)}${tones}<span class="n">${counts[a.id] || 0}</span></button></li>`;
  }).join('');
  $$('#fAutores button').forEach(b => b.onclick = () => {
    const id = b.dataset.a, i = ui.hiddenAuthors.indexOf(id);
    if (i >= 0) ui.hiddenAuthors.splice(i, 1); else ui.hiddenAuthors.push(id);
    b.classList.toggle('off'); filtersChanged();
  });

  $('#fTipos').innerHTML = TIPOS.map(t => `<label><input type="checkbox" data-t="${t}" ${ui.hiddenTipos.includes(t) ? '' : 'checked'}>${TIPO_LABEL[t]}${typeIcon(t)}</label>`).join('');
  $$('#fTipos input').forEach(i => i.onchange = () => {
    ui.hiddenTipos = $$('#fTipos input').filter(x => !x.checked).map(x => x.dataset.t); filtersChanged();
  });

  $('#fDesde').placeholder = yMin; $('#fHasta').placeholder = yMax;
  $('#fDesde').value = ui.desde ?? ''; $('#fHasta').value = ui.hasta ?? '';
  $('#fLabels').checked = ui.labels;
}
function filtersChanged() {
  saveUI();
  updateVisibility();
  computeMetrics();
  Graph.nodeVisibility(nodeVisible).linkVisibility(linkVisible);
  if (ui.an.size) restyle();
  renderStudy();
  renderAnalysis();
  renderTimeline();
  refresh();
  if (sel.id) {
    const n = graphData.nodes.find(x => x.id === sel.id);
    if (n && !nodeVisible(n)) select(null); else renderDetail();
  }
}
$('#tAll').onclick = () => { ui.temasFiltro = []; ui.paso.idx = 0; renderFilters(); filtersChanged(); setTimeout(() => fitView(800), 350); };
$('#aAll').onclick = () => { ui.hiddenAuthors = []; renderFilters(); filtersChanged(); };
$('#aNone').onclick = () => { ui.hiddenAuthors = D.autores.map(a => a.id); renderFilters(); filtersChanged(); };
$('#fDesde').onchange = e => { ui.desde = e.target.value === '' ? null : +e.target.value; filtersChanged(); };
$('#fHasta').onchange = e => { ui.hasta = e.target.value === '' ? null : +e.target.value; filtersChanged(); };
$('#fLabels').onchange = e => { ui.labels = e.target.checked; saveUI(); refresh(); };
$('#filtersToggle').onclick = () => { ui.filtersOpen = !ui.filtersOpen; saveUI(); $('#filters').classList.toggle('filters-collapsed', !ui.filtersOpen); };

/* ================= estudiar autor por autor ================= */
const studyKey = a => (ui.temasFiltro.slice().sort().join(',') || 'todos') + '|' + a;
function renderStudy() {
  const box = $('#study');
  const temaTxt = ui.temasFiltro.length ? ui.temasFiltro.map(t => temaById(t)?.nombre).join(' + ') : 'todos los temas';
  const A = VIS.autores;
  const done = A.filter(a => ui.estudiados[studyKey(a)]).length;
  if (!ui.paso.on) {
    box.innerHTML = `<div class="top"><span><strong>Estudiar autor por autor</strong><br><span class="muted">${esc(temaTxt)} · ${A.length} autores · ${VIS.base.size} ideas</span></span>
      <button class="btn sm primary" id="sStart">Empezar</button></div>
      ${done ? `<div class="progress" title="${done} de ${A.length} estudiados"><i style="width:${done / A.length * 100}%"></i></div>` : ''}`;
    $('#sStart').onclick = () => { ui.paso.on = true; const next = A.findIndex(a => !ui.estudiados[studyKey(a)]); ui.paso.idx = next < 0 ? 0 : next; select(null); filtersChanged(); focusAuthor(); };
    return;
  }
  const cur = VIS.cur, au = autorById(cur);
  const n = D.conceptos.filter(c => c.autor === cur && VIS.base.has(c.id)).length;
  const isDone = !!ui.estudiados[studyKey(cur)];
  box.innerHTML = `<div class="top"><strong>${esc(temaTxt)}</strong><button class="link" id="sStop">Salir</button></div>
    <div class="step">
      <button class="nav" id="sPrev" aria-label="Autor anterior" ${ui.paso.idx ? '' : 'disabled'}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M15 5l-7 7 7 7"/></svg></button>
      <div class="cur"><b><span class="dot" style="--c:${au?.color || '#888'}"></span>${esc(au?.nombre || cur)}</b><small>${ui.paso.idx + 1} de ${A.length} · ${n} ${n === 1 ? 'idea' : 'ideas'}</small></div>
      <button class="nav" id="sNext" aria-label="Siguiente autor" ${ui.paso.idx < A.length - 1 ? '' : 'disabled'}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M9 5l7 7-7 7"/></svg></button>
    </div>
    <div class="authdots">${A.map((a, i) => `<button data-i="${i}" style="--c:${autorById(a)?.color}" class="${i === ui.paso.idx ? 'cur' : ''} ${ui.estudiados[studyKey(a)] ? 'done' : ''}" title="${esc(autorById(a)?.nombre || a)}${ui.estudiados[studyKey(a)] ? ' ✓' : ''}"></button>`).join('')}</div>
    <div class="row2">
      <label class="check"><input type="checkbox" id="sAcum" ${ui.paso.acum ? 'checked' : ''}> Ver anteriores</label>
      <button class="btn sm ${isDone ? 'done' : ''}" id="sDone">${isDone ? '✓ Estudiado' : 'Marcar estudiado'}</button>
    </div>
    <div class="progress" title="${done} de ${A.length} estudiados"><i style="width:${A.length ? done / A.length * 100 : 0}%"></i></div>`;
  $('#sStop').onclick = () => { ui.paso.on = false; filtersChanged(); setTimeout(() => flyToNodes(x => x.kind === 'concepto' && nodeVisible(x), 400), 350); };
  $('#sPrev').onclick = () => stepAuthor(-1);
  $('#sNext').onclick = () => stepAuthor(1);
  $('#sAcum').onchange = e => { ui.paso.acum = e.target.checked; filtersChanged(); };
  $('#sDone').onclick = () => {
    const k = studyKey(cur);
    if (ui.estudiados[k]) delete ui.estudiados[k]; else ui.estudiados[k] = true;
    saveUI();
    if (ui.estudiados[k] && ui.paso.idx < A.length - 1) stepAuthor(1); else renderStudy();
  };
  box.querySelectorAll('.authdots button').forEach(b => b.onclick = () => { ui.paso.idx = +b.dataset.i; select(null); filtersChanged(); focusAuthor(); });
}
function stepAuthor(d) {
  const i = clamp(ui.paso.idx + d, 0, VIS.autores.length - 1);
  if (i === ui.paso.idx) return;
  ui.paso.idx = i; select(null); filtersChanged(); focusAuthor();
}
function focusAuthor() {
  const cur = VIS.cur; if (!cur) return;
  const ys = D.conceptos.filter(c => c.autor === cur && VIS.set.has(c.id)).map(c => c.anio);
  if (ys.length) { cursorYear = Math.min(...ys); $('#year').value = cursorYear; $('#yearLbl').textContent = cursorYear; if (ring) ring.position.x = xOf(cursorYear); }
  setTimeout(() => flyToNodes(n => n.kind === 'concepto' && n.ref.autor === cur && nodeVisible(n)), 250);
}

/* ================= análisis de red ================= */
/* Se calcula sobre lo visible: conceptos filtrados y sus enlaces (sin los enlaces a temas).
   - Grado: número de relaciones del concepto.
   - Intermediación (betweenness, algoritmo de Brandes): en cuántos caminos más cortos entre otros dos
     conceptos queda en medio. Alta = puente entre ideas o autores.
   - Excentricidad: la mayor distancia del concepto a cualquier otro de la red principal. Baja = está en el centro. */
let M = null;
const METRIC = {
  btw: { name: 'Intermediación', explain: 'Cuántas veces el concepto queda <b>en medio</b> del camino más corto entre otros dos. Alta = puente donde chocan o se conectan ideas de distintos autores.' },
  deg: { name: 'Grado', explain: 'Número de <b>relaciones directas</b> del concepto. Alto = punto donde se concentran choques y afinidades.' },
  ecc: { name: 'Excentricidad', explain: 'La <b>distancia máxima</b> del concepto a cualquier otro de la red principal. Baja = está en el centro: desde ahí llegas a todo en pocos pasos.' },
};
function computeMetrics() {
  const ids = graphData.nodes.filter(n => n.kind === 'concepto' && nodeVisible(n)).map(n => n.id);
  const N = ids.length, idx = new Map(ids.map((id, i) => [id, i]));
  const adjS = ids.map(() => new Set());
  graphData.links.forEach(l => {
    if (l.tipo === 'tema' || ui.hiddenTipos.includes(l.tipo)) return;
    if (ui.an.red === 'choques' && !l.tipo.startsWith('choque')) return;
    const a = idx.get(endId(l.source)), b = idx.get(endId(l.target));
    if (a == null || b == null || a === b) return;
    adjS[a].add(b); adjS[b].add(a);
  });
  const adj = adjS.map(x => [...x]);
  const deg = adj.map(x => x.length);
  const bc = new Float64Array(N), ecc = new Int32Array(N), comp = new Int32Array(N).fill(-1);
  const sigma = new Float64Array(N), dist = new Int32Array(N), delta = new Float64Array(N);
  let nc = 0;
  for (let s = 0; s < N; s++) {
    sigma.fill(0); dist.fill(-1); delta.fill(0);
    const P = Array.from({ length: N }, () => []), stack = [], q = [s];
    sigma[s] = 1; dist[s] = 0;
    for (let h = 0; h < q.length; h++) {
      const v = q[h]; stack.push(v);
      for (const w of adj[v]) {
        if (dist[w] < 0) { dist[w] = dist[v] + 1; q.push(w); }
        if (dist[w] === dist[v] + 1) { sigma[w] += sigma[v]; P[w].push(v); }
      }
    }
    ecc[s] = dist[q[q.length - 1]];
    if (comp[s] < 0) { q.forEach(v => { comp[v] = nc; }); nc++; }
    while (stack.length) {
      const w = stack.pop();
      for (const v of P[w]) delta[v] += sigma[v] / sigma[w] * (1 + delta[w]);
      if (w !== s) bc[w] += delta[w];
    }
  }
  const norm = N > 2 ? (N - 1) * (N - 2) : 1;          // no dirigido: suma doble / 2 y normalizado
  const size = new Array(nc).fill(0); for (let i = 0; i < N; i++) size[comp[i]]++;
  const big = size.indexOf(Math.max(0, ...size));
  const byId = {};
  ids.forEach((id, i) => {
    const inMain = comp[i] === big && size[big] > 1;
    byId[id] = { deg: deg[i], btw: bc[i] / norm, ecc: inMain ? ecc[i] : null };
  });
  const vals = Object.values(byId);
  const eccs = vals.map(v => v.ecc).filter(v => v != null);
  const mx = { deg: Math.max(1, ...vals.map(v => v.deg)), btw: Math.max(1e-9, ...vals.map(v => v.btw)), eccMin: Math.min(...eccs), eccMax: Math.max(...eccs) };
  const byDeg = (a, b) => byId[b].deg - byId[a].deg;
  const rank = {
    btw: ids.filter(id => byId[id].btw > 0).sort((a, b) => byId[b].btw - byId[a].btw || byDeg(a, b)),
    deg: ids.filter(id => byId[id].deg > 0).sort((a, b) => byDeg(a, b) || byId[b].btw - byId[a].btw),
    ecc: ids.filter(id => byId[id].ecc != null).sort((a, b) => byId[a].ecc - byId[b].ecc || byDeg(a, b)),
  };
  const pos = {}; Object.keys(rank).forEach(k => { pos[k] = {}; rank[k].forEach((id, i) => { pos[k][id] = i + 1; }); });
  M = { byId, mx, rank, pos, n: N, main: size[big] || 0, isolated: deg.filter(d => !d).length, top15: new Set(rank[ui.an.metric].slice(0, 15)) };
}
function metricNorm(id) {
  const v = M.byId[id]; if (!v) return 0;
  if (ui.an.metric === 'deg') return v.deg / M.mx.deg;
  if (ui.an.metric === 'btw') return v.btw / M.mx.btw;
  if (v.ecc == null) return 0;
  return (M.mx.eccMax - v.ecc + 1) / (M.mx.eccMax - M.mx.eccMin + 1);
}
const fmtMetric = (k, v) => v == null ? '—' : k === 'btw' ? (v * 100).toFixed(1) + '%' : String(v);
function metricsHtml(id) {
  const v = M?.byId[id]; if (!v) return '';
  const cell = (k, label) => `<div title="${METRIC[k].name}${M.pos[k][id] ? ' · lugar ' + M.pos[k][id] : ''}"><b>${fmtMetric(k, v[k])}</b><small>${label}${M.pos[k][id] ? ' · #' + M.pos[k][id] : ''}</small></div>`;
  return `<div class="metrics">${cell('btw', 'Intermed.')}${cell('deg', 'Grado')}${cell('ecc', 'Excentr.')}</div>`;
}
function renderAnalysis() {
  if (!M) return;
  const k = ui.an.metric;
  $$('#aMetric button').forEach(b => b.classList.toggle('on', b.dataset.m === k));
  $('#aExplain').innerHTML = METRIC[k].explain;
  $('#aRed').value = ui.an.red;
  $('#aSize').checked = ui.an.size;
  $('#aHi').checked = ui.an.hi;
  const list = M.rank[k].slice(0, 15);
  $('#aTopTitle').textContent = k === 'ecc' ? 'Menor excentricidad' : k === 'deg' ? 'Mayor grado' : 'Mayor intermediación';
  $('#aList').innerHTML = list.length ? list.map(id => {
    const c = conceptoById(id), v = M.byId[id][k];
    return `<li data-go="${esc(id)}" title="${esc(etapaNombre(c))} · ${c.anio}"><span class="dot" style="--c:${toneOf(c.autor, c.etapa)}"></span><span class="nm">${esc(c.nombre)}</span><span class="bar"><i style="width:${metricNorm(id) * 100}%"></i></span><small>${fmtMetric(k, v)}</small></li>`;
  }).join('') : '<li class="muted">No hay relaciones visibles.</li>';
  $$('#aList li[data-go]').forEach(li => li.onclick = () => select(li.dataset.go, true));
  $('#aNote').textContent = `Calculado sobre lo visible: ${M.n} ideas, ${M.main} en la red principal, ${M.isolated} sin relaciones${ui.an.red === 'choques' ? ' (solo choques)' : ''}. Los enlaces a temas no cuentan.`;
}
function analysisChanged(resize) {
  saveUI(); computeMetrics(); renderAnalysis();
  if (resize || ui.an.size) restyle(); else refresh();
  if (sel.id) renderDetail();
}
function showPanel(p) {
  ui.panel = p;
  $$('#pTabs button').forEach(b => b.classList.toggle('on', b.dataset.p === p));
  $('#pFiltros').hidden = p !== 'filtros';
  $('#pAnalisis').hidden = p !== 'analisis';
}
$$('#pTabs button').forEach(b => b.onclick = () => { showPanel(b.dataset.p); saveUI(); if (!ui.filtersOpen) $('#filtersToggle').click(); });
$$('#aMetric button').forEach(b => b.onclick = () => { ui.an.metric = b.dataset.m; analysisChanged(false); });
$('#aRed').onchange = e => { ui.an.red = e.target.value; analysisChanged(false); };
$('#aSize').onchange = e => { ui.an.size = e.target.checked; analysisChanged(true); };
$('#aHi').onchange = e => { ui.an.hi = e.target.checked; if (ui.an.hi) select(null); analysisChanged(false); };

/* ================= línea de tiempo ================= */
function renderTimeline() {
  const r = $('#year');
  r.min = yMin; r.max = yMax; r.value = cursorYear = clamp(cursorYear, yMin, yMax);
  $('#yearLbl').textContent = cursorYear;
  const pct = y => (y - yMin) / (yMax - yMin) * 100;
  const step = (yMax - yMin) > 120 ? 50 : 25;
  let ticks = '';
  for (let y = Math.ceil(yMin / step) * step; y <= yMax; y += step) ticks += `<span style="left:${pct(y)}%">${y}</span>`;
  $('#ticks').innerHTML = ticks;
  const stack = {};
  $('#tdots').innerHTML = D.conceptos.filter(c => nodeVisible({ kind: 'concepto', ref: c })).sort((a, b) => a.anio - b.anio).map(c => {
    const k = Math.round(c.anio / 3); const i = Math.min(stack[k] = (stack[k] || 0) + 1, 6);
    return `<i style="left:${pct(c.anio)}%;bottom:${(i - 1) * 3}px;--c:${toneOf(c.autor, c.etapa)}"></i>`;
  }).join('');
  $('#ventana').value = ui.ventana;
}
$('#year').oninput = e => moveToYear(+e.target.value, 0);
$('#ventana').onchange = e => { ui.ventana = +e.target.value; saveUI(); refresh(); };
let playing = null;
$('#play').onclick = () => {
  if (playing) { cancelAnimationFrame(playing); playing = null; setPlayIcon(false); return; }
  if (ui.mode !== 'tiempo') { ui.mode = 'tiempo'; saveUI(); applyMode(); }
  let y = cursorYear >= yMax ? yMin : cursorYear;
  setPlayIcon(true);
  const tick = () => {
    y += .18;
    if (y > yMax) { playing = null; setPlayIcon(false); return; }
    moveToYear(y, 0);
    playing = requestAnimationFrame(tick);
  };
  playing = requestAnimationFrame(tick);
};
function setPlayIcon(on) {
  $('#play').innerHTML = on
    ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>'
    : '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4l14 8-14 8z"/></svg>';
}

/* ================= búsqueda ================= */
let suggIdx = 0, suggItems = [];
function searchItems(q) {
  q = norm(q).trim(); if (!q) return [];
  const out = [];
  D.temas.forEach(t => { if (norm(t.nombre).includes(q)) out.push({ id: 't:' + t.id, name: t.nombre, color: temaColor(), meta: 'Tema', score: norm(t.nombre).startsWith(q) ? 0 : 1 }); });
  D.conceptos.forEach(c => {
    const nm = norm(c.nombre), au = norm(etapaNombre(c)), bk = norm(c.libro);
    if (nm.includes(q) || au.includes(q) || bk.includes(q))
      out.push({ id: c.id, name: c.nombre, color: toneOf(c.autor, c.etapa), meta: `${etapaNombre(c)} · ${c.anio}`, score: nm.startsWith(q) ? 0 : nm.includes(q) ? 1 : 2 });
  });
  return out.sort((a, b) => a.score - b.score || a.name.localeCompare(b.name)).slice(0, 10);
}
function renderSugg() {
  const ul = $('#sugg');
  if (!suggItems.length) { ul.hidden = true; return; }
  ul.hidden = false;
  ul.innerHTML = suggItems.map((s, i) => `<li data-i="${i}" class="${i === suggIdx ? 'on' : ''}"><span class="dot" style="--c:${s.color}"></span>${esc(s.name)}<small>${esc(s.meta)}</small></li>`).join('');
  ul.querySelectorAll('li').forEach(li => li.onmousedown = e => { e.preventDefault(); pick(suggItems[+li.dataset.i]); });
}
function pick(s) {
  if (!s) return;
  $('#q').value = ''; suggItems = []; renderSugg(); $('#q').blur();
  showView('grafo');
  const c = conceptoById(s.id);
  if (c && !nodeVisible({ kind: 'concepto', ref: c })) {   // si estaba filtrado, lo volvemos visible
    ui.hiddenAuthors = ui.hiddenAuthors.filter(a => a !== c.autor);
    if (ui.temasFiltro.length && !c.temas.some(t => ui.temasFiltro.includes(t))) ui.temasFiltro = [];
    ui.paso.on = false;
    if (ui.desde != null && c.anio < ui.desde) ui.desde = null;
    if (ui.hasta != null && c.anio > ui.hasta) ui.hasta = null;
    renderFilters(); filtersChanged();
  }
  select(s.id, true);
}
$('#q').oninput = e => { suggItems = searchItems(e.target.value); suggIdx = 0; renderSugg(); };
$('#q').onkeydown = e => {
  if (e.key === 'ArrowDown') { suggIdx = Math.min(suggIdx + 1, suggItems.length - 1); renderSugg(); e.preventDefault(); }
  else if (e.key === 'ArrowUp') { suggIdx = Math.max(suggIdx - 1, 0); renderSugg(); e.preventDefault(); }
  else if (e.key === 'Enter') pick(suggItems[suggIdx]);
  else if (e.key === 'Escape') { $('#q').value = ''; suggItems = []; renderSugg(); $('#q').blur(); }
};
$('#q').onblur = () => setTimeout(() => { $('#sugg').hidden = true; }, 120);

/* ================= navegación general ================= */
let currentView = 'grafo';
let graphDirty = false, tablesDirty = true;
function showView(v) {
  currentView = v;
  $$('nav.tabs button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.view === v)));
  $('#view-grafo').hidden = v !== 'grafo';
  $('#view-tablas').hidden = v !== 'tablas';
  $('#modeSeg').style.visibility = v === 'grafo' ? '' : 'hidden';
  if (v === 'grafo') {
    Graph.resumeAnimation();
    fitSize();
    if (graphDirty) { graphDirty = false; rebuildGraph(); }
  } else {
    Graph.pauseAnimation();
    renderTable();
  }
  if (location.hash !== '#' + v) history.replaceState(null, '', '#' + v);
}
$$('nav.tabs button').forEach(b => b.onclick = () => showView(b.dataset.view));
$$('#modeSeg button').forEach(b => b.onclick = () => {
  ui.mode = b.dataset.mode; saveUI(); applyMode();
  setTimeout(() => fitView(800), 1200);
});
$('#themeBtn').onclick = () => {
  ui.theme = isDark() ? 'light' : 'dark'; saveUI(); applyTheme();
  Graph.backgroundColor(getComputedStyle(document.documentElement).getPropertyValue('--graph-bg').trim());
  buildAxis(); restyle(); renderFilters(); renderTimeline(); if (sel.id) renderDetail();
};

addEventListener('keydown', e => {
  const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
  if (e.key === '/' && !typing) { e.preventDefault(); $('#q').focus(); return; }
  if (typing || currentView !== 'grafo') return;
  if (e.key === 'Escape') select(null);
  else if (e.shiftKey && ui.paso.on && e.key === 'ArrowRight') stepAuthor(1);
  else if (e.shiftKey && ui.paso.on && e.key === 'ArrowLeft') stepAuthor(-1);
  else if (e.key === 'ArrowRight') moveToYear(cursorYear + 5, 500);
  else if (e.key === 'ArrowLeft') moveToYear(cursorYear - 5, 500);
  else if (e.key.toLowerCase() === 'l') { ui.labels = !ui.labels; $('#fLabels').checked = ui.labels; saveUI(); refresh(); }
});

/* ================= tablas ================= */
const SCALE = (n) => ({ type: 'scale', max: n });
const conceptOptions = () => {
  const groups = D.autores.map(a => ({ label: a.nombre, items: D.conceptos.filter(c => c.autor === a.id).sort((x, y) => x.anio - y.anio).map(c => [c.id, `${c.nombre} (${c.anio})`]) })).filter(g => g.items.length);
  return groups;
};
const TABLES = {
  conceptos: {
    title: 'Cada fila es un nodo. Ajusta importancia y dominio: el tamaño del nodo es importancia × (6 − dominio).',
    rows: () => D.conceptos,
    cols: [
      { k: 'nombre', label: 'Concepto', type: 'text', w: 220 },
      { k: 'autor', label: 'Autor', type: 'select', w: 140, opts: () => D.autores.map(a => [a.id, a.nombre]), dot: r => toneOf(r.autor, r.etapa) },
      { k: 'etapa', label: 'Etapa', type: 'select', num: true, w: 130, opts: r => [[0, '—'], ...etapasDe(r.autor).map(e => [e.n, e.nombre])] },
      { k: 'libro', label: 'Libro', type: 'text', w: 210 },
      { k: 'anio', label: 'Año', type: 'number', w: 84 },
      { k: 'temas', label: 'Temas', type: 'temas', w: 200 },
      { k: 'importancia', label: 'Importancia', ...SCALE(5), w: 150 },
      { k: 'dominio', label: 'Dominio', ...SCALE(5), w: 150 },
      { k: '_peso', label: 'Tamaño', type: 'computed', w: 100, get: r => peso(r) },
      { k: 'definicion', label: 'Definición', type: 'textarea', w: 360 },
    ],
    add: () => ({ id: uid(), nombre: 'Nuevo concepto', autor: D.autores[0]?.id || '', etapa: 0, libro: '', anio: cursorYear, temas: [], importancia: 3, dominio: 1, definicion: '' }),
    remove: r => {
      const n = D.enlaces.filter(e => e.origen === r.id || e.destino === r.id).length;
      if (!confirm(`¿Borrar «${r.nombre}»${n ? ` y sus ${n} enlaces` : ''}?`)) return false;
      D.conceptos.splice(D.conceptos.indexOf(r), 1);
      D.enlaces = D.enlaces.filter(e => e.origen !== r.id && e.destino !== r.id);
      return true;
    },
  },
  enlaces: {
    title: 'Relaciones entre conceptos (o de un concepto con un tema). Grosor = fuerza. Sólido = choque directo, punteado = choque indirecto, dorado = afinidad.',
    rows: () => D.enlaces,
    cols: [
      { k: 'origen', label: 'Origen', type: 'select', w: 260, groups: () => conceptOptions(), dot: r => { const c = conceptoById(r.origen); return c ? toneOf(c.autor, c.etapa) : temaColor(); } },
      { k: 'tipo', label: 'Tipo', type: 'select', w: 170, opts: () => TIPOS.map(t => [t, TIPO_LABEL[t]]) },
      { k: 'destino', label: 'Destino', type: 'select', w: 260, groups: () => [{ label: 'Temas', items: D.temas.map(t => [t.id, t.nombre]) }, ...conceptOptions()], dot: r => { const c = conceptoById(r.destino); return c ? toneOf(c.autor, c.etapa) : temaColor(); } },
      { k: 'fuerza', label: 'Fuerza', ...SCALE(3), w: 110 },
      { k: 'explicacion', label: 'Explicación', type: 'textarea', w: 380 },
    ],
    add: () => ({ origen: D.conceptos[0]?.id || '', destino: D.conceptos[1]?.id || '', tipo: 'afinidad', fuerza: 2, explicacion: '' }),
    remove: r => { D.enlaces.splice(D.enlaces.indexOf(r), 1); return true; },
    sortVal: (r, k) => k === 'origen' || k === 'destino' ? (conceptoById(r[k])?.nombre || temaById(r[k])?.nombre || '') : r[k],
  },
  autores: {
    title: 'Cada autor tiene un color base. Si cambia de opinión, define sus etapas en la pestaña Etapas: cada etapa toma un tono de este color.',
    rows: () => D.autores,
    cols: [
      { k: 'color', label: 'Color', type: 'color', w: 60 },
      { k: 'nombre', label: 'Autor', type: 'text', w: 220 },
      { k: '_etapas', label: 'Tonos por etapa', type: 'computed', w: 200, get: r => etapasDe(r.id).length, html: r => { const et = etapasDe(r.id); return et.length > 1 ? et.map(e => `<span class="dot" style="--c:${toneOf(r.id, e.n)};margin-right:4px" title="${esc(e.nombre)}"></span>`).join('') + ` <span class="muted">${et.map(e => esc(e.nombre)).join(' · ')}</span>` : '<span class="muted">—</span>'; } },
      { k: '_n', label: 'Conceptos', type: 'computed', w: 100, get: r => D.conceptos.filter(c => c.autor === r.id).length },
    ],
    add: () => ({ id: uid('a'), nombre: 'Nuevo autor', color: '#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0') }),
    remove: r => {
      const n = D.conceptos.filter(c => c.autor === r.id).length;
      if (n) { alert(`«${r.nombre}» tiene ${n} conceptos. Bórralos o asígnalos a otro autor primero.`); return false; }
      D.autores.splice(D.autores.indexOf(r), 1);
      D.etapas = D.etapas.filter(e => e.autor !== r.id);
      return true;
    },
  },
  etapas: {
    title: 'Etapas de un autor (por ejemplo Wittgenstein 1: Tractatus · Wittgenstein 2: Investigaciones). La 1 es el tono más claro y la última el más fuerte.',
    rows: () => D.etapas,
    cols: [
      { k: 'autor', label: 'Autor', type: 'select', w: 160, opts: () => D.autores.map(a => [a.id, a.nombre]), dot: r => toneOf(r.autor, r.n) },
      { k: 'n', label: 'Etapa', type: 'number', w: 80 },
      { k: 'nombre', label: 'Nombre', type: 'text', w: 180 },
      { k: 'obras', label: 'Obras', type: 'textarea', w: 420 },
    ],
    add: () => ({ autor: D.autores[0]?.id || '', n: 1, nombre: '', obras: '' }),
    remove: r => { D.etapas.splice(D.etapas.indexOf(r), 1); return true; },
  },
  temas: {
    title: 'Temas centrales: nodos grandes y neutros alrededor de los cuales se agrupan los conceptos.',
    rows: () => D.temas,
    cols: [
      { k: 'nombre', label: 'Tema', type: 'text', w: 200 },
      { k: 'descripcion', label: 'Descripción', type: 'textarea', w: 480 },
      { k: '_n', label: 'Conceptos', type: 'computed', w: 100, get: r => D.conceptos.filter(c => c.temas.includes(r.id)).length },
    ],
    add: () => ({ id: uid('t'), nombre: 'Nuevo tema', descripcion: '' }),
    remove: r => {
      if (!confirm(`¿Borrar el tema «${r.nombre}»? Se quitará de los conceptos que lo tengan.`)) return false;
      D.temas.splice(D.temas.indexOf(r), 1);
      D.conceptos.forEach(c => { c.temas = c.temas.filter(t => t !== r.id); });
      D.enlaces = D.enlaces.filter(e => e.origen !== r.id && e.destino !== r.id);
      return true;
    },
  },
};
function uid(p = 'c') {
  let id; do { id = p + '_' + Math.random().toString(36).slice(2, 7); } while (conceptoById(id) || temaById(id) || autorById(id));
  return id;
}

const tblState = { sort: null, dir: 1, filter: '', view: [] };
function cellHtml(col, r, i) {
  const v = r[col.k];
  switch (col.type) {
    case 'text': return `<input class="cell" data-i="${i}" data-k="${col.k}" value="${esc(v)}">`;
    case 'number': return `<input class="cell" type="number" data-i="${i}" data-k="${col.k}" value="${esc(v)}">`;
    case 'textarea': return `<textarea class="cell" data-i="${i}" data-k="${col.k}" rows="1">${esc(v)}</textarea>`;
    case 'color': return `<input class="cell" type="color" data-i="${i}" data-k="${col.k}" value="${esc(v)}">`;
    case 'select': {
      let opts = '';
      if (col.groups) opts = col.groups(r).map(g => `<optgroup label="${esc(g.label)}">${g.items.map(([val, lab]) => `<option value="${esc(val)}"${String(val) === String(v) ? ' selected' : ''}>${esc(lab)}</option>`).join('')}</optgroup>`).join('');
      else opts = col.opts(r).map(([val, lab]) => `<option value="${esc(val)}"${String(val) === String(v) ? ' selected' : ''}>${esc(lab)}</option>`).join('');
      return `<div class="selwrap">${col.dot ? `<span class="dot" style="--c:${col.dot(r)}"></span>` : ''}<select class="cell" data-i="${i}" data-k="${col.k}"${col.num ? ' data-num="1"' : ''}>${opts}</select></div>`;
    }
    case 'scale': return `<span class="scale" data-i="${i}" data-k="${col.k}">${Array.from({ length: col.max }, (_, j) => j + 1).map(j => `<button data-v="${j}" class="${j === v ? 'on' : ''}">${j}</button>`).join('')}</span>`;
    case 'temas': return `<button class="temas-cell" data-i="${i}" data-k="temas">${v.map(t => temaById(t)).filter(Boolean).map(t => `<span class="chip">${esc(t.nombre)}</span>`).join('') || '<span class="muted">+ tema</span>'}</button>`;
    case 'computed':
      if (col.html) return `<div class="peso">${col.html(r)}</div>`;
      if (col.k === '_peso') { const p = col.get(r); return `<div class="peso">${p}<span class="sizebar"><i style="width:${p / 25 * 100}%"></i></span></div>`; }
      return `<div class="peso">${col.get(r)}</div>`;
  }
  return '';
}
function renderTable() {
  const def = TABLES[ui.tabla];
  $$('#tblTabs button').forEach(b => b.classList.toggle('on', b.dataset.t === ui.tabla));
  $('#tblSub').textContent = def.title;
  $('#tFilter').value = tblState.filter;
  let rows = def.rows().slice();
  const f = norm(tblState.filter).trim();
  if (f) rows = rows.filter(r => def.cols.some(c => {
    let v = c.get ? c.get(r) : r[c.k];
    if (c.k === 'autor') v = autorById(v)?.nombre;
    if (c.k === 'origen' || c.k === 'destino') v = conceptoById(v)?.nombre || temaById(v)?.nombre;
    if (c.k === 'temas') v = (v || []).map(t => temaById(t)?.nombre).join(' ');
    return norm(v).includes(f);
  }));
  if (tblState.sort) {
    const col = def.cols.find(c => c.k === tblState.sort);
    const val = r => col?.get ? col.get(r) : def.sortVal ? def.sortVal(r, tblState.sort) : tblState.sort === 'autor' ? autorById(r.autor)?.nombre : r[tblState.sort];
    rows.sort((a, b) => { const x = val(a), y = val(b); return (typeof x === 'number' && typeof y === 'number' ? x - y : String(x ?? '').localeCompare(String(y ?? ''))) * tblState.dir; });
  }
  tblState.view = rows;
  $('#tbl').innerHTML = `<thead><tr>${def.cols.map(c => `<th data-k="${c.k}" style="min-width:${c.w}px" class="${tblState.sort === c.k ? 'sorted' : ''}">${esc(c.label)}${tblState.sort === c.k ? (tblState.dir > 0 ? ' ↑' : ' ↓') : ''}</th>`).join('')}<th style="width:40px"></th></tr></thead>
    <tbody>${rows.map((r, i) => `<tr>${def.cols.map(c => `<td>${cellHtml(c, r, i)}</td>`).join('')}<td><button class="del" data-del="${i}" title="Borrar fila" aria-label="Borrar fila">✕</button></td></tr>`).join('')}</tbody>`;
  if (!rows.length) $('#tbl').insertAdjacentHTML('beforeend', `<tbody><tr><td colspan="${def.cols.length + 1}" class="muted" style="padding:20px">Sin filas.</td></tr></tbody>`);
  tablesDirty = false;
  updateNote();
}
function changed(rerender) {
  saveData(); graphDirty = true;
  if (rerender) renderTable();
}
const tbl = $('#tbl');
tbl.addEventListener('input', e => {
  const t = e.target; if (!t.dataset.k || t.tagName === 'SELECT') return;
  const r = tblState.view[+t.dataset.i]; if (!r) return;
  r[t.dataset.k] = t.type === 'number' ? (t.value === '' ? 0 : +t.value) : t.value;
  changed(false);
});
tbl.addEventListener('change', e => {
  const t = e.target; if (!t.dataset.k) return;
  const r = tblState.view[+t.dataset.i]; if (!r) return;
  if (t.tagName === 'SELECT') {
    r[t.dataset.k] = t.dataset.num ? +t.value : t.value;
    if (t.dataset.k === 'autor' && 'etapa' in r && !etapasDe(r.autor).some(x => x.n === r.etapa)) r.etapa = 0;
    changed(true);
  } else if (t.type === 'color' || t.dataset.k === 'n' || t.dataset.k === 'anio') changed(true);
});
tbl.addEventListener('click', e => {
  const th = e.target.closest('th[data-k]');
  if (th) { const k = th.dataset.k; if (tblState.sort === k) tblState.dir *= -1; else { tblState.sort = k; tblState.dir = k === '_peso' ? -1 : 1; } renderTable(); return; }
  const sb = e.target.closest('.scale button');
  if (sb) { const s = sb.parentElement; const r = tblState.view[+s.dataset.i]; r[s.dataset.k] = +sb.dataset.v; changed(true); return; }
  const del = e.target.closest('[data-del]');
  if (del) { const r = tblState.view[+del.dataset.del]; if (TABLES[ui.tabla].remove(r)) changed(true); return; }
  const tc = e.target.closest('.temas-cell');
  if (tc) openTemasPop(tc, tblState.view[+tc.dataset.i]);
});
function openTemasPop(anchor, r) {
  closePop();
  const pop = document.createElement('div');
  pop.className = 'pop'; pop.id = 'pop';
  pop.innerHTML = D.temas.map(t => `<label><input type="checkbox" value="${esc(t.id)}" ${r.temas.includes(t.id) ? 'checked' : ''}>${esc(t.nombre)}</label>`).join('');
  document.body.appendChild(pop);
  const b = anchor.getBoundingClientRect();
  pop.style.left = Math.min(b.left, innerWidth - pop.offsetWidth - 12) + 'px';
  pop.style.top = (b.bottom + pop.offsetHeight > innerHeight ? Math.max(8, b.top - pop.offsetHeight - 4) : b.bottom + 4) + 'px';
  pop.onchange = () => {
    r.temas = [...pop.querySelectorAll('input:checked')].map(i => i.value);
    anchor.innerHTML = r.temas.map(t => temaById(t)).filter(Boolean).map(t => `<span class="chip">${esc(t.nombre)}</span>`).join('') || '<span class="muted">+ tema</span>';
    changed(false);
  };
  setTimeout(() => document.addEventListener('mousedown', outside), 0);
  function outside(ev) { if (!pop.contains(ev.target)) { closePop(); document.removeEventListener('mousedown', outside); } }
}
function closePop() { $('#pop')?.remove(); }

$$('#tblTabs button').forEach(b => b.onclick = () => { ui.tabla = b.dataset.t; saveUI(); tblState.sort = null; tblState.filter = ''; renderTable(); });
$('#tFilter').oninput = e => { tblState.filter = e.target.value; renderTable(); };
$('#tAdd').onclick = () => {
  const def = TABLES[ui.tabla], r = def.add();
  def.rows().unshift(r); tblState.sort = null; tblState.filter = '';
  changed(true);
  const first = $('#tbl tbody tr'); first?.classList.add('flash');
  first?.querySelector('input.cell,select.cell')?.focus();
  first?.querySelector('input.cell')?.select?.();
};
function flashRow(r) {
  tblState.sort = null; tblState.filter = ''; renderTable();
  const i = tblState.view.indexOf(r); if (i < 0) return;
  const tr = $$('#tbl tbody tr')[i]; if (!tr) return;
  tr.scrollIntoView({ block: 'center' }); tr.classList.add('flash');
}
function updateNote() { $('#tNote').textContent = hasLocal ? 'Cambios guardados en este navegador' : 'Usando data/datos.js'; }

/* ---- exportar / importar ---- */
function download(name, text, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
const HEADER = `/*
  DATOS DEL GRAFO — exportado desde la app «Ideas en el tiempo».
  Reemplaza data/datos.js con este archivo para que tus cambios sean permanentes.
  tamaño del nodo = importancia × (6 − dominio) · tipos de enlace: "choque directo" | "choque indirecto" | "afinidad" | "tema"
*/
`;
$('#tExportJs').onclick = () => { download('datos.js', HEADER + 'window.DATOS = ' + JSON.stringify(D, null, 2) + ';\n', 'text/javascript'); toast('Descargado datos.js'); };
$('#tExportJson').onclick = () => { download('datos.json', JSON.stringify(D, null, 2), 'application/json'); toast('Descargado datos.json'); };
$('#tImport').onclick = () => $('#tFile').click();
$('#tFile').onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  try {
    let txt = await f.text();
    const at = txt.indexOf('window.DATOS');
    if (at >= 0) txt = txt.slice(txt.indexOf('{', at));
    txt = txt.trim().replace(/;\s*$/, '');
    const data = JSON.parse(txt);
    if (!Array.isArray(data.conceptos)) throw new Error('El archivo no tiene «conceptos».');
    D = normalize(data); saveData(); graphDirty = true; renderTable(); toast('Datos importados');
  } catch (err) { alert('No pude leer el archivo: ' + err.message); }
  e.target.value = '';
};
$('#tReset').onclick = () => {
  if (!confirm('¿Descartar los cambios hechos aquí y volver a cargar data/datos.js?')) return;
  store.del(LS_DATA); hasLocal = false;
  D = normalize(clone(window.DATOS || {})); graphDirty = true; renderTable(); toast('Restaurado desde data/datos.js');
};
function toast(msg) {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t); setTimeout(() => t.remove(), 2200);
}

/* ================= arranque ================= */
fitSize();
rebuildGraph();
const midYear = Math.round((yMin + yMax) / 2);
cursorYear = midYear;
renderTimeline();
Graph.cameraPosition({ x: xOf(midYear) - 520, y: 300, z: 760 }, { x: xOf(midYear), y: 0, z: 0 });
// Encuadre inicial: uno pronto y otro cuando el grafo se asienta, salvo que ya lo estés moviendo.
let touched = false;
['pointerdown', 'wheel', 'keydown'].forEach(ev => addEventListener(ev, () => { touched = true; }, { once: true, passive: true, capture: true }));
const autoFit = () => { if (!touched) fitView(900); };
setTimeout(autoFit, 2500);
let settled = false;
Graph.onEngineStop(() => { if (!settled) { settled = true; autoFit(); } });
showView(location.hash === '#tablas' ? 'tablas' : 'grafo');
})();
