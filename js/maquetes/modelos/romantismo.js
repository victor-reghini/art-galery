import { espaco, lista, TAU } from '../kit.js';
const { PI, sin, cos, max, min, hypot, abs } = Math;

export const neuschwanstein = {
  cores: { pedra: '#ece6da', detalhe: '#dcd2bf', telhado: '#5a6b80', cor1: '#b5634a', chao: '#8f8d7d', cor2: '#7f8a66', vidro: '#54708a' },
  vista: { az: 38, el: 14 }, corte: { eixo: 'z', em: -24 }, vistaCorte: { az: 14, el: 8 }, planta: 22, sol: [-0.3, 0.7, 0.75],
  construir(k) {
    // rochedo: campo de alturas com patamar no topo
    const rng = (x, z) => sin(x * 0.31 + z * 0.17) * 1.6 + sin(x * 0.13 - z * 0.27 + 2) * 2.4 + sin(x * 0.61 + z * 0.53) * 0.8;
    k.parte('rochedo', () => {
      const alt = (x, z) => { const d = max(abs(x - 2 - z * 0.04) / 25, abs(z + 2) / 56), t = min(max((d - 0.72) / 0.5, 0), 1); return 18 - 22 * t ** 0.8 + (d > 0.76 ? rng(x, z) * min((d - 0.76) * 6, 1) : 0); };
      k.campo(92, 150, 46, 70, () => -8, (x, z) => max(alt(x, z), -5 + rng(x, z) * 0.5), 'chao');
      const pts = lista(70, i => { const a = i * 2.399, r = 34 + (i % 9) * 1.4; return [cos(a) * r * 1.0, sin(a) * (r + 24)]; }); pts.forEach(([x, z], i) => { if (abs(x) < 45 && abs(z) < 74) { const y = max(alt(x, z), -5 + rng(x, z) * 0.5), h = 5 + (i % 4) * 1.6; k.cil(x, y - 0.5, z, 0.2, 0.2, 1.6, 'tronco', 5); k.cone(x, y + 0.8, z, h * 0.26, h, 'folha', 7); } });
    });
    const y0 = 18, jan = (L, h, n, m, o = {}) => { const v = []; for (let j = 0; j < m; j++) espaco(n, -L / 2 + L / n / 2 + 0.3, L / 2 - L / n / 2 - 0.3).forEach(x => v.push({ x, y: (h / m) * j + h / m * 0.25, w: o.w || 1.5, h: (h / m) * 0.52, vidro: 1 })); return v; };
    const redonda = (x, z, r, h, hc, o = {}) => k.em(x, o.y ?? y0, z, () => { k.tubo(r, r - 0.7, h, o.mat || 'pedra', 28); k.em(0, h, 0, () => { k.tubo(r + 0.6, r - 0.7, 0.8, 'detalhe', 28); k.tubo(r + 0.5, r + 0.1, 2, 'detalhe', 28); }); for (let i = 0; i < 6; i++) k.em(0, 0, 0, () => k.caixa(0, h * (0.15 + i * 0.13), r - 0.2, 0.7, 1.5, 0.5, 'vidro'), (o.a || 0.7) + i * 0.5); k.em(0, h + 1.2, 0, () => { k.tubo(r * 0.86, r * 0.86 - 0.5, 2.4, o.mat || 'pedra', 24); k.cone(0, 2.4, 0, r * 1.12, hc, 'telhado', 28); k.esfera(0, 2.4 + hc, 0, 0.35, 'ouro', 8); k.caixa(0, 2.4 + hc, 0, 0.14, 1.8, 0.14, 'ouro'); }); });
    k.parte('portaria', () => k.em(2, y0, 42, () => {
      k.parede(20, 13, 1.4, [{ x: 0, w: 4, h: 6.4, moldura: 0.7 }, ...[-6.4, 6.4].flatMap(x => [2, 8].map(y => ({ x, y, w: 1.6, h: 3, vidro: 1 }))), { x: 0, y: 8.4, w: 3, h: 3, vidro: 1 }], 'cor1'); k.caixa(-9.4, 0, -6, 1.2, 13, 11, 'cor1'); k.caixa(9.4, 0, -6, 1.2, 13, 11, 'cor1'); k.em(0, 0, -11.6, () => k.parede(20, 13, 1.2, [{ x: 0, w: 4, h: 6.4 }, ...[-6.4, 6.4].map(x => ({ x, y: 7, w: 1.6, h: 3, vidro: 1 }))], 'cor1'));
      k.em(0, 13, -6, () => { k.duasAguas(13.6, 6, 14, 'telhado', 0.4); }, PI / 2); k.em(0, 13, 0.2, () => k.placa([[-6, 0], [6, 0], [6, 1.4], [4.6, 1.4], [4.6, 3.2], [3.2, 3.2], [3.2, 5], [1.8, 5], [1.8, 7], [-1.8, 7], [-1.8, 5], [-3.2, 5], [-3.2, 3.2], [-4.6, 3.2], [-4.6, 1.4], [-6, 1.4]], null, 1.2, 'detalhe'));
    }));
    k.parte('portaria', () => { redonda(-9.6, 42, 3, 17, 8, { mat: 'cor1', a: -1 }); redonda(13.6, 42, 3, 17, 8, { mat: 'cor1', a: -0.6 }); });
    k.parte('torreQuadrada', () => k.em(-9, y0, 20, () => { k.gira(4, () => { k.em(0, 0, 4, () => k.parede(8.8, 30, 0.9, [6, 13, 20].map(y => ({ x: 0, y, w: 1.6, h: 3, vidro: 1 })))); k.em(0, 30, 4.8, () => { k.caixa(0, 0, 0, 10.8, 2.4, 1, 'detalhe'); espaco(5, -4.4, 4.4).forEach(x => k.caixa(x, 2.4, 0, 1.2, 1.3, 1, 'detalhe')); }); }); k.caixa(0, 29, 0, 9.6, 1, 9.6, 'detalhe'); k.em(0, 0, 0, () => {}); }));
    k.parte('torreQuadrada', () => redonda(-9, 20, 2.7, 8, 7, { y: y0 + 30 }));
    k.parte('ala', () => { k.em(-10.4, y0, 31.6, () => { k.em(3.4, 0, 0, () => k.parede(13, 10, 0.8, espaco(5, -5, 5).map(x => ({ x, y: 1, w: 1.8, h: 4.4 })).concat(espaco(5, -5, 5).map(x => ({ x, y: 6.6, w: 1.2, h: 2, vidro: 1 })))), PI / 2); k.caixa(-3, 0, 0, 0.8, 10, 13); k.em(0, 10, 0, () => k.duasAguas(8, 3.6, 13.6, 'telhado', 0.3)); });
      k.em(-10.4, y0, 2, () => { k.em(3.6, 0, 0, () => k.parede(27, 18, 0.8, jan(27, 18, 7, 3)), PI / 2); k.em(-3.4, 0, 0, () => k.parede(27, 18, 0.8, jan(27, 18, 7, 3)), PI / 2); k.em(0, 18, 0, () => k.duasAguas(9, 5, 27, 'telhado', 0.3)); });
      k.em(16, y0, 8, () => { k.em(-3.6, 0, 0, () => k.parede(30, 13, 0.8, jan(30, 13, 8, 2)), PI / 2); k.em(3.6, 0, 0, () => k.parede(30, 13, 0.8, jan(30, 13, 8, 2)), PI / 2); k.em(0, 0, 15, () => k.placa([[-4, 0], [4, 0], [4, 13], [0, 18], [-4, 13]], null, 0.8, 'pedra')); k.em(0, 13, 0, () => k.duasAguas(9, 5, 30.6, 'telhado', 0.3)); }); });
    k.parte('palas', () => k.em(2, y0, -26, () => {
      const L = 46, W = 21, H = 31; // cume no eixo x
      for (const s of [-1, 1]) k.em(0, 0, (s * W) / 2, () => k.parede(L - 8, H, 1.2, jan(L - 8, H, 10, 5, { w: 1.7 })));
      for (const s of [-1, 1]) k.em(s * (L / 2 - 4), 0, 0, () => { k.parede(0, 0, 1.2, [...jan(W - 3, H, 4, 5, { w: 1.7 }), { x: 0, y: H + 3, w: 2, h: 4, vidro: 1 }], 'pedra', [[-W / 2 - 0.6, 0], [W / 2 + 0.6, 0], [W / 2 + 0.6, H], [0, H + 15], [-W / 2 - 0.6, H]]); }, PI / 2);
      k.em(0, H, 0, () => k.duasAguas(W + 2.4, 15, L - 8.6, 'telhado', 0.5), PI / 2);
      for (const y of [6.2, 12.4, 18.6, 24.8]) k.caixa(0, y - 0.3, 0, L - 9, 0.6, W - 0.6, 'detalhe'); espaco(3, -8, 8).forEach(x => k.caixa(x, 0, 0, 0.7, 24.8, W - 1, 'detalhe'));
      for (const z of [-W / 2, W / 2]) for (const x of [-12, -4, 4, 12]) k.em(x, H + 2.4, z * 0.8, () => { k.caixa(0, 0, 0, 1.8, 2.6, 2.4, 'pedra'); k.piramide(0, 2.6, 0, 2.2, 2.8, 2.6, 'telhado'); });
      k.em(-19, 0, 0, () => { for (const y of [13, 19]) { k.caixa(-2, y, 0, 4, 0.6, 9, 'detalhe'); espaco(4, -3.8, 3.8).forEach(z => k.coluna(-3.6, y + 0.6, z, 4.6, 0.3, 'cubica', 'detalhe', { lisa: 1, seg: 10 })); } k.caixa(-2, 24.6, 0, 4.2, 0.7, 9.4, 'detalhe'); });
    }));
    k.parte('salaTrono', () => k.em(-8.6, y0 + 19.2, -26, () => { k.em(0, 0, 0, () => { for (const z of [-6, 6]) espaco(5, -5, 5).forEach(x => k.coluna(x, 0, z * 0.9, 5, 0.34, 'corintia', 'cor1', { lisa: 1, seg: 10 })); k.em(0, 5.6, 0, () => k.arquivolta(10.4, 0.5, 12, 'pleno', 'ouro', 20), PI / 2); k.em(-6.4, 0, 0, () => { for (let i = 0; i < 4; i++) k.caixa(0.6 - i * 0.4, i * 0.3, 0, 2.6 - i * 0.6, 0.3, 5 - i * 0.8, 'detalhe'); }); k.em(0, 3.4, 0, () => k.anel(1.3, 0.2, 0.3, 'ouro', 20), 0, 1, PI / 2); }); }));
    k.parte('torreNorte', () => { redonda(-9.4, -13.6, 3.6, 48, 11, { a: -1.6 }); k.em(-5.2, y0, -13.4, () => { k.tubo(1.7, 1.2, 54, 'pedra', 18); k.cone(0, 54, 0, 2.1, 6, 'telhado', 18); }); });
    k.parte('torreSul', () => { redonda(20.4, -15.4, 2.5, 36, 8, { a: 0.4 }); redonda(20.4, -36.6, 2.5, 36, 8, { a: 1.2 }); redonda(-16.4, -36.6, 2.1, 34, 7, { a: 2 }); });
  },
};

export const elizabeth = {
  cores: { pedra: '#d9bd84', detalhe: '#e9d3a2', telhado: '#5c6358', vidro: '#f7f2e4', cor1: '#2f5d86', chao: '#bfb7a3' },
  vista: { az: 30, el: 8 }, corte: { eixo: 'z', em: 0 }, vistaCorte: { az: 14, el: 6 }, planta: 5,
  construir(k) {
    k.chao(42, 34, 1.6);
    const l = 12, H = 55;
    k.parte('fuste', () => {
      k.gira(4, () => { k.em(0, 0, l / 2 - 0.9, () => k.parede(l, H, 1.8, [9, 17, 25, 33, 41].flatMap(y => [-2.9, 0, 2.9].map(x => ({ x, y, w: 0.8, h: 5, t: 'ogival' }))).concat([{ x: 0, y: 0.6, w: 1.8, h: 3.6, t: 'ogival' }]))); espaco(7, -4.6, 4.6).forEach(x => k.caixa(x, 6, l / 2 + 0.1, 0.32, H - 7, 0.4, 'detalhe')); for (const y of [6, 14.6, 22.6, 30.6, 38.6, 47.4]) k.caixa(0, y, l / 2 + 0.1, l, 0.7, 0.5, 'detalhe'); });
      k.gira(4, () => k.em(l / 2 - 0.2, 0, l / 2 - 0.2, () => { k.cil(0, 0, 0, 1.25, 1.25, H + 16, 'detalhe', 8); })); k.caixa(0, 0, 0, l + 2, 1.4, l + 2, 'detalhe');
    });
    k.parte('escada', () => { const n = 292; for (let i = 0; i < n; i++) { const p = i % 40, lado = Math.floor(p / 10), t = (p % 10) / 10; k.em(0, 0, 0, () => k.caixa(-2.9 + t * 5.2, 1.4 + i * 0.183, 3.4, 0.75, 0.28, 1.4, 'pedra'), (lado * PI) / 2); } });
    k.parte('mecanismo', () => { k.caixa(0, 53.6, 0, l - 1.6, 0.8, l - 1.6, 'detalhe'); k.em(0, 48, 0, () => { k.caixa(0, 0, 0, 4.8, 0.9, 1.9, 'cor1'); for (const x of [-1.6, 0, 1.6]) k.em(x, 1.9, 0, () => k.anel(0.8, 0.2, 0.2, 'ouro', 18)); }); k.caixa(0, 47.2, 0, l - 1.6, 0.8, l - 1.6, 'detalhe'); k.cil(0, 27, 0, 0.06, 0.06, 21, 'cor1', 6); k.cil(0, 26, 0, 0.34, 0.34, 1, 'cor1', 12); });
    k.parte('mostradores', () => k.em(0, H, 0, () => { k.gira(4, () => k.em(0, 0, l / 2, () => {
      k.parede(l + 1, 11, 1.4, [{ x: 0, y: 2, w: 7, h: 7, t: 'circulo' }], 'detalhe'); k.em(0, 5.5, 0.4, () => { k.em(0, 0, 0, () => k.cil(0, -0.15, 0, 3.5, 3.5, 0.3, 'vidro', 40), 0, 1, PI / 2); k.anel(3.65, 0.5, 1.2, 'ouro', 44); k.anel(2.7, 0.1, 0.5, 'cor1', 40); for (let i = 0; i < 12; i++) k.em(0, 0, 0.22, () => k.caixa(0, 2.45, 0, i % 3 ? 0.16 : 0.3, 0.6, 0.14, 'cor1'), 0, 1, 0, (TAU * i) / 12); k.em(0, 0, 0.36, () => k.caixa(0, -0.5, 0, 0.26, 2.6, 0.12, 'cor1'), 0, 1, 0, 1.05); k.em(0, 0, 0.46, () => k.caixa(0, -0.7, 0, 0.18, 3.8, 0.12, 'cor1'), 0, 1, 0, 0); });
      for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) k.em(a * 3.3, 5.5 + b * 3.3, 0.8, () => k.anel(0.5, 0.14, 0.2, 'ouro', 10)); k.caixa(0, 0.2, 0.9, l + 1.6, 0.9, 1, 'ouro'); k.caixa(0, 10.4, 0.6, l + 2, 1, 1.8, 'detalhe');
    })); k.caixa(0, 0, 0, l, 0.6, l, 'detalhe'); }));
    k.parte('sinos', () => k.em(0, H + 11, 0, () => {
      k.caixa(0, -0.4, 0, l + 1, 0.6, l + 1, 'detalhe'); k.gira(4, () => k.em(0, 0, l / 2 - 0.2, () => { k.arcada(l, 6.4, 7, 0.9, 'detalhe', 'ogival', { lc: 0.4 }); k.caixa(0, 6.3, 0, l + 0.8, 0.9, 1.4, 'detalhe'); }));
      k.cil(0, 1.9, 0, 1.4, 0.7, 2.3, 'ouro', 24); k.cil(0, 4.2, 0, 0.7, 0.2, 0.5, 'ouro', 20); k.caixa(0, 4.6, 0, 9, 0.7, 0.8, 'cor1'); for (const [x, z] of [[-3.4, -3], [3.4, -3], [-3.4, 3], [3.4, 3]]) k.cil(x, 2.6, z, 0.7, 0.32, 1.2, 'ouro', 16);
      k.gira(4, () => k.em(l / 2 - 0.2, 0, l / 2 - 0.2, () => { k.cil(0, 5, 0, 1.1, 1.1, 3, 'detalhe', 8); k.cone(0, 8, 0, 1.2, 4.6, 'telhado', 8); }));
    }));
    k.parte('telhado', () => k.em(0, H + 18.2, 0, () => {
      const tr = (a, b, h) => k.revolucao([[a, 0], [b, h], [max(b - 0.6, 0), h], [a - 0.9, 0]], 4, PI / 4, TAU, 'telhado', null, 0.01); const q = Math.SQRT2 / 2;
      tr(12 * q, 7 * q, 8.4); k.gira(4, () => { for (const [x, y, z] of [[-2.6, 1.4, 4.9], [0, 1.4, 4.9], [2.6, 1.4, 4.9], [-1.3, 4.6, 3.9], [1.3, 4.6, 3.9]]) k.em(x, y, z, () => { k.caixa(0, 0, 0, 1.2, 1.4, 1.4, 'telhado'); k.em(0, 1.4, 0, () => k.duasAguas(1.5, 1, 1.6, 'ouro', 0)); }); });
      k.em(0, 8.4, 0, () => { k.caixa(0, 0, 0, 7.6, 0.6, 7.6, 'ouro'); k.gira(4, () => k.em(0, 0.6, 3.1, () => k.arcada(6.4, 3.4, 5, 0.5, 'ouro', 'ogival', { lc: 0.3 }))); k.caixa(0, 4, 0, 7.2, 0.5, 7.2, 'ouro'); k.piramide(0, 4.4, 0, 6.8, 6.8, 12, 'telhado'); k.esfera(0, 16.4, 0, 0.5, 'ouro'); k.caixa(0, 16.4, 0, 0.16, 3, 0.16, 'ouro'); });
    }));
    k.parte('palacio', () => k.em(-13.4, 0, -1, () => { for (const s of [-1, 1]) k.em(0, 0, s * 5, () => { k.parede(15, 17, 1, espaco(5, -5.6, 5.6).flatMap(x => [1.4, 6.6, 11.6].map(y => ({ x, y, w: 1.5, h: 3.4, t: 'abatido', vidro: 'cor1', mont: 2, oculo: false })))); espaco(6, -7, 7).forEach(x => { k.caixa(x, 0, s * 0.7, 0.8, 18, 0.7, 'detalhe'); k.pinaculo(x, 18, s * 0.7, 0.6, 3.4, 'detalhe'); }); k.caixa(0, 16.4, s * 0.4, 15, 1.4, 0.8, 'detalhe'); }); k.caixa(-7, 0, 0, 1, 17, 9.6); for (const y of [5.8, 11]) k.caixa(0, y, 0, 14.6, 0.5, 9.4, 'detalhe'); k.em(0, 17, 0, () => k.duasAguas(10.4, 5, 14.8, 'telhado', 0.4), PI / 2); }));
    k.parte('gente', () => k.gente([[4, 12], [5, 12.6], [-8, 11], [14, 6], [15, -6]]));
  },
};
