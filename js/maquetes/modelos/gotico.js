import { espaco, lista, TAU } from '../kit.js';
const { PI, sin, cos } = Math;

export const notreDame = {
  cores: { pedra: '#dccfb4', detalhe: '#efe5cf', telhado: '#5d7078', vidro: '#35559c', chao: '#c3bba6', cor1: '#96433a' },
  vista: { az: 37, el: 17 }, corte: { eixo: 'x', em: 0 }, planta: 4,
  construir(k) {
    k.chao(74, 160, 2);
    const N = 6.2, M = 12.4, X = 20.6, Hw = 33.4, sp = 22.4, fac = 62, t0 = 49, t1 = 7, c0 = -7, c1 = -40;
    const nave = espaco(9, t0 - 42 / 18, t1 + 42 / 18), coro = espaco(6, c0 - 33 / 12, c1 + 33 / 12), trNave = 42 / 9, trCoro = 5.5;
    const lado = (zs, L, zm, tr) => k.espelha(() => {
      const rel = z => zm - z;
      k.parte('arcada', () => k.em(N + 0.5, 0, zm, () => k.parede(L, 16.6, 1, zs.flatMap(z => [{ x: rel(z), w: tr - 1.3, h: 9.2, t: 'ogival' }, { x: rel(z), y: 10.6, w: tr - 1.7, h: 4.4, t: 'ogival', mont: 2, oculo: false }])), PI / 2));
      k.parte('clerestorio', () => k.em(N + 0.5, 16.6, zm, () => k.parede(L, Hw - 16.6, 1, zs.map(z => ({ x: rel(z), y: 2.4, w: tr - 1.6, h: 12.6, t: 'ogival', vidro: 1, mont: 2 }))), PI / 2));
      k.parte('laterais', () => {
        k.em(X, 0, zm, () => k.parede(L, 11, 0.9, zs.map(z => ({ x: rel(z), y: 2.6, w: tr - 1.7, h: 6.4, t: 'ogival', vidro: 1, mont: 2 }))), PI / 2);
        k.em(M + 0.4, 9.6, zm, () => k.parede(L, 7.4, 0.8, zs.map(z => ({ x: rel(z), y: 1.8, w: 1.9, h: 3.8, t: 'ogival', vidro: 1 }))), PI / 2);
        k.em(N + 1, 17.4, zm, () => k.umaAgua(6.4, 1.6, 0.1, L, 'telhado', 0.35)); k.em(M + 0.6, 11, zm, () => k.umaAgua(X - M + 0.4, 1.4, 0.4, L, 'telhado', 0.35)); k.caixa((N + M) / 2 + 0.5, 9.5, zm, M - N, 0.45, L, 'detalhe');
        for (let i = 0; i <= zs.length; i++) { const z = zm + L / 2 - tr * i; k.cil(M + 0.4, 0, z, 0.62, 0.62, 9.6, 'pedra', 14); }
      });
      k.parte('abobadas', () => zs.forEach(z => { k.em(9.6, 5.8, z, () => k.aresta(M - N - 0.6, tr, 0.3, 'pleno')); k.em(16.4, 5.8, z, () => k.aresta(X - M - 0.6, tr, 0.3, 'pleno')); }));
      for (let i = 0; i <= zs.length; i++) {
        const z = zm + L / 2 - tr * i;
        k.parte('pilares', () => { k.cil(N + 0.4, 0, z, 0.82, 0.82, 6.6, 'pedra', 18); k.caixa(N + 0.4, 6.6, z, 2, 0.7, 2, 'detalhe'); k.cil(N - 0.35, 7.3, z, 0.24, 0.24, sp - 7.3, 'detalhe', 8); });
        k.parte('contrafortes', () => { k.caixa(X + 1.3, 0, z, 3.6, 19.5, 1.3); k.placa; k.caixa(X + 1.3, 19.5, z, 2.6, 2, 1.1); k.pinaculo(X + 1.7, 21.5, z, 1.2, 5.6, 'detalhe'); });
        k.parte('arcobotantes', () => k.em(X + 0.2, 0, z, () => k.em(0, 0, 0, () => k.arcobotante(X - N - 0.6, 20.4, 28.6, 0.7, 'detalhe', 0.8), PI)));
      }
    });
    lado(nave, 42, 28, trNave); lado(coro, 33, -23.5, trCoro);
    k.parte('abobadas', () => {
      const ab = (z, L) => k.em(0, sp, z, () => k.aresta(2 * N, L, 0.35, 'ogival', 'pedra', 0.22));
      nave.forEach(z => ab(z, trNave)); coro.forEach(z => ab(z, trCoro)); ab(0, 14); k.espelha(() => k.em(14.6, sp, 0, () => k.aresta(17, 13, 0.35, 'ogival')));
    });
    k.parte('telhado', () => {
      k.em(0, Hw, 4.6, () => k.duasAguas(15.4, 10.4, 89, 'telhado', 0.4)); k.em(0, Hw, 0, () => k.duasAguas(15, 10, 46, 'telhado', 0.4), PI / 2);
      k.em(0, Hw, c1, () => k.revolucao([[0, 9.9], [7.7, 0], [7.7, 0.5], [0, 10.4]], 10, PI / 2, PI, 'telhado', null, 0.01));
    });
    k.parte('agulha', () => k.em(0, 42.4, 0, () => {
      k.tubo(2.6, 1.9, 8, 'telhado', 8, PI / 8); k.gira(8, () => { k.caixa(0, 1, 2.3, 0.9, 6, 0.5, 'vidro'); k.pinaculo(0, 6.4, 2.9, 0.6, 5, 'telhado'); }); k.tubo; k.em(0, 8, 0, () => k.cone(0, 0, 0, 2.5, 43, 'telhado', 8, PI / 8)); k.gira(4, () => k.gira(3, i => k.estatua(0, 1.8 - i * 0.2 - 1.6, 4.2, 2.6, 'metal'), -0.15, 0.45), PI / 4); k.cruz(0, 50.4, 0, 4, 'ouro', PI / 2);
    }));
    k.parte('transepto', () => k.espelha(() => {
      k.em(23.4, 0, 0, () => {
        const P = [[-7.4, 0], [7.4, 0], [7.4, Hw], [0, Hw + 10.8], [-7.4, Hw]]; k.parede(0, 0, 1.2, [{ x: 0, w: 3.6, h: 6.6, t: 'ogival', moldura: 0.7 }, { x: 0, y: 17.6, w: 12.6, h: 12.6, t: 'circulo' }, { x: 0, y: 34.6, w: 3.4, h: 3.4, t: 'circulo', vidro: 1 }], 'pedra', P);
        k.em(0, 23.9, 0.1, () => k.rosacea(6.3, 0.9, 16)); espaco(8, -5.4, 5.4).forEach(x => k.em(x, 11, 0.5, () => { k.placa([[-0.55, 0], [0.55, 0], [0.55, 4], [0, 5], [-0.55, 4]], null, 0.5, 'vidro', 'lancnd'); }));
        k.em(0, 6.8, 0.9, () => k.placa([[-3.4, 0], [3.4, 0], [0, 5.4]], null, 0.4, 'detalhe')); for (const s of [-1, 1]) { k.caixa(s * 7.6, 0, 0.4, 1.8, 34, 2.4); k.pinaculo(s * 7.6, 34, 0.4, 1.7, 9, 'detalhe'); }
      }, PI / 2);
      for (const s of [-1, 1]) k.em(15.4, 0, s * 6.9, () => k.parede(17.4, Hw, 0.9, [{ x: 0, y: 19, w: 3, h: 11, t: 'ogival', vidro: 1, mont: 2 }]));
    }));
    k.parte('abside', () => k.em(0, 0, c1, () => {
      const n = 5, p = PI / n;
      k.gira(n, i => {
        const l = 2 * (N + 0.5) * Math.tan(p / 2), a = 0;
        k.em(0, 0, N + 0.5, () => k.parede(l, Hw, 1, [{ x: 0, w: l - 1.2, h: 9.2, t: 'ogival' }, { x: 0, y: 10.8, w: 1.8, h: 4.2, t: 'ogival' }, { x: 0, y: 19, w: 2.2, h: 12, t: 'ogival', vidro: 1, mont: 2 }]));
        const L2 = 2 * X * Math.tan(p / 4); for (const s of [-1, 1]) k.em(0, 0, 0, () => { k.em(0, 0, X, () => k.parede(L2, 11, 0.9, [{ x: -1.7, y: 2.6, w: 2.2, h: 6.2, t: 'ogival', vidro: 1 }, { x: 1.7, y: 2.6, w: 2.2, h: 6.2, t: 'ogival', vidro: 1 }])); }, (s * p) / 4);
      }, PI / 2 + p / 2, PI);
      k.em(0, 11, 0, () => k.revolucao([[N + 1, 7.8], [X + 0.6, 0], [X + 0.6, 0.4], [N + 1, 8.2]], 10, PI / 2, PI, 'telhado', null, 0.01));
      k.em(0, sp, 0, () => { k.cupula(N + 0.5, 10.7, 0.4, { ini: PI / 2, arco: PI, seg: 20, mat: 'pedra' }); });
      lista(6, i => PI / 2 + (PI * i) / 5).forEach(t => k.em(0, 0, 0, () => k.cil(0, 0, N + 0.4, 0.7, 0.7, 7, 'pedra', 14), t));
    }));
    k.parte('arcobotantes', () => k.em(0, 0, c1, () => k.gira(6, () => k.em(0, 0, X + 0.2, () => k.arcobotante(X - N - 0.6, 20.4, 28.6, 0.7, 'detalhe', 0.8), PI / 2), PI / 2, PI * 1.2)));
    k.parte('contrafortes', () => k.em(0, 0, c1, () => k.gira(6, () => { k.caixa(0, 0, X + 1.3, 1.3, 19.5, 3.6); k.caixa(0, 19.5, X + 1.3, 1.1, 2, 2.6); k.pinaculo(0, 21.5, X + 1.7, 1.2, 5.6, 'detalhe'); }, PI / 2, PI * 1.2)));
    // fachada ocidental
    k.parte('fachada', () => {
      k.em(0, 0, fac, () => {
        k.parede(41, 45, 2.4, [{ x: 0, w: 5.6, h: 8.6, t: 'ogival', moldura: 1.1 }, { x: -13.6, w: 5, h: 7.8, t: 'ogival', moldura: 1 }, { x: 13.6, w: 5, h: 7.8, t: 'ogival', moldura: 1 }, { x: 0, y: 23.6, w: 10.4, h: 10.4, t: 'circulo' }, ...[-13.6, 13.6].map(x => ({ x, y: 23.4, w: 7, h: 9.6, t: 'ogival', vidro: 1, mont: 2, moldura: 0.6 }))]);
        for (const x of [0, -13.6, 13.6]) for (const [j, w] of [[1, x ? 7 : 7.8], [2, x ? 8.8 : 9.8]]) k.em(x, (x ? 7.8 : 8.6) - (x ? 5 : 5.6) * 0.866, 1.2 + (2 - j) * 0.01 + j * 0.25, () => k.arquivolta(w - 0.4, 0.7, 0.6, 'ogival', 'detalhe', 12));
        for (const x of [-19.4, -7.2, 7.2, 19.4]) { k.caixa(x, 0, 1.6, 2.4, 45, 2.6); }
        k.em(0, 16.8, 1.5, () => { k.caixa(0, -0.5, 0, 38, 0.6, 1.4, 'detalhe'); espaco(28, -18, 18).forEach(x => k.estatua(x, 0, 0.1, 3.4, 'detalhe')); k.caixa(0, 3.8, 0, 38, 0.6, 1.4, 'detalhe'); });
        k.em(0, 28.8, 0.6, () => k.rosacea(5, 1.1, 12)); k.em(0, 21.6, 2, () => k.balaustrada(38, 1.3, 'detalhe', 0.8));
        k.em(0, 36.6, 1.4, () => { k.arcada(38, 7, 19, 0.7, 'detalhe', 'ogival', { lc: 0.3 }); k.caixa(0, 7.1, 0, 39, 0.7, 1.6, 'detalhe'); });
      });
      k.em(0, 0, 49.6, () => k.parede(41, 34, 1.6, [{ x: 0, w: 11.4, h: 31, t: 'ogival' }, { x: 13, w: 9, h: 9, t: 'ogival' }, { x: -13, w: 9, h: 9, t: 'ogival' }])); k.espelha(() => k.em(20, 0, 55.6, () => k.parede(13, 45, 1.6, [{ x: 0, y: 22, w: 4, h: 12, t: 'ogival', vidro: 1, mont: 2 }]), PI / 2)); k.em(0, 45, 55.8, () => k.caixa(0, -0.8, 0, 41, 0.8, 13.6, 'detalhe'));
    });
    k.parte('torres', () => k.espelha(() => k.em(13.4, 45, 55.8, () => {
      k.gira(4, () => { k.em(0, 0, 5.9, () => k.parede(13.4, 21, 1.3, [-2.7, 2.7].map(x => ({ x, y: 1.6, w: 3.4, h: 16.6, t: 'ogival', moldura: 0.5 })))); for (const s of [-1, 1]) k.caixa(s * 6.2, 0, 6.2, 1.9, 21.4, 1.9); for (let j = 0; j < 7; j++) for (const x of [-2.7, 2.7]) k.em(x, 3 + j * 1.6, 5.5, () => k.caixa(0, 0, 0, 3.4, 0.15, 1, 'telhado'), 0, 1, 0.5); });
      k.caixa(0, 21, 0, 14.6, 0.7, 14.6, 'detalhe'); k.gira(4, () => k.em(0, 21.7, 7, () => k.balaustrada(14, 1.4, 'detalhe', 0.9))); k.piramide(0, 21.6, 0, 12, 12, 2.4, 'telhado'); k.caixa(0, -45, 0, 0.01, 0.01, 0.01);
    })));
    k.parte('gente', () => k.gente([[0, 70], [1.4, 70.6], [-12, 72], [-14, 69], [10, 74], [0, 30], [2, 26], [28, 8]]));
  },
};

export const sainteChapelle = {
  cores: { pedra: '#e3d8bf', detalhe: '#f2ead8', telhado: '#54646c', vidro: '#3e4f9e', cor1: '#a83238', chao: '#c6bfab' },
  vista: { az: 40, el: 15 }, corte: { eixo: 'x', em: 0 }, planta: 12,
  construir(k) {
    k.chao(34, 56, 1.6);
    const W = 5.6, L = 22, z0 = 12, y1 = 7.6, H = 28.6, n = 4, tr = L / n, zs = espaco(n, z0 - tr / 2, z0 - L + tr / 2), zm = z0 - L / 2, za = z0 - L;
    k.parte('inferior', () => {
      k.espelha(() => { k.em(W + 0.5, 0, zm, () => k.parede(L, y1, 0.9, zs.map(z => ({ x: zm - z, y: 2.4, w: 3.2, h: 3.4, t: 'abatido', vidro: 1, mont: 2, oculo: false }))), PI / 2); for (let i = 0; i <= n; i++) k.cil(3.2, 0, z0 - tr * i, 0.2, 0.2, 5, 'cor1', 10); });
      zs.forEach(z => { k.em(0, 3.9, z, () => k.aresta(6.4, tr, 0.3, 'pleno', 'cor2')); k.espelha(() => k.em(4.3, 5.2, z, () => k.aresta(2.2, tr, 0.3, 'pleno', 'cor2'))); }); k.caixa(0, y1 - 0.5, zm - 3, 2 * W + 1, 0.5, L + 8, 'detalhe');
    });
    k.parte('vitrais', () => {
      k.espelha(() => k.em(W + 0.5, y1, zm, () => k.parede(L, H - y1, 0.7, zs.map(z => ({ x: zm - z, y: 2.4, w: 4.4, h: 15.6, t: 'ogival', vidro: 1, mont: 4 }))), PI / 2));
      k.em(0, 0, za, () => { const m = 5, p = PI / m, l = 2 * (W + 0.5) * Math.tan(p / 2); k.gira(m, () => { k.em(0, y1, W + 0.5, () => k.parede(l, H - y1, 0.7, [{ x: 0, y: 2.4, w: l - 1.2, h: 14.6, t: 'ogival', vidro: 1, mont: 2 }])); k.em(0, 0, W + 0.5, () => k.parede(l, y1, 0.9, [{ x: 0, y: 2.4, w: 1.8, h: 3.4, t: 'ogival', vidro: 1 }])); }, PI / 2 + p / 2, PI); });
    });
    k.parte('contrafortes', () => {
      const c = (x, z, ry) => k.em(x, 0, z, () => { k.caixa(0, 0, 0.7, 1, H - 4, 2); k.caixa(0, H - 4, 0.5, 0.95, 4, 1.5); k.caixa(0, y1 - 0.6, 0.9, 1.2, 0.5, 2.5, 'detalhe'); k.pinaculo(0, H, 0.6, 1, 6, 'detalhe'); }, ry);
      k.espelha(() => { for (let i = 0; i <= n; i++) c(W + 0.8, z0 - tr * i, PI / 2); }); k.em(0, 0, za, () => k.gira(4, () => c(0, W + 0.9, 0), PI / 2 + PI / 5, PI * 0.8));
    });
    k.parte('abobadas', () => { const sp = H - 10.6; zs.forEach(z => k.em(0, sp, z, () => k.aresta(2 * W, tr, 0.3, 'ogival', 'cor2', 0.18))); k.em(0, sp, za, () => k.cupula(W + 0.2, 9.8, 0.35, { ini: PI / 2, arco: PI, seg: 20, mat: 'cor2' })); k.espelha(() => { for (let i = 0; i <= n; i++) { k.cil(W - 0.15, y1, z0 - tr * i, 0.2, 0.2, sp - y1, 'ouro', 8); k.estatua(W - 0.4, y1 + 3.4, z0 - tr * i, 1.8, 'cor1'); } }); });
    k.parte('telhado', () => { k.em(0, H, zm, () => k.duasAguas(2 * W + 2, 11.4, L, 'telhado', 0.3)); k.em(0, H, za, () => k.revolucao([[0, 11], [W + 1, 0], [W + 1, 0.4], [0, 11.4]], 5, PI / 2, PI, 'telhado', null, 0.01)); k.espelha(() => k.em(W + 1.1, H, zm, () => k.balaustrada(L, 1.2, 'detalhe', 0.6), PI / 2)); });
    k.parte('agulha', () => k.em(0, H + 10.4, zm + 1, () => { k.tubo(1.5, 1.1, 7, 'telhado', 8, PI / 8); k.gira(8, () => { k.caixa(0, 1, 1.35, 0.6, 5, 0.3, 'vidro'); k.pinaculo(0, 6, 1.7, 0.4, 4, 'telhado'); }); k.em(0, 7, 0, () => k.cone(0, 0, 0, 1.5, 26, 'telhado', 8, PI / 8)); k.cruz(0, 32.6, 0, 2.4, 'ouro', PI / 2); }));
    k.parte('fachada', () => {
      k.em(0, 0, z0 + 0.3, () => { k.parede(0, 0, 1, [{ x: 0, w: 2.6, h: 4.8, t: 'ogival' }, { x: 0, y: y1, w: 3, h: 6.4, t: 'ogival', moldura: 0.5 }, { x: 0, y: 17.8, w: 9, h: 9, t: 'circulo' }], 'pedra', [[-W - 1, 0], [W + 1, 0], [W + 1, H], [0, H + 12], [-W - 1, H]]); k.em(0, 22.3, 0, () => k.rosacea(4.5, 0.7, 12)); k.em(0, 32, 0.4, () => k.anel(1.1, 0.3, 0.4, 'detalhe')); });
      k.espelha(() => { k.caixa(W + 1.4, 0, z0 + 0.6, 2.4, H + 1, 2.4); k.caixa(W + 1.4, H + 1, z0 + 0.6, 1.9, 5, 1.9, 'detalhe'); k.em(W + 1.4, H + 6, z0 + 0.6, () => k.cone(0, 0, 0, 1.5, 9, 'detalhe', 8)); });
      k.em(0, 0, z0 + 3.4, () => { for (const [y, h] of [[0, 6], [y1, 7]]) { k.parede(2 * W + 3, h, 0.7, [{ x: 0, w: 4, h: h - 0.8, t: 'ogival' }, { x: -4.6, w: 2.4, h: h - 1.8, t: 'ogival' }, { x: 4.6, w: 2.4, h: h - 1.8, t: 'ogival' }]); if (!y) break; } k.em(0, y1, 0, () => { k.parede(2 * W + 3, 7.4, 0.7, [{ x: 0, w: 4, h: 6.6, t: 'ogival' }, { x: -4.6, w: 2.4, h: 5.4, t: 'ogival' }, { x: 4.6, w: 2.4, h: 5.4, t: 'ogival' }]); k.em(0, 7.4, -1.4, () => k.balaustrada(2 * W + 3, 1.2, 'detalhe', 0.6)); }); k.caixa(0, 6, -1.5, 2 * W + 3.6, y1 - 6, 4, 'detalhe'); k.caixa(0, y1 + 7.4, -1.5, 2 * W + 3.2, 0.5, 4, 'detalhe'); });
    });
    k.parte('relicario', () => k.em(0, y1, za - 1.6, () => { k.caixa(0, 0, 0, 5, 2.6, 0.4, 'ouro'); for (const s of [-1, 1]) for (const d of [-1, 1]) k.cil(s * 1.1, 2.6, d * 0.8, 0.1, 0.1, 2.6, 'ouro', 6); k.caixa(0, 2.4, 0, 2.8, 0.25, 2.2, 'ouro'); k.em(0, 5.2, 0, () => k.duasAguas(3, 1.8, 2.4, 'ouro', 0)); }));
    k.parte('gente', () => { k.gente([[0, 5], [1.4, 3], [-2, -3]], y1); k.gente([[3, 22], [-4, 21], [10, 14]]); });
  },
};
sainteChapelle.cores.cor2 = '#33508f';
