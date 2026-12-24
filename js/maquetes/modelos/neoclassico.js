import { espaco, lista, TAU } from '../kit.js';
const { PI, sin, cos, SQRT2 } = Math;

export const pantheonParis = {
  cores: { pedra: '#e2d7c1', detalhe: '#f1e9d8', telhado: '#8b949a', chao: '#c4bca9', cor1: '#b98f5d' },
  vista: { az: 30, el: 15 }, corte: { eixo: 'x', em: 0 }, planta: 5,
  construir(k) {
    k.chao(104, 140, 2);
    const a = 16.5, H = 24, B = 42, F = 40; // meia-largura dos braços; braços laterais; frente/fundo
    k.parte('podio', () => { k.caixa(0, 0, 0, 2 * B + 2, 1.6, 2 * a + 2, 'detalhe'); k.caixa(0, 0, 0, 2 * a + 2, 1.6, 2 * F + 2, 'detalhe'); k.caixa(0, 0, 47, 40, 1.6, 15, 'detalhe'); k.escada(0, 0, 60.4, 40, 11, 0.55, 0.145, 'detalhe'); });
    k.parte('paredes', () => k.em(0, 1.6, 0, () => {
      const fr = (L) => { k.caixa(0, H - 4.6, 1, L, 0.8, 0.8, 'detalhe'); k.caixa(0, H - 1, 1.2, L + 1, 1.2, 1.4, 'detalhe'); k.em(0, H - 6.6, 1, () => { const n = Math.round(L / 2.2); for (let i = 0; i < n; i++) k.em(-L / 2 + (L * (i + 0.5)) / n, 1.4, 0, () => k.anel(0.7, 0.24, 0.3, 'detalhe', 10)); }); };
      k.gira(4, i => { const L = i % 2 ? B : F, ab = i === 0; k.em(0, 0, L, () => { k.parede(2 * a, H, 1.8, ab ? [{ x: 0, w: 4.6, h: 9, t: 'reto', moldura: 1 }, ...[-9, 9].map(x => ({ x, w: 3, h: 6, t: 'reto', moldura: 1 }))] : []); if (!ab) fr(2 * a); }); for (const s of [-1, 1]) k.em(s * a, 0, (L + a) / 2, () => { k.parede(L - a, H, 1.8); fr(L - a); }, (s * PI) / 2); });
    }));
    k.parte('colunasInternas', () => k.em(0, 1.6, 0, () => k.gira(4, i => { const L = i % 2 ? B : F; k.espelha(() => { espaco(5, a + 1, L - 3).forEach(z => k.coluna(8.6, 0, z, 12.4, 0.62, 'corintia', 'pedra', { lisa: 1, seg: 14 })); k.caixa(8.6, 12.4, (L + a) / 2, 1.6, 2, L - a + 1, 'detalhe'); }); })));
    k.parte('abobadas', () => k.em(0, 16, 0, () => k.gira(4, i => { const L = i % 2 ? B : F, d = (L - a) / 2; for (const j of [0, 1]) k.em(0, 0, a + d * (j + 0.5), () => k.cil(0, 0, 0, 0.01, 0.01, 0.01)); k.em(0, 0, (L + a) / 2, () => k.berco(16, L - a, 0.6, 'pleno', 'pedra')); })));
    k.parte('telhado', () => k.em(0, H + 1.6, 0, () => { k.gira(4, i => { const L = i % 2 ? B : F; k.em(0, 0, (L + a) / 2, () => k.duasAguas(2 * a, 4, L - a, 'telhado', 0.5)); }); }));
    k.parte('pilares', () => { k.gira(4, () => { k.placa; k.em(0, 1.6, 0, () => { k.caixa(12.2, 0, 12.2, 7.6, H + 1, 7.6); k.em(0, 14.4, 12, () => k.arquivolta(16.4, 1.2, 6, 'pleno', 'detalhe', 20)); }); }); k.em(0, 1.6 + 14.4, 0, () => k.pendente(10.9, 1.4)); k.em(0, 26.4, 0, () => k.tubo(17 * SQRT2, 10.8, 4.6, 'pedra', 4, PI / 4)); });
    k.em(0, 31, 0, () => {
      k.parte('tambor', () => { k.tubo(17.4, 10.4, 2.4, 'detalhe', 64); k.em(0, 2.4, 0, () => { k.tubo(12.6, 10.4, 15, 'pedra', 64); k.gira(32, i => { k.coluna(0, 0, 16, 11.6, 0.62, 'corintia', 'detalhe', { lisa: 1, seg: 12 }); }); k.gira(16, i => { k.caixa(0, 3, 12.4, 2, 6.4, 0.8, 'vidro'); }, PI / 32); k.em(0, 11.6, 0, () => { k.tubo(17, 12.4, 1.8, 'detalhe', 64); }); k.em(0, 13.4, 0, () => k.tubo(16.9, 16.5, 1.4, 'detalhe', 64)); }); k.em(0, 17.4, 0, () => { k.tubo(13, 10.8, 5.6, 'pedra', 64); k.gira(16, () => k.em(0, 0.8, 12.9, () => k.caixa(0, 0, 0, 1.7, 3.4, 0.4, 'vidro')), PI / 16); k.em(0, 5, 0, () => k.tubo(13.6, 10.8, 0.8, 'detalhe', 64)); }); });
      const P = (r, h, oc) => lista(17, i => { const am = Math.acos(oc / r), t = (am * i) / 16; return [r * cos(t), h * sin(t)]; });
      k.parte('cupulaInterna', () => k.em(0, 15.4, 0, () => k.revolucao([...P(11.2, 10.4, 4.6), ...P(10.4, 9.6, 4.6).reverse()], 56, 0, TAU, 'detalhe', null, 0.4)));
      k.parte('cupulaMedia', () => k.em(0, 18.4, 0, () => { const q = (r, h) => lista(15, i => { const u = i / 14; return [2.2 + (r - 2.2) * Math.sqrt(1 - u ** 2.2) * (1 - 0.0 * u), h * u]; }); k.revolucao([...q(11.4, 21), ...q(10.7, 20.2).reverse()], 48, 0, TAU, 'cor1', null, 0.4); }));
      k.parte('cupulaExterna', () => k.em(0, 23.2, 0, () => { k.revolucao([...P(13.2, 16.6, 2.6), ...P(12.5, 15.9, 2.6).reverse()], 64, 0, TAU, 'telhado', null, 0.4); k.gira(16, () => k.em(0, 0, 0, () => k.placa([...P(13.5, 16.9, 2.7), ...P(12.9, 16.3, 2.7).reverse()], null, 0.6, 'telhado', 'nervpan'), -PI / 2), PI / 16); }));
      k.parte('lanterna', () => k.em(0, 39.4, 0, () => { k.cil(0, -1, 0, 3.6, 3.3, 1.4, 'detalhe', 24); k.tubo(2.2, 1.6, 6.4, 'pedra', 24); k.gira(8, () => k.coluna(0, 0.4, 2.7, 5, 0.26, 'toscana', 'detalhe', { lisa: 1, seg: 10 })); k.em(0, 5.4, 0, () => k.tubo(3.2, 1.6, 0.8, 'detalhe', 24)); k.em(0, 6.4, 0, () => k.cupula(2.5, 2.4, 0.4, { seg: 24 })); k.cruz(0, 8.8, 0, 3); }));
    });
    k.parte('portico', () => k.em(0, 1.6, 0, () => {
      const xs = espaco(6, -15.4, 15.4); xs.forEach(x => k.coluna(x, 0, 52.4, 18.6, 0.92, 'corintia')); xs.forEach((x, i) => (i === 0 || i === 5 ? 1 : 0) || k.coluna(x, 0, 47.6, 18.6, 0.92, 'corintia')); for (const x of [xs[0], xs[5], -19.4, 19.4]) k.coluna(x, 0, 46.4, 18.6, 0.92, 'corintia'); for (const x of [xs[0], xs[1], xs[4], xs[5]]) k.coluna(x, 0, 43, 18.6, 0.92, 'corintia');
      k.caixa(0, 18.6, 47, 34, 4.4, 13, 'detalhe'); k.caixa(0, 22.4, 47, 36, 1, 15, 'detalhe'); k.em(0, 24, 47.4, () => { k.frontao(35, 7, 13, 'pedra', 0.9); espaco(11, -10, 10).forEach((x, i) => k.estatua(x, 0, 7, 4.8 - Math.abs(i - 5) * 0.72, 'detalhe')); });
    }));
    k.parte('pendulo', () => { k.cil(0, 4.4, 0, 0.05, 0.05, 50, 'ouro', 6); k.esfera(0, 4, 0, 0.7, 'ouro'); k.em(0, 1.6, 0, () => k.tubo(3.4, 3, 0.7, 'cor1', 40)); });
    k.parte('gente', () => { k.gente([[4, 64], [-6, 66], [8, 63]]); k.gente([[4.4, 1], [-4.4, 2], [3, 24], [-2, 30]], 1.6); });
  },
};

export const brandemburgo = {
  cores: { pedra: '#d9c6a0', detalhe: '#e8d8b8', telhado: '#a8a08e', metal: '#5f9484', chao: '#bfb8a6' },
  vista: { az: 28, el: 12 }, corte: { eixo: 'z', em: 0 }, planta: 5, plantaAz: 0,
  construir(k) {
    k.chao(84, 44, 1.6);
    const H = 13.5, vaos = [-14.4, -8.4, -1.6, 0, 0], xs = [-13.6, -8, -2.9, 2.9, 8, 13.6];
    k.parte('base', () => { xs.forEach(x => k.caixa(x, 0, 0, 2.6, 0.5, 11.6, 'detalhe')); });
    k.parte('colunas', () => xs.forEach(x => { for (const z of [-4.6, 4.6]) k.coluna(x, 0.5, z, H - 0.5, 0.88, 'dorica', 'pedra'); }));
    k.parte('muros', () => xs.forEach(x => { k.caixa(x, 0.5, 0, 1.3, H - 0.5, 7.4); for (const s of [-1, 1]) { k.caixa(x + s * 0.68, 1.6, 0, 0.12, 5, 5, 'detalhe'); k.em(x + s * 0.7, 9.6, 0, () => k.anel(1, 0.24, 0.16, 'detalhe', 20), PI / 2); } }));
    k.parte('entablamento', () => {
      k.caixa(0, H, 0, 30.4, 1.5, 11.2); k.caixa(0, H + 1.5, 0, 30.2, 1.5, 11); k.caixa(0, H + 3, 0, 32, 0.7, 12.8, 'detalhe'); k.espelhaZ(() => { espaco(23, -14.6, 14.6).forEach(x => { for (const d of [-0.2, 0, 0.2]) k.caixa(x + d, H + 1.5, 5.6, 0.13, 1.4, 0.2, 'detalhe'); }); });
    });
    k.parte('atico', () => { k.caixa(0, H + 3.7, 0, 28.4, 3.2, 9.6); k.caixa(0, H + 6.9, 0, 29.2, 0.5, 10.4, 'detalhe'); k.espelhaZ(() => { k.caixa(0, H + 4.3, 4.9, 14, 2, 0.24, 'detalhe'); espaco(12, -6.2, 6.2).forEach(x => k.estatua(x, H + 4.3, 5.1, 1.9, 'detalhe')); }); k.caixa(0, H + 7.4, 0, 9.4, 1.4, 6.6, 'detalhe'); });
    k.parte('quadriga', () => k.em(0, H + 8.8, 0.4, () => {
      [-2.7, -0.95, 0.95, 2.7].forEach((x, i) => k.em(x, 0, 1.4 + (i % 3 ? 0.4 : 0), () => { k.esfera(0, 1.9, 0, [0.48, 0.62, 1.25], 'metal', 14); for (const [a, b] of [[-0.24, 0.9], [0.24, 0.8], [-0.24, -0.9], [0.24, -0.9]]) k.em(a, 0, b, () => k.cil(0, 0, 0, 0.1, 0.17, 1.6, 'metal', 8), 0, 1, a > 0 && b > 0 ? -0.5 : 0); k.em(0, 2.1, 1.05, () => { k.cil(0, 0, 0, 0.36, 0.22, 1.25, 'metal', 10); k.em(0, 1.2, 0.2, () => k.esfera(0, 0, 0, [0.18, 0.2, 0.5], 'metal', 10), 0, 1, 0.5); }, 0, 1, 0.35); k.em(0, 1.9, -1.25, () => k.cil(0, -1.1, 0, 0.06, 0.14, 1.2, 'metal', 6), 0, 1, 0.2); }));
      for (const s of [-1, 1]) k.em(s * 1, 0.85, -1.9, () => { k.em(0, 0, 0, () => k.anel(0.75, 0.16, 0.14, 'metal', 20), PI / 2); }); k.em(0, 0.6, -1.9, () => { k.tubo(1, 0.8, 1.4, 'metal', 16, -PI / 2 - 0.2, PI + 0.4); k.caixa(0, 0, 0, 1.8, 0.2, 1.7, 'metal'); });
      k.em(0, 0.8, -1.9, () => { k.cil(0, 0, 0, 0.55, 0.32, 3, 'metal', 12); k.esfera(0, 3.5, 0, 0.3, 'metal'); for (const s of [-1, 1]) k.em(s * 0.3, 2.4, -0.3, () => k.placa([[0, 0], [s * 1.5, 1.3], [s * 1.3, 2.2], [s * 0.2, 1.2]], null, 0.12, 'metal')); k.cil(0.8, 0.6, 0.6, 0.06, 0.06, 5, 'metal', 6); k.em(0.8, 5.4, 0.6, () => { k.anel(0.5, 0.14, 0.12, 'metal', 18); k.placa([[-0.8, 0.6], [0, 0.8], [0.8, 0.6], [0.3, 1.5], [0, 1.2], [-0.3, 1.5]], null, 0.12, 'metal'); }); });
    }));
    k.parte('casas', () => k.espelha(() => k.em(23.4, 0, 1.6, () => {
      k.caixa(0, 0, 0, 13.6, 0.7, 17, 'detalhe'); k.em(0, 0.7, 0, () => { for (const z of [-6.6, 6.6]) espaco(4, -5.1, 5.1).forEach(x => k.coluna(x, 0, z, 7, 0.46, 'dorica')); for (const x of [-5.1, 5.1]) espaco(5, -6.6, 6.6).slice(1, -1).forEach(z => k.coluna(x, 0, z, 7, 0.46, 'dorica')); k.em(0, 0, 0, () => { k.espelhaZ(() => k.em(0, 0, 4.6, () => k.parede(7.4, 7, 0.7, [{ x: 0, w: 1.6, h: 3.6, t: 'reto' }]))); k.espelha(() => k.em(3.4, 0, 0, () => k.parede(9.2, 7, 0.7, [-2.4, 2.4].map(x => ({ x, y: 1.6, w: 1.4, h: 3, t: 'reto', vidro: 1 }))), PI / 2)); }); k.caixa(0, 7, 0, 11.6, 1.9, 14.6); k.caixa(0, 8.9, 0, 12.6, 0.4, 15.6, 'detalhe'); k.em(0, 9.5, 0, () => { k.espelhaZ(() => k.em(0, 0, 7, () => k.frontao(12, 2.6, 0.8, 'pedra', 0.4))); k.duasAguas(12.2, 2.7, 13.6, 'telhado', 0.3); }); });
    }), 0));
    k.parte('casas', () => k.espelha(() => { k.caixa(16.6, 0, -1, 2, 6.4, 6); }));
    k.parte('gente', () => k.gente([[0, 10], [1.2, 11], [-5, 14], [8, 12], [-10, 0.4], [6, -9]]));
  },
};
