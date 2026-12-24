import { espaco, lista, TAU } from '../kit.js';
const { PI, sin, cos, sqrt, max } = Math;

export const partenon = {
  cores: { pedra: '#ece4d3', detalhe: '#f5efe2', telhado: '#c9b79a', cor2: '#4c6f94', cor1: '#a8412f', chao: '#c9bda4' },
  vista: { az: 34, el: 16, zoom: 1.12 }, corte: { eixo: 'x', em: 0 }, planta: 6, plantaAz: 90, plantaZoom: 1.25,
  construir(k) {
    const W = 30.9, L = 69.5, H = 10.43, r = 0.95;
    k.chao(56, 96, 1.6);
    k.parte('estilobata', () => { for (let i = 0; i < 3; i++) k.caixa(0, i * 0.55, 0, W + 2.8 - i * 1.4, 0.55, L + 2.8 - i * 1.4); });
    const y0 = 1.65, xs = espaco(8, -W / 2 + 1.15, W / 2 - 1.15), zs = espaco(17, -L / 2 + 1.15, L / 2 - 1.15);
    k.parte('peristilo', () => {
      for (const z of [zs[0], zs[16]]) xs.forEach(x => k.coluna(x, y0, z, H, r, 'dorica'));
      for (const x of [xs[0], xs[7]]) zs.slice(1, -1).forEach(z => k.coluna(x, y0, z, H, r, 'dorica'));
    });
    const y1 = y0 + H;
    k.parte('entablamento', () => {
      const anel = (y, h, e, off = 0) => { for (const s of [-1, 1]) { k.caixa(s * (W / 2 - 1.15), y, 0, e, h, L - 1.1 + off); k.caixa(0, y, s * (L / 2 - 1.15), W - 1.1 + off, h, e); } };
      anel(y1, 1.35, 1.8, 0.6); anel(y1 + 1.35, 1.35, 1.6, 0.4); anel(y1 + 2.7, 0.6, 2.9, 1.8);
    });
    k.parte('triglifos', () => {
      const y = y1 + 1.4, tri = (x, z, ry) => k.em(x, y, z, () => { for (const d of [-0.28, 0, 0.28]) k.caixa(d, 0, 0, 0.18, 1.25, 0.22, 'cor2'); }, ry);
      for (const s of [-1, 1]) { espaco(15, -W / 2 + 1.1, W / 2 - 1.1).forEach(x => tri(x, s * (L / 2 - 0.3), 0)); espaco(33, -L / 2 + 1.1, L / 2 - 1.1).forEach(z => tri(s * (W / 2 - 0.3), z, PI / 2)); }
    });
    const y2 = y1 + 3.3;
    k.parte('frontao', () => {
      for (const s of [-1, 1]) k.em(0, y2, s * (L / 2 - 1.1), () => {
        k.frontao(W + 0.6, 4, 1.4);
        [[0, 3], [-2.6, 2.6], [2.6, 2.6], [-5, 2], [5, 2], [-7.4, 1.4], [7.4, 1.4], [-9.6, 0.9], [9.6, 0.9]].forEach(([x, h]) => k.estatua(x, 0, s * 1, h, 'detalhe'));
        for (const x of [-W / 2, 0, W / 2]) k.cone(x, x ? 0.5 : 4.3, 0, 0.45, 1.5, 'detalhe', 6);
      });
    });
    k.parte('telhado', () => k.em(0, y2, 0, () => k.duasAguas(W + 1.6, 4.1, L - 3.6, 'telhado', 0.4)));
    k.parte('cela', () => {
      const h = H + 1.4, w = 21.7, a = 24.5, b = -24.5, d = -10.5, e = 1.2;
      for (const s of [-1, 1]) k.caixa(s * (w / 2 - e / 2), y0, 0, e, h, a - b);
      k.em(0, y0, a - e / 2, () => k.parede(w, h, e, [{ x: 0, w: 4.9, h: 9.2, t: 'reto' }]));
      k.em(0, y0, b + e / 2, () => k.parede(w, h, e, [{ x: 0, w: 4.9, h: 9.2, t: 'reto' }]));
      k.caixa(0, y0, d, w - 1, h, e);
      for (const s of [-1, 1]) espaco(6, -w / 2 + 0.9, w / 2 - 0.9).forEach(x => k.coluna(x, y0, s * 28.6, H, 0.82, 'dorica'));
      for (const s of [-1, 1]) k.caixa(0, y0 + H, s * 28.6, w, 1.4, 1.7);
      k.caixa(0, y0 + h, 0, w + 0.4, 0.5, 58);
    });
    k.parte('colunata', () => {
      const anda = (y, h, r) => { for (const s of [-1, 1]) espaco(10, -7.5, 20).forEach(z => k.coluna(s * 5.1, y, z, h, r, 'dorica')); [-2.55, 0, 2.55].forEach(x => k.coluna(x, y, -7.5, h, r, 'dorica')); };
      anda(y0, 6.2, 0.55); for (const s of [-1, 1]) k.caixa(s * 5.1, y0 + 6.2, 6.25, 1.2, 0.6, 28.6); k.caixa(0, y0 + 6.2, -7.5, 10, 0.6, 1.2); anda(y0 + 6.8, 4.1, 0.4);
      for (const sx of [-1, 1]) for (const z of [-14, -19.5]) k.coluna(sx * 4, y0, z, H + 0.9, 0.7, 'jonica');
    });
    k.parte('atena', () => {
      k.caixa(0, y0, -2, 8, 0.9, 4, 'madeira');
      k.em(0, y0 + 0.9, -2, () => {
        k.cil(0, 0, 0, 1.5, 0.95, 6.4, 'ouro', 14); k.cil(0, 6.4, 0, 1, 1.15, 2, 'ouro', 14); k.cil(0, 8.4, 0, 0.42, 0.42, 0.6, 'detalhe', 10); k.esfera(0, 9.4, 0, 0.66, 'detalhe'); k.esfera(0, 9.85, 0, [0.76, 0.7, 0.86], 'ouro');
        k.placa([[-0.5, 0], [0.5, 0], [0, 1.1]], null, 0.2, 'ouro'); k.cil(2.3, 0, 0.6, 1.9, 1.9, 0.01, 'ouro');
        k.em(2.2, 1.9, 0.8, () => k.cil(0, -0.15, 0, 1.8, 1.8, 0.3, 'ouro', 28), 0, 1, PI / 2); k.cil(-2.3, 0, 0.8, 0.4, 0.34, 4.6, 'detalhe', 12); k.estatua(-2.3, 4.6, 0.8, 1.8, 'ouro'); k.caixa(-1.5, 5.6, 0.6, 1.8, 0.45, 0.45, 'detalhe'); k.cil(3.2, 0, -0.4, 0.07, 0.07, 10.4, 'ouro', 6);
      });
    });
    k.parte('gente', () => k.gente([[4, 38], [5.2, 38.6], [-10, 41], [-11, 40.2], [19, 30], [20, 12], [1, 27], [-22, -20]]));
  },
};

export const panteao = {
  cores: { pedra: '#d9c7ad', detalhe: '#ece0cb', telhado: '#a99f8f', cor1: '#a9705a', chao: '#c4b79f' },
  vista: { az: 30, el: 22, zoom: 1.14 }, corte: { eixo: 'x', em: 0 }, vistaCorte: { az: 74, el: 9, zoom: 1.16 }, planta: 5, plantaZoom: 1.05,
  construir(k) {
    const R = 21.65, E = 6.2, Re = R + E, y0 = 1.2;
    k.chao(78, 104, 2);
    k.parte('piso', () => { k.cil(0, 0, 0, Re + 0.4, Re + 0.4, y0, 'pedra', 64); k.caixa(0, 0, 34, 35, y0, 22); k.escada(0, 0, 45, 35, 3, 1.1, 0.4); });
    k.parte('rotunda', () => {
      // parede de 6 m aliviada por 7 nichos + porta: segmentos cheios entre os vãos
      const n = 8, vao = 0.42, passo = TAU / n;
      for (let i = 0; i < n; i++) k.tubo(Re, R, R * 0.62, 'pedra', 8, passo * i + vao / 2, passo - vao);
      for (let i = 1; i < n; i++) k.tubo(Re, R + 4.4, R * 0.62, 'pedra', 6, passo * i - vao / 2 - 0.001, vao + 0.002);
      k.em(0, y0 + R * 0.62, 0, () => {}, 0); k.em(0, R * 0.62, 0, () => k.tubo(Re, R, R * 0.38 + y0, 'pedra', 64));
      k.em(0, R + y0, 0, () => k.tubo(Re, Re - 1.8, 8.4, 'pedra', 64));
      for (const y of [12.6, 21.6, 30.6]) k.em(0, y, 0, () => k.tubo(Re + 0.7, Re - 0.4, 0.8, 'detalhe', 64));
      k.em(0, 12.9, 0, () => k.tubo(R + 0.3, R - 0.7, 0.9, 'detalhe', 64)); k.em(0, 21.9, 0, () => k.tubo(R + 0.3, R - 0.6, 0.8, 'detalhe', 64));
    });
    k.parte('nichos', () => k.gira(8, i => { if (i) for (const s of [-1, 1]) k.em(0, 0, 0, () => k.coluna(0, y0, R + 0.3, 11.6, 0.55, 'corintia', 'cor1', { lisa: 1 }), s * 0.085); }));
    k.parte('cupula', () => k.em(0, y0 + R, 0, () => {
      const n = 26, oc = 4.45, am = Math.acos(oc / R), int = lista(n + 1, i => { const a = (am * i) / n; return [R * cos(a), R * sin(a)]; }).reverse();
      const ext = [[Re - 1.8, 0], [Re - 1.8, 7.6]]; for (let i = 0; i < 7; i++) { const r0 = Re - 2.2 - i * 1.25, y = 8.6 + i * 1.15; ext.push([r0, y - (i ? 0 : 1)], [r0, y + 0.9]); }
      for (let i = 0; i <= 8; i++) { const u = i / 8; ext.push([16.6 - (16.6 - oc) * u, 16.6 + 6.35 * sin((u * PI) / 2)]); }
      k.revolucao([[R, 0], ...ext, ...int.slice(0, -1)], 72, 0, TAU, 'telhado', null, 0.3);
    }));
    k.parte('caixotoes', () => k.em(0, y0 + R, 0, () => {
      const faixa = (a, l, prof) => { const p = (q, r) => [(R - r) * cos(q), (R - r) * sin(q)]; return [p(a - l, -0.1), p(a + l, -0.1), p(a + l, prof), p(a - l, prof)]; };
      const an = lista(6, i => 0.1 + i * 0.195); an.forEach(a => k.revolucao(faixa(a, 0.022, 0.75), 72, 0, TAU, 'detalhe', null, 0.3));
      const n = 12, a0 = 0.1, a1 = an[5], P = lista(n + 1, i => { const a = a0 + ((a1 - a0) * i) / n; return a; });
      const pts = [...P.map(a => [(R + 0.1) * cos(a), (R + 0.1) * sin(a)]), ...P.slice().reverse().map(a => [(R - 0.75) * cos(a), (R - 0.75) * sin(a)])];
      k.gira(28, () => k.em(0, 0, 0, () => k.placa(pts, null, 0.75, 'detalhe', 'cxt'), 0));
    }));
    k.parte('oculo', () => k.em(0, y0 + R + 21.2, 0, () => k.tubo(5.3, 4.45, 1.9, 'ouro', 40)));
    k.parte('esfera', () => k.esfera(0, y0 + R, 0, R - 0.2, 'fantasma', 48));
    k.parte('portico', () => {
      const xs = espaco(8, -15.4, 15.4), h = 14.1;
      xs.forEach(x => k.coluna(x, y0, 43.4, h, 0.74, 'corintia', 'pedra', { lisa: 1 }));
      for (const z of [38.6, 33.8]) [0, 2, 5, 7].forEach(i => k.coluna(xs[i], y0, z, h, 0.74, 'corintia', 'cor1', { lisa: 1 }));
      k.caixa(0, y0 + h, 43.4, 33.2, 2.6, 1.8); for (const i of [0, 2, 5, 7]) k.caixa(xs[i], y0 + h, 36, 1.6, 2.6, 15);
      k.em(0, y0 + h + 3, 43.5, () => k.frontao(34, 8.2, 1.6)); k.em(0, y0 + h + 2.6, 35.6, () => k.duasAguas(34.4, 8.6, 16, 'telhado', 0.5));
    });
    k.parte('bloco', () => { for (const s of [-1, 1]) k.caixa(s * 11.4, y0, 25.6, 11.4, 21.5, 6.4); k.caixa(0, y0 + 13.6, 25.6, 12, 7.9, 6.4); k.em(0, y0 + 21.5, 27.6, () => k.frontao(34.2, 7.6, 1.2)); });
    k.parte('gente', () => k.gente([[0, 6], [2, 5], [-7, -4], [4, 48], [-6, 50], [9, 40], [22, 42]], y0 * 0.0));
  },
};
