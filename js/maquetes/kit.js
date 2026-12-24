// Kit de construção das maquetes.
// Tudo aqui gera sólidos FECHADOS: é isso que permite cortar o prédio ao meio
// e ver a espessura das paredes (ver visor.js). Unidades em metros, y para cima,
// fachada principal voltada para +z.
import * as THREE from '../../vendor/three.module.min.js';
import { mergeGeometries, toCreasedNormals } from '../../vendor/BufferGeometryUtils.js';

const { PI, sin, cos, sqrt, max, min, abs } = Math;
export const TAU = PI * 2;
export const lista = (n, f) => Array.from({ length: n }, (_, i) => f(i, n));
export const espaco = (n, a, b) => lista(n, i => (n === 1 ? (a + b) / 2 : a + ((b - a) * i) / (n - 1)));

// ---------- contornos de vãos (abertura centrada em x, base em y=0) ----------
export function contorno(w, h, tipo = 'pleno', seg = 14) {
  const r = w / 2;
  if (tipo === 'reto') return [[-r, 0], [r, 0], [r, h], [-r, h]];
  if (tipo === 'circulo') return lista(seg * 2, i => [r * cos((i / seg) * PI), r + r * sin((i / seg) * PI)]);
  if (tipo === 'ogival') {
    // arco ogival: dois arcos de raio k·w com centro na linha de nascença
    const k = 1, R = k * w, alt = sqrt(R * R - (R - r) ** 2), base = max(h - alt, 0.01);
    const a1 = Math.acos((R - r) / R), p = [[-r, 0], [r, 0]];
    for (let i = 0; i <= seg; i++) { const a = (a1 * i) / seg; p.push([r - R + R * cos(a), base + R * sin(a)]); }
    for (let i = seg - 1; i >= 0; i--) { const a = (a1 * i) / seg; p.push([-(r - R + R * cos(a)), base + R * sin(a)]); }
    return p;
  }
  const f = tipo === 'abatido' ? r * 0.45 : r, base = max(h - f, 0.01), p = [[-r, 0], [r, 0]];
  for (let i = 0; i <= seg; i++) { const a = (PI * i) / seg; p.push([r * cos(a), base + f * sin(a)]); }
  return p;
}
const vec = p => p.map(([x, y]) => new THREE.Vector2(x, y));
const limpa = p => p.filter((a, i) => { const b = p[(i + 1) % p.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]) > 1e-5; });

function volume(g) {
  const p = g.attributes.position.array; let v = 0;
  for (let i = 0; i < p.length; i += 9) {
    const [a, b, c, d, e, f, x, y, z] = p.subarray(i, i + 9);
    v += a * (e * z - f * y) + b * (f * x - d * z) + c * (d * y - e * x);
  }
  return v;
}
function inverte(g) {
  for (const n of ['position', 'normal']) {
    const a = g.attributes[n].array;
    for (let i = 0; i < a.length; i += 9) for (let k = 0; k < 3; k++) { const t = a[i + 3 + k]; a[i + 3 + k] = a[i + 6 + k]; a[i + 6 + k] = t; }
    if (n === 'normal') for (let i = 0; i < a.length; i++) a[i] = -a[i];
  }
}
function deTri(tri) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(tri, 3));
  g.computeVertexNormals();
  return g;
}

export class Kit {
  constructor() { this.m = [new THREE.Matrix4()]; this.baldes = new Map(); this.p = 'corpo'; this.cache = new Map(); }
  parte(id, fn) { const a = this.p; this.p = id; fn(); this.p = a; }
  em(x, y, z, fn, ry = 0, s = 1, rx = 0, rz = 0) {
    const e = Array.isArray(s) ? new THREE.Vector3(...s) : new THREE.Vector3(s, s, s);
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), e);
    this.m.push(this.m.at(-1).clone().multiply(m)); fn(); this.m.pop();
  }
  gira(n, fn, ini = 0, arco = TAU) { for (let i = 0; i < n; i++) this.em(0, 0, 0, () => fn(i), ini + (arco * i) / n); }
  espelha(fn) { fn(1); this.em(0, 0, 0, () => fn(-1), 0, [-1, 1, 1]); }
  espelhaZ(fn) { fn(1); this.em(0, 0, 0, () => fn(-1), 0, [1, 1, -1]); }
  // guarda a geometria (com cache por chave) no balde parte+material
  add(chave, cria, mat = 'pedra', vinco = 0.55) {
    let g = chave && this.cache.get(chave);
    if (!g) {
      g = cria(); if (g.index) g = g.toNonIndexed();
      for (const n of Object.keys(g.attributes)) if (n !== 'position' && n !== 'normal') g.deleteAttribute(n);
      g.clearGroups(); g.morphAttributes = {};
      if (vinco) g = toCreasedNormals(g, vinco);
      if (volume(g) < 0) inverte(g);
      if (chave) this.cache.set(chave, g);
    }
    const c = g.clone(), M = this.m.at(-1); c.applyMatrix4(M);
    if (M.determinant() < 0) inverte(c), c.attributes.normal.array.forEach((v, i, a) => { a[i] = -v; });
    const k = this.p + '|' + mat; if (!this.baldes.has(k)) this.baldes.set(k, []); this.baldes.get(k).push(c);
  }
  // ---------- sólidos ----------
  caixa(x, y, z, w, h, d, mat, ry = 0) {
    this.em(x, y + h / 2, z, () => this.add('cx', () => new THREE.BoxGeometry(1, 1, 1), mat, 0), ry, [w, h, d]);
  }
  cil(x, y, z, rb, rt, h, mat, seg = 24) {
    this.em(x, y + h / 2, z, () => this.add(`cl${(rt / rb).toFixed(3)}/${seg}`, () => new THREE.CylinderGeometry(rt / rb, 1, 1, seg), mat, seg < 10 ? 0 : 0.6), 0, [rb, h, rb]);
  }
  esfera(x, y, z, r, mat, seg = 20) {
    const s = Array.isArray(r) ? r : [r, r, r];
    this.em(x, y, z, () => this.add('es' + seg, () => new THREE.SphereGeometry(1, seg, seg / 2), mat, 3), 0, s);
  }
  // extrusão de um polígono (com furos) — espessura em z, centrada
  placa(pts, furos, e, mat, chave) {
    this.add(chave || null, () => {
      const s = new THREE.Shape(vec(limpa(pts)));
      s.holes = (furos || []).map(f => new THREE.Path(vec(limpa(f))));
      return new THREE.ExtrudeGeometry(s, { depth: e, bevelEnabled: false }).translate(0, 0, -e / 2);
    }, mat, 0.5);
  }
  // parede com vãos: {x,y,w,h,t,vidro,mont(antes),moldura}
  parede(w, h, e, vaos = [], mat = 'pedra', pts) {
    const furos = vaos.map(v => contorno(v.w, v.h, v.t).map(([x, y]) => [x + v.x, y + (v.y ?? 0) + (v.y ? 0 : 0.001)]));
    this.placa(pts || [[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]], furos, e, mat);
    for (const v of vaos) this.em(v.x, v.y ?? 0, 0, () => this.caixilho(v, e));
  }
  caixilho(v, e = 0.6) {
    const t = v.t || 'pleno';
    if (v.vidro) this.placa(contorno(v.w, v.h, t), null, 0.12, typeof v.vidro === 'string' ? v.vidro : 'vidro', `vd${v.w}/${v.h}/${t}`);
    if (v.mont) {
      const n = v.mont, lw = min(0.28, v.w * 0.07), alt = v.h - v.w * (t === 'ogival' ? 0.87 : 0.5);
      for (let i = 1; i < n; i++) this.caixa(-v.w / 2 + (v.w * i) / n, 0, 0, lw, alt, 0.3, 'detalhe');
      const cw = v.w / n;
      for (let i = 0; i < n; i++) this.em(-v.w / 2 + cw * (i + 0.5), alt - cw * 0.3, 0, () => this.arquivolta(cw - lw, lw, 0.3, t, 'detalhe', 8));
      if (v.oculo !== false) this.em(0, alt + v.w * 0.42, 0, () => this.anel(v.w * 0.2, lw, 0.3, 'detalhe', 16));
    }
    if (v.moldura) this.em(0, v.h - v.w * (t === 'ogival' ? 0.866 : t === 'pleno' ? 0.5 : 0), e / 2, () => (t === 'reto' ? this.caixa(0, 0, 0, v.w + 0.8, 0.4, 0.4, 'detalhe') : this.arquivolta(v.w, v.moldura, 0.35, t, 'detalhe', 12)));
  }
  // anel vertical (plano xy)
  anel(r, l, e, mat, seg = 28) {
    this.placa(lista(seg, i => [(r + l / 2) * cos((TAU * i) / seg), (r + l / 2) * sin((TAU * i) / seg)]),
      [lista(seg, i => [(r - l / 2) * cos((TAU * i) / seg), (r - l / 2) * sin((TAU * i) / seg)])], e, mat, `an${r}/${l}/${e}/${seg}`);
  }
  // meio-anel sobre um vão de largura w, nascença em y=0
  _arco(w, esp, tipo, seg) {
    const corta = p => p.slice(2);
    const h = tipo === 'ogival' ? w * 0.866 : tipo === 'abatido' ? w * 0.225 : w / 2, W = w + 2 * esp;
    const H = tipo === 'ogival' ? W * 0.866 : tipo === 'abatido' ? h + esp : W / 2;
    let f = corta(contorno(W, tipo === 'abatido' ? W * 0.225 : H, tipo, seg)), d = corta(contorno(w, h, tipo, seg));
    if (tipo === 'abatido') f = f.map(([x, y]) => [x, y * (H / (W * 0.225))]);
    return [...f, ...d.reverse()].map(([x, y]) => [x, max(y, 0)]);
  }
  arquivolta(w, esp, prof, tipo = 'pleno', mat = 'pedra', seg = 14) {
    this.placa(this._arco(w, esp, tipo, seg), null, prof, mat, `aq${w.toFixed(3)}/${esp.toFixed(3)}/${prof}/${tipo}/${seg}`);
  }
  // abóbada de berço ao longo de z
  berco(w, l, esp, tipo = 'pleno', mat = 'pedra') { this.arquivolta(w, esp, l, tipo, mat, 18); }
  // campo de alturas fechado (abóbadas de aresta etc.)
  campo(w, d, nx, nz, inf, sup, mat = 'pedra') {
    this.add(null, () => {
      const t = [], P = (i, j, f) => { const x = -w / 2 + (w * i) / nx, z = -d / 2 + (d * j) / nz; return [x, f(x, z), z]; };
      const q = (a, b, c, e) => t.push(...a, ...b, ...c, ...a, ...c, ...e);
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
        q(P(i, j, sup), P(i, j + 1, sup), P(i + 1, j + 1, sup), P(i + 1, j, sup));
        q(P(i, j, inf), P(i + 1, j, inf), P(i + 1, j + 1, inf), P(i, j + 1, inf));
      }
      for (let i = 0; i < nx; i++) { q(P(i, 0, inf), P(i, 0, sup), P(i + 1, 0, sup), P(i + 1, 0, inf)); q(P(i, nz, inf), P(i + 1, nz, inf), P(i + 1, nz, sup), P(i, nz, sup)); }
      for (let j = 0; j < nz; j++) { q(P(0, j, inf), P(0, j + 1, inf), P(0, j + 1, sup), P(0, j, sup)); q(P(nx, j, inf), P(nx, j, sup), P(nx, j + 1, sup), P(nx, j + 1, inf)); }
      return deTri(t);
    }, mat, 0.45);
  }
  // abóbada de aresta/ogivas: w em x, d em z, nascença em y=0
  aresta(w, d, esp = 0.35, tipo = 'pleno', mat = 'pedra', nerv = 0) {
    const f = (u, L) => { const r = L / 2, a = min(abs(u), r); return tipo === 'ogival' ? sqrt(max(L * L - (a + r) ** 2, 0)) : sqrt(max(r * r - a * a, 0)); };
    const hw = tipo === 'ogival' ? w * 0.866 : w / 2, hd = tipo === 'ogival' ? d * 0.866 : d / 2;
    const alt = (x, z) => max(f(x, w), (f(z, d) * hw) / hd);
    this.campo(w, d, 20, 14, alt, (x, z) => alt(x, z) + esp, mat);
    if (nerv) {
      const D = Math.hypot(w, d), a = Math.atan2(d, w);
      for (const s of [1, -1]) this.em(0, 0, 0, () => this.arquivolta(D, 0.01 + nerv, nerv * 1.4, 'pleno', 'detalhe', 18), s * a, [0.985, (hw / (D / 2)) * 0.985, 1]);
    }
  }
  // sólido de revolução a partir de um perfil fechado [r,y]
  revolucao(perfil, seg = 48, ini = 0, arco = TAU, mat = 'pedra', chave, vinco = 0.55) {
    this.add(chave || null, () => {
      const P = limpa(perfil), t = [], total = abs(arco - TAU) < 1e-6;
      const v = (p, a) => [p[0] * sin(a), p[1], p[0] * cos(a)];
      for (let i = 0; i < seg; i++) {
        const a = ini + (arco * i) / seg, b = ini + (arco * (total && i === seg - 1 ? 0 : i + 1)) / seg;
        for (let k = 0; k < P.length; k++) {
          const p = P[k], q = P[(k + 1) % P.length], A = v(p, a), B = v(q, a), C = v(q, b), D = v(p, b);
          if (p[0] > 1e-6) t.push(...A, ...C.map((_, n) => D[n]), ...C); if (q[0] > 1e-6) t.push(...A, ...C, ...B);
        }
      }
      if (!total) {
        const tris = THREE.ShapeUtils.triangulateShape(vec(P), []), ccw = THREE.ShapeUtils.area(vec(P)) > 0;
        // orientação das tampas igual à dos lados
        const s = ccw ? 1 : -1;
        for (const [x, y, z] of tris) {
          const f = (a, inv) => { const o = inv ? [x, z, y] : [x, y, z]; o.forEach(i => t.push(...v(P[i], a))); };
          f(ini, s < 0); f(ini + arco, s > 0);
        }
      }
      return deTri(t);
    }, mat, vinco);
  }
  // cúpula oca: raio externo r, altura h, espessura e
  cupula(r, h, e = 0.8, o = {}) {
    const n = o.n || 16, oc = o.oculo || 0, k = o.exp || 1, amax = oc ? Math.acos(oc / r) : PI / 2;
    const arc = (R, H, y0 = 0) => lista(n + 1, i => { const a = (amax * i) / n; return [i === n && !oc ? 0 : R * cos(a) ** k, y0 + H * sin(a)]; });
    const ext = arc(r, h), int = arc(r - e, h - e).reverse();
    if (oc) { ext[n][0] = oc; int[0][0] = oc; }
    this.revolucao([...ext, ...int], o.seg || 56, o.ini || 0, o.arco || TAU, o.mat || 'telhado', null, o.vinco || 0.4);
  }
  tubo(re, ri, h, mat, seg = 48, ini = 0, arco = TAU) { this.revolucao([[ri, 0], [re, 0], [re, h], [ri, h]], seg, ini, arco, mat, `tb${re}/${ri}/${h}/${seg}/${ini}/${arco}`, seg < 10 ? 0.01 : 0.5); }
  // pendentes: quadrado de meio-lado a → círculo de raio a
  pendente(a, t, mat = 'pedra') {
    this.add(null, () => {
      const tr = [], N = 64, M = 6, R = sqrt(2) * a, q = (A, B, C, D) => tr.push(...A, ...B, ...C, ...A, ...C, ...D);
      const lim = th => a / max(abs(cos(th)), abs(sin(th)));
      const P = (i, j, cima) => { const th = (TAU * (i % N)) / N, r0 = a * 0.998, rr = r0 + (lim(th) - r0) * (j / M); return [rr * cos(th), cima ? a + t : sqrt(max(R * R - rr * rr, 0)), rr * sin(th)]; };
      for (let i = 0; i < N; i++) {
        for (let j = 0; j < M; j++) { q(P(i, j, 1), P(i + 1, j, 1), P(i + 1, j + 1, 1), P(i, j + 1, 1)); q(P(i, j, 0), P(i, j + 1, 0), P(i + 1, j + 1, 0), P(i + 1, j, 0)); }
        q(P(i, 0, 0), P(i + 1, 0, 0), P(i + 1, 0, 1), P(i, 0, 1)); q(P(i, M, 0), P(i, M, 1), P(i + 1, M, 1), P(i + 1, M, 0));
      }
      return deTri(tr);
    }, mat, 0.4);
  }
  // ---------- telhados ----------
  duasAguas(w, h, l, mat = 'telhado', oco = 0.5) {
    const r = w / 2, k = (oco * sqrt(h * h + r * r)) / r, j = (oco * sqrt(h * h + r * r)) / h;
    this.placa(oco ? [[-r, 0], [-r + j, 0], [0, h - k], [r - j, 0], [r, 0], [0, h]] : [[-r, 0], [r, 0], [0, h]], null, l, mat);
  }
  umaAgua(w, h0, h1, l, mat = 'telhado', e = 0.5) { this.placa([[0, h0 - e], [w, h1 - e], [w, h1], [0, h0]], null, l, mat); } // x: 0→w
  piramide(x, y, z, w, d, h, mat = 'telhado') { this.em(x, y + h / 2, z, () => this.add('pi', () => new THREE.ConeGeometry(Math.SQRT1_2, 1, 4).rotateY(PI / 4), mat, 0), 0, [w, h, d]); }
  cone(x, y, z, r, h, mat = 'telhado', n = 24, ry = 0) { this.em(x, y + h / 2, z, () => this.add('co' + n, () => new THREE.ConeGeometry(1, 1, n), mat, n < 10 ? 0 : 0.6), ry, [r, h, r]); }
  quatroAguas(w, d, h, mat = 'telhado', cume = max(d - w, 0)) {
    const a = w / 2, b = d / 2, c = cume / 2, A = [-a, 0, b], B = [a, 0, b], C = [a, 0, -b], D = [-a, 0, -b], E = [0, h, c], F = [0, h, -c];
    this.add(null, () => deTri([A, B, E, B, C, F, B, F, E, C, D, F, D, A, E, D, E, F, A, C, B, A, D, C].flat()), mat, 0);
  }
  // ---------- ordens e detalhes ----------
  coluna(x, y, z, h, r, ordem = 'dorica', mat = 'pedra', o = {}) {
    this.em(x, y, z, () => {
      const can = o.lisa ? 0 : ordem === 'dorica' ? 20 : 24, hc = { dorica: r * 0.95, toscana: r * 0.9, jonica: r * 1.0, corintia: r * 2.3, cubica: r * 1.7, cesto: r * 2, gotica: r * 1.6 }[ordem];
      const hb = ordem === 'dorica' ? 0 : r * 0.75, hf = h - hc - hb, topo = ordem === 'cubica' || ordem === 'gotica' || ordem === 'cesto' ? 1 : 0.82;
      if (hb) { this.caixa(0, 0, 0, r * 2.7, hb * 0.4, r * 2.7, mat); this.cil(0, hb * 0.4, 0, r * 1.28, r * 1.08, hb * 0.6, mat, 20); }
      this.em(0, hb, 0, () => this.add(`fu${can}/${topo}/${o.seg || 0}`, () => {
        const n = can ? can * 2 : o.seg || 20, H = 5, t = [], R = (i, k) => { const u = k / H, e = 1 + (topo - 1) * u ** 1.4; return e * (can && i % 2 ? 0.93 : 1); };
        const P = (i, k) => { const a = (TAU * (i % n)) / n, q = R(i % n, k); return [q * sin(a), k / H, q * cos(a)]; };
        for (let i = 0; i < n; i++) {
          for (let k = 0; k < H; k++) { const A = P(i, k), B = P(i + 1, k), C = P(i + 1, k + 1), D = P(i, k + 1); t.push(...A, ...B, ...C, ...A, ...C, ...D); }
          t.push(0, 0, 0, ...P(i + 1, 0), ...P(i, 0), 0, 1, 0, ...P(i, H), ...P(i + 1, H));
        }
        return deTri(t);
      }, mat, can ? 0.12 : 0.6), 0, [r, hf, r]);
      this.em(0, hb + hf, 0, () => {
        const c = hc;
        if (ordem === 'dorica' || ordem === 'toscana') { this.cil(0, 0, 0, r * 0.84, r * 1.3, c * 0.55, mat, 20); this.caixa(0, c * 0.55, 0, r * 2.75, c * 0.45, r * 2.75, mat); }
        else if (ordem === 'jonica') {
          this.cil(0, 0, 0, r * 0.84, r * 1.05, c * 0.5, mat, 20); this.caixa(0, c * 0.72, 0, r * 2.5, c * 0.28, r * 2.3, mat);
          for (const s of [-1, 1]) this.em(s * r * 1.12, c * 0.36, 0, () => this.cil(0, -r, 0, r * 0.46, r * 0.46, r * 2, mat, 14), 0, 1, PI / 2);
        } else if (ordem === 'corintia') {
          this.revolucao([[0, 0], [r * 0.84, 0], [r * 0.9, c * 0.3], [r * 1.05, c * 0.6], [r * 1.5, c * 0.88], [0, c * 0.88]], 16, 0, TAU, mat, `cor${r}`);
          this.caixa(0, c * 0.88, 0, r * 2.6, c * 0.12, r * 2.6, mat);
          for (let k = 0; k < 2; k++) this.gira(8, () => this.em(0, c * (0.02 + 0.3 * k), r * (0.95 + 0.1 * k), () => this.cone(0, 0, 0, r * 0.3, c * 0.36, mat, 5), 0, 1, 0.28), k * PI / 8);
        } else if (ordem === 'cubica') { this.revolucao([[0, 0], [r, 0], [r * 1.35, c * 0.35], [r * 1.35, c * 0.4], [0, c * 0.4]], 16, 0, TAU, mat, `cub${r}`); this.caixa(0, c * 0.36, 0, r * 2.5, c * 0.4, r * 2.5, mat); this.caixa(0, c * 0.76, 0, r * 3, c * 0.24, r * 3, mat); }
        else { this.cil(0, 0, 0, r * 1.0, r * 1.5, c * 0.75, mat, 16); this.caixa(0, c * 0.75, 0, r * 3, c * 0.25, r * 3, mat); }
      });
    });
  }
  frontao(w, h, l, mat = 'pedra', moldura = 0.6) { // triângulo com cornija saliente
    this.placa([[-w / 2, 0], [w / 2, 0], [0, h]], null, l, mat);
    const r = w / 2, L = Math.hypot(r, h), a = Math.atan2(h, r);
    for (const s of [-1, 1]) this.em((s * r) / 2, h / 2, 0, () => this.caixa(0, 0, 0, L + moldura, moldura, l + moldura * 1.6, mat), 0, 1, 0, -s * a);
    this.caixa(0, -moldura * 0.6, 0, w + moldura * 1.4, moldura * 0.6, l + moldura * 1.6, mat);
  }
  escada(x, y, z, w, n, p, a, mat = 'pedra') { for (let i = 0; i < n; i++) this.caixa(x, y, z - (p * i) / 2, w, a * (i + 1), p * (n - i), mat); }
  pinaculo(x, y, z, l, h, mat = 'pedra') { this.caixa(x, y, z, l, h * 0.42, l, mat); this.caixa(x, y + h * 0.42, z, l * 1.25, h * 0.04, l * 1.25, mat); this.piramide(x, y + h * 0.46, z, l * 1.02, l * 1.02, h * 0.5, mat); this.esfera(x, y + h * 0.95, z, l * 0.16, mat, 8); }
  arcobotante(L, y0, y1, e, mat = 'pedra', esp = 0.9) { // de x=0 (contraforte) a x=L (parede)
    const n = 12, H = y1 - y0, arco = lista(n + 1, i => { const u = i / n; return [L * u, y0 + H * u - esp * 0.5 - L * 0.42 * (1 - u) ** 2.4]; });
    this.placa([...arco, [L, y1 + esp * 0.5], [0, y0 + esp * 0.5]], null, e, mat);
  }
  rosacea(r, e = 0.5, n = 12) {
    this.placa(lista(40, i => [r * cos((TAU * i) / 40), r * sin((TAU * i) / 40)]), null, 0.12, 'vidro', `rv${r}`);
    const l = r * 0.05; this.anel(r, l * 2.4, e * 1.2, 'detalhe', 40); this.anel(r * 0.22, l, e, 'detalhe', 20); this.anel(r * 0.62, l * 0.8, e * 0.8, 'detalhe', 32);
    for (let i = 0; i < n; i++) this.em(0, 0, 0, () => { this.caixa(0, r * 0.22, 0, l, r * 0.76, e * 0.8, 'detalhe'); }, 0, 1, 0, (TAU * i) / n);
    for (let i = 0; i < n; i++) this.em(0, 0, 0, () => this.em(0, r * 0.82, 0, () => this.anel(r * 0.13, l * 0.8, e * 0.7, 'detalhe', 12)), 0, 1, 0, (TAU * (i + 0.5)) / n);
  }
  estatua(x, y, z, h, mat = 'detalhe') { this.caixa(x, y, z, h * 0.34, h * 0.12, h * 0.34, mat); this.cil(x, y + h * 0.12, z, h * 0.15, h * 0.1, h * 0.62, mat, 8); this.esfera(x, y + h * 0.86, z, h * 0.085, mat, 8); }
  cruz(x, y, z, h, mat = 'ouro', ry = 0) { const l = h * 0.1; this.em(x, y, z, () => { this.caixa(0, 0, 0, l, h, l, mat); this.caixa(0, h * 0.6, 0, h * 0.55, l, l, mat); }, ry); }
  balaustrada(L, h, mat = 'detalhe', passo = 0.9) { this.caixa(0, 0, 0, L, h * 0.16, 0.36, mat); this.caixa(0, h * 0.84, 0, L, h * 0.16, 0.4, mat); const n = max(2, Math.round(L / passo)); espaco(n, -L / 2 + 0.2, L / 2 - 0.2).forEach(x => this.cil(x, h * 0.16, 0, 0.13, 0.13, h * 0.68, mat, 6)); }
  // fileira de arcos cegos (parede baixa em relevo): n arcos sobre comprimento L
  arcada(L, h, n, prof, mat = 'detalhe', tipo = 'pleno', o = {}) {
    const p = L / n, lc = o.lc || p * 0.16;
    for (let i = 0; i <= n; i++) this.caixa(-L / 2 + p * i, 0, 0, lc, h - p / 2, prof, mat);
    for (let i = 0; i < n; i++) this.em(-L / 2 + p * (i + 0.5), h - p / 2 - 0.01, 0, () => this.arquivolta(p - lc, lc, prof, tipo, mat, 8));
  }
  // ---------- entorno ----------
  arvore(x, z, h = 7, y = 0) { this.cil(x, y, z, h * 0.025, h * 0.02, h * 0.5, 'tronco', 6); this.esfera(x, y + h * 0.66, z, [h * 0.27, h * 0.33, h * 0.27], 'folha', 12); }
  pessoa(x, z, y = 0) { this.cil(x, y, z, 0.2, 0.26, 1.42, 'gente', 8); this.esfera(x, y + 1.58, z, 0.16, 'gente', 8); }
  gente(lis, y = 0) { lis.forEach(([x, z]) => this.pessoa(x, z, y)); }
  chao(w, d, e = 1.2, mat = 'chao') { this.parte('chao', () => this.caixa(0, -e, 0, w, e, d, mat)); }
  // ---------- resultado ----------
  montar() {
    const r = [];
    for (const [k, gs] of this.baldes) { const [parte, mat] = k.split('|'); r.push({ parte, mat, geo: mergeGeometries(gs) }); }
    this.cache.clear(); return r;
  }
}
