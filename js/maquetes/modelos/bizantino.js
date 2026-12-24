import { espaco, lista, TAU } from '../kit.js';
const { PI, sin, cos, sqrt } = Math;

export const santaSofia = {
  cores: { pedra: '#d8a88f', detalhe: '#eddcc6', telhado: '#8d9290', cor1: '#5d7a63', cor2: '#7a3b46', chao: '#c8bca6', ouro: '#d8a63a' },
  vista: { az: 42, el: 24, zoom: 1.2 }, corte: { eixo: 'x', em: 0 }, vistaCorte: { az: 80, el: 9, zoom: 1.2 }, planta: 5, plantaZoom: 1.1,
  construir(k) {
    const a = 15.6, H = 23.2; // meio-lado do quadrado central; nascença dos arcos
    k.chao(108, 124, 2);
    k.parte('piso', () => k.caixa(0, 0, 3, 74, 0.6, 92, 'detalhe'));
    // quatro grandes pilares e arcos
    k.parte('pilares', () => k.espelha(() => k.espelhaZ(() => { k.caixa(a + 3.4, 0.6, a + 2.2, 6.8, H + 9, 4.4); k.caixa(a + 13.2, 0.6, a + 2.2, 7, 30, 5); k.caixa(a + 8.4, 22, a + 2.2, 4, 4, 4.4); })));
    k.parte('arcos', () => k.em(0, H, 0, () => { for (let i = 0; i < 4; i++) k.em(0, 0, 0, () => k.em(0, 0, a + 1.1, () => k.arquivolta(2 * a, 2.1, 2.4, 'pleno', 'detalhe', 26)), (i * PI) / 2); }));
    k.parte('pendentes', () => k.em(0, H, 0, () => { k.pendente(a, 1.4, 'ouro'); k.em(0, a - 5.4, 0, () => k.tubo((a + 2.3) * Math.SQRT2, (a + 0.1) * Math.SQRT2, 6.9, 'pedra', 4, PI / 4)); }));
    const yd = H + a + 1.2;
    k.parte('janelas', () => k.em(0, yd, 0, () => { k.tubo(a + 1.8, a - 0.2, 0.9, 'detalhe', 64); k.gira(40, () => k.caixa(0, 0.9, a + 0.7, 1.05, 3.4, 2.3, 'detalhe')); k.em(0, 4.2, 0, () => k.tubo(a + 2, a - 0.2, 0.7, 'detalhe', 64)); }));
    k.parte('cupula', () => k.em(0, yd + 4.4, 0, () => {
      const r = a + 0.6, h = 11, n = 16, p = (R, y) => lista(n + 1, i => { const t = (PI / 2) * (i / n); return [R * cos(t), y * sin(t)]; });
      k.revolucao([...p(r, h), ...p(r - 0.8, h - 0.8).reverse()], 64, 0, TAU, 'telhado', null, 0.4);
      k.gira(40, () => k.em(0, 0, 0, () => k.placa([...p(r - 0.6, h - 0.6), ...p(r - 1.05, h - 1.05).reverse()].map(([x, y]) => [x, y]), null, 0.5, 'ouro', 'nervsof'), PI / 2));
      k.cil(0, h - 0.2, 0, 0.7, 0.4, 1, 'ouro', 10); k.cruz(0, h + 0.8, 0, 3.4, 'ouro', PI / 2);
    }));
    // semicúpulas a leste e a oeste
    k.parte('semicupulas', () => k.espelhaZ(() => k.em(0, H, a + 2.2, () => {
      k.cupula(a + 0.8, a - 0.4, 0.9, { ini: -PI / 2, arco: PI, seg: 34 });
      k.em(0, -9, 0, () => { espaco(9, -1.42, 1.42).forEach((t, i) => i % 2 || k.em(0, 0, 0, () => k.caixa(0, 0, a + 0.2, 0.01, 0.01, 0.01), t)); k.tubo(a + 0.9, a - 0.1, 9, 'pedra', 34, -PI / 2, 0.42); k.tubo(a + 0.9, a - 0.1, 9, 'pedra', 12, PI / 2 - 0.42, 0.42); });
      for (const s of [-1, 1]) k.em(s * 9.6, -7.2, 8.6, () => { k.cupula(6.9, 6.6, 0.7, { ini: s > 0 ? -0.95 : -PI + 0.95, arco: PI, seg: 24 }); }, 0);
      k.em(0, 0, 0, () => k.tubo(a + 1.5, a + 0.7, 1.3, 'detalhe', 34, -PI / 2, PI));
      espaco(5, -0.72, 0.72).forEach(t => k.em(0, 0, 0, () => k.em(0, 3.4, a - 1.2, () => k.caixa(0, 0, 0, 1.6, 3.2, 1.6, 'vidro'), 0, 1, -0.32), t));
    })));
    k.parte('exedras', () => k.espelhaZ(() => { for (const s of [-1, 1]) k.em(s * 9.6, 0.6, a + 10.8, () => {
      const ini = s > 0 ? 0.0 : -PI / 2 - 0.0; for (const [y, h, n, r] of [[0, 8.6, 3, 0.5], [9.4, 5.6, 6, 0.32]]) { espaco(n, ini + 0.25, ini + PI / 2 - 0.25).forEach(t => k.em(0, 0, 0, () => k.coluna(0, y, 6.4, h, r, 'cesto', y ? 'cor2' : 'cor2', { lisa: 1, seg: 12 }), t)); k.em(0, y + h, 0, () => k.tubo(7, 5.8, 0.9, 'detalhe', 16, ini - 0.1, PI / 2 + 0.2)); }
    }); }));
    // naves laterais e tribunas, tímpanos norte e sul
    k.parte('naves', () => k.espelha(() => {
      [-1, 0, 1, 2].slice(0, 1).forEach(() => { for (const [y, h, n, r] of [[0.6, 9, 4, 0.62], [11, 6, 6, 0.42]]) { espaco(n, -a + 3, a - 3).forEach(z => k.coluna(a + 0.6, y, z, h, r, 'cesto', 'cor1', { lisa: 1, seg: 14 })); k.em(a + 0.6, y + h, 0, () => k.arcada(2 * a, y < 5 ? 1.4 + 3 : 3, n + 1, 1.2, 'detalhe', 'pleno', { lc: 0.8 }), PI / 2); } k.caixa(a + 9, 10.2, 0, 17, 0.8, 72, 'detalhe'); });
      k.em(a + 18.2, 0.6, 0, () => k.parede(73, 19.6, 1.4, [...espaco(13, -31, 31).map(x => ({ x, y: 4, w: 2, h: 4.4, vidro: 1 })), ...espaco(13, -31, 31).map(x => ({ x, y: 12.2, w: 2.4, h: 5, vidro: 1 }))]), PI / 2);
      k.caixa(a + 9, 20.2, 0, 19.6, 0.8, 73, 'telhado');
      for (const z of [-26, 26]) k.em(a + 9.2, 21, z, () => k.quatroAguas(17, 13, 2, 'telhado', 0));
    }));
    k.parte('timpanos', () => k.espelha(() => k.em(a + 0.6, H - 4, 0, () => {
      const P = [[-a, 0], [a, 0], [a, 4], ...lista(23, i => [a * cos((PI * (i + 1)) / 24), 4 + a * sin((PI * (i + 1)) / 24)]), [-a, 4]];
      k.parede(0, 0, 1.2, [...espaco(7, -11.4, 11.4).map(x => ({ x, y: 1.4, w: 2, h: 5, vidro: 1 })), ...espaco(5, -7.6, 7.6).map(x => ({ x, y: 8.6, w: 2.1, h: 5, vidro: 1 }))], 'pedra', P);
    }, PI / 2)));
    k.parte('contrafortes', () => k.espelha(() => k.espelhaZ(() => { k.caixa(a + 17, 0.6, a + 2.2, 15, 31, 7.2); k.em(a + 17, 31.6, a + 2.2, () => k.quatroAguas(7.6, 15.6, 2.4, 'telhado'), PI / 2); })));
    k.parte('abside', () => k.em(0, 0.6, -36.2, () => { k.tubo(7.6, 6.4, 18, 'pedra', 20, PI / 2, PI); k.em(0, 18, 0, () => k.cupula(7.7, 6.6, 0.9, { ini: PI / 2, arco: PI, seg: 20 })); espaco(3, PI - 0.7, PI + 0.7).forEach(t => k.em(0, 0, 0, () => { for (const y of [5, 11]) k.em(0, y, 7, () => k.caixa(0, 0, 0, 1.8, 4, 1.7, 'vidro')); }, t)); }));
    k.parte('paredes', () => {
      for (const s of [-1, 1]) k.em(s * 21, 0.6, -36.4, () => k.parede(27.6, 20, 1.4, espaco(4, -9, 9).flatMap(x => [{ x, y: 4, w: 2, h: 4.4, vidro: 1 }, { x, y: 12.2, w: 2.2, h: 5, vidro: 1 }])));
    });
    k.parte('nartex', () => {
      k.em(0, 0.6, 36.4, () => k.parede(73, 20.4, 1.4, espaco(9, -28, 28).map((x, i) => ({ x, w: i === 4 ? 4 : 2.6, h: i === 4 ? 7.6 : 5.6, t: 'reto' })).concat(espaco(9, -28, 28).map(x => ({ x, y: 12, w: 2.6, h: 5.4, vidro: 1 })))));
      k.em(0, 0.6, 46.4, () => k.parede(73, 18.4, 1.2, [...espaco(5, -28, 28).map(x => ({ x, w: 3.2, h: 6.4, t: 'reto' })), ...espaco(9, -28, 28).map(x => ({ x, y: 11, w: 2.2, h: 4, vidro: 1 }))]));
      for (const s of [-1, 1]) k.caixa(s * 36, 0.6, 41.4, 1.2, 18, 9);
      k.caixa(0, 10.6, 41.4, 72, 0.8, 9, 'detalhe'); k.em(0, 19, 41.6, () => k.quatroAguas(74.6, 11.4, 1.8, 'telhado', 0));
    });
    k.parte('minaretes', () => k.espelha(() => k.espelhaZ(() => k.em(42, 0, 40, () => { k.caixa(0, 0, 0, 7, 16, 7, 'detalhe'); k.cil(0, 16, 0, 3, 2.3, 5, 'detalhe', 12); k.cil(0, 21, 0, 2.2, 2, 26, 'detalhe', 16); k.cil(0, 44, 0, 2, 3, 1.4, 'detalhe', 16); k.cil(0, 45.4, 0, 3, 3, 1, 'detalhe', 16); k.cil(0, 46, 0, 1.8, 1.7, 7, 'detalhe', 16); k.cone(0, 53, 0, 2.1, 9, 'telhado', 16); }))));
    k.parte('gente', () => k.gente([[0, 4], [1.5, 3], [-6, -8], [5, 52], [-9, 55], [20, 58]], 0.6));
  },
};

export const sanVitale = {
  cores: { pedra: '#c98f6e', detalhe: '#ecdcc4', telhado: '#b4694a', chao: '#c9bda3', ouro: '#d8a63a', cor1: '#7f9a94' },
  vista: { az: 28, el: 26, zoom: 1.12 }, corte: { eixo: 'x', em: 0 }, planta: 4,
  construir(k) {
    const oct = (R, r, h, mat) => k.tubo(R, r, h, mat, 8, PI / 8), ap = cos(PI / 8), A = 17.4, B = 8.3; // apótemas
    k.chao(54, 58, 1.6);
    k.parte('piso', () => k.em(0, 0, 0, () => k.cil(0, 0, 0, A / ap + 0.6, A / ap + 0.6, 0.5, 'detalhe', 8), PI / 8));
    k.parte('ambulatorio', () => {
      const lado = 2 * A * Math.tan(PI / 8);
      k.gira(8, i => { if (i === 4) return; k.em(0, 0.5, A - 0.5, () => k.parede(lado, 13.6, 1, i === 0 ? [{ x: 0, w: 2.6, h: 4.6, t: 'pleno' }, ...[-4, 4].map(x => ({ x, y: 8, w: 1.8, h: 3.8, vidro: 1 }))] : [-4, 0, 4].flatMap(x => [{ x, y: 1.6, w: 1.9, h: 4, vidro: 1 }, { x, y: 8, w: 1.9, h: 3.8, vidro: 1 }]))); for (const s of [-1, 1]) k.caixa((s * lado) / 2, 0.5, A + 0.2, 1.1, 13.6, 1.2); });
      k.gira(8, i => i === 4 || k.em(0, 6.8, 0, () => k.placa([[-B * 0.414, -B], [B * 0.414, -B], [A * 0.414, -A], [-A * 0.414, -A]], null, 0.5, 'detalhe', 'ambsv'), 0, 1, PI / 2));
    });
    k.parte('telhado', () => k.em(0, 14.1, 0, () => k.revolucao([[B / ap + 0.8, 3.6], [A / ap + 0.9, 0], [A / ap + 0.9, 0.6], [B / ap + 0.8, 4.2]], 8, PI / 8, TAU, 'telhado', null, 0.01)));
    k.parte('pilares', () => k.gira(8, () => { k.caixa(0, 0.5, B / ap + 0.6, 2.2, 17.2, 2.6, 'pedra'); }, PI / 8));
    k.parte('exedras', () => k.gira(8, i => { if (i === 4) return; k.em(0, 0, B - 0.2, () => {
      for (const [y, h] of [[0.5, 4.4], [7.3, 3.8]]) { espaco(2, -0.52, 0.52).forEach(t => k.em(0, 0, 0, () => k.coluna(0, y, 2.6, h, 0.26, 'cesto', 'cor1', { lisa: 1, seg: 10 }), t)); k.em(0, y + h, 0, () => k.tubo(3, 2.3, 1.3, 'detalhe', 12, -PI / 2, PI)); }
      k.em(0, 12.9, 0, () => k.cupula(3, 2.8, 0.4, { ini: -PI / 2, arco: PI, seg: 14, mat: 'detalhe' }));
    }); }));
    k.parte('tambor', () => { const l = 2 * (B + 0.9) * Math.tan(PI / 8); k.gira(8, () => { k.em(0, 13, B + 0.4, () => k.arquivolta(l - 1.6, 0.9, 1, 'pleno', 'detalhe', 12)); k.em(0, 17.2, B + 0.4, () => k.parede(l, 9, 1, [{ x: 0, y: 2.4, w: 2.2, h: 4.4, vidro: 1, mont: 2, oculo: false }])); }); });
    k.parte('cupula', () => { k.em(0, 20, 0, () => k.cupula(B + 0.2, 8.2, 0.6, { mat: 'ouro', seg: 40 })); k.em(0, 26.2, 0, () => k.revolucao([[0, 5], [B / ap + 1.6, 0], [B / ap + 1.6, 0.6], [0, 5.6]], 8, PI / 8, TAU, 'telhado', null, 0.01)); k.cruz(0, 31.6, 0, 2.2); });
    k.parte('presbiterio', () => {
      for (const s of [-1, 1]) { k.caixa(s * 4.4, 0.5, -14, 1, 15, 10); for (const z of [-11.5, -14, -16.5]) k.coluna(s * 3.4, 0.5, z, 4.2, 0.24, 'cesto', 'cor1', { lisa: 1, seg: 10 }); }
      k.em(0, 11.4, -14, () => k.aresta(7.8, 10, 0.4, 'pleno', 'ouro')); k.em(0, 15.5, -14, () => k.duasAguas(11, 3.2, 11, 'telhado', 0.4));
      k.em(0, 0.5, -19, () => { k.tubo(4.9, 4, 9, 'pedra', 12, PI / 2, PI); k.em(0, 9, 0, () => { k.cupula(4.9, 4.4, 0.5, { ini: PI / 2, arco: PI, seg: 18, mat: 'ouro' }); }); [-0.6, 0, 0.6].forEach(t => k.em(0, 0, 0, () => k.caixa(0, 4, -4.5, 1.5, 3.6, 1.3, 'vidro'), t)); });
      for (const s of [-1, 1]) k.em(s * 8.4, 0, -18.4, () => { k.tubo(3.6, 2.8, 9, 'pedra', 20); k.cone(0, 9, 0, 4, 2.4, 'telhado', 20); });
    });
    k.parte('nartex', () => k.em(5.2, 0, 21.2, () => { k.em(0, 0, 2.6, () => k.parede(24, 7, 0.8, espaco(5, -9, 9).map(x => ({ x, w: 2, h: 4.6 })))); for (const s of [-1, 1]) k.caixa(s * 11.8, 0, 0.2, 0.8, 7, 5); k.em(0, 7, 0.4, () => k.umaAgua(0.01, 0, 0, 0.01), 0); k.em(0, 7, 3.4, () => k.umaAgua(7, 0.4, 2.8, 25, 'telhado'), PI / 2); for (const s of [-1, 1]) k.em(s * 7.8, 0, -3, () => { k.cil(0, 0, 0, 2.6, 2.6, 15.4, 'pedra', 20); k.cone(0, 15.4, 0, 3, 2, 'telhado', 20); }); }, 0.39));
    k.parte('gente', () => k.gente([[0, 2], [1.2, 1.4], [6, 27], [-8, 25], [17, 20]], 0.2));
  },
};
