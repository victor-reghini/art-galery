import { espaco, lista, TAU } from '../kit.js';
const { PI, sin, cos } = Math;
// friso de arquinhos lombardos sob a cornija
const lombarda = (k, L, n, y, z) => k.em(0, y, z, () => { k.arcada(L, (L / n) * 0.62, n, 0.35, 'detalhe', 'pleno', { lc: (L / n) * 0.22 }); k.caixa(0, (L / n) * 0.6, 0, L, 0.5, 0.6, 'detalhe'); });

export const mariaLaach = {
  cores: { pedra: '#dbc79c', detalhe: '#8c7f73', telhado: '#5f6670', chao: '#b9b58f', cor1: '#9c5b41' },
  vista: { az: 38, el: 17, zoom: 1.16 }, corte: { eixo: 'x', em: 0 }, planta: 3, plantaZoom: 1.1,
  construir(k) {
    k.chao(62, 122, 1.8);
    const n = 5, L = 40, z0 = 22, hN = 17, w = 9.4, wl = 5.4; // nave de 5 tramos
    const zs = espaco(n, z0 - L / n / 2, z0 - L + L / n / 2);
    k.parte('nave', () => {
      k.espelha(() => {
        k.em(w / 2 + 0.6, 0, z0 - L / 2, () => k.parede(L, hN, 1.2, zs.flatMap(z => [{ x: -(z - z0 + L / 2), w: 5.2, h: 8.6 }, ...[-1.4, 1.4].map(d => ({ x: -(z - z0 + L / 2) + d, y: 13, w: 1.2, h: 2.7, vidro: 1 }))])), PI / 2);
        for (let i = 0; i <= n; i++) { const z = z0 - (L / n) * i; k.caixa(w / 2 + 0.1, 0, z, 1.5, 12, 1.9, 'pedra'); k.cil(w / 2 - 0.7, 0, z, 0.45, 0.45, 12, 'detalhe', 12); k.caixa(w / 2 - 0.6, 12, z, 1.3, 0.5, 1.6, 'detalhe'); }
        k.em(w / 2 + 1.3, hN - 1.9, z0 - L / 2, () => lombarda(k, L, 26, 0, 0), PI / 2);
      });
    });
    k.parte('abobadas', () => {
      zs.forEach(z => k.em(0, 12, z, () => k.aresta(w, L / n, 0.4))); for (let i = 0; i <= n; i++) k.em(0, 12, z0 - (L / n) * i, () => k.arquivolta(w - 0.4, 0.5, 1, 'pleno', 'detalhe'));
      k.espelha(() => { zs.forEach(z => k.em(w / 2 + 1.2 + wl / 2, 6, z, () => k.aresta(wl, L / n, 0.35))); });
    });
    k.parte('laterais', () => k.espelha(() => {
      k.em(w / 2 + 1.7 + wl, 0, z0 - L / 2, () => k.parede(L, 9.4, 1.1, zs.map(z => ({ x: -(z - z0 + L / 2), y: 4, w: 1.7, h: 3.6, vidro: 1 }))), PI / 2);
      k.em(w / 2 + 2.3 + wl, 8.2, z0 - L / 2, () => lombarda(k, L, 28, 0, 0), PI / 2);
      for (let i = 0; i <= n; i++) k.caixa(w / 2 + 2.3 + wl, 0, z0 - (L / n) * i, 0.4, 8.4, 0.9, 'detalhe');
    }));
    k.parte('telhado', () => {
      k.em(0, hN, z0 - L / 2, () => k.duasAguas(w + 3.4, 6, L, 'telhado', 0.4)); k.espelha(() => k.em(w / 2 + 0.8, 9.2, z0 - L / 2, () => k.em(wl + 2.2, 0, 0, () => k.umaAgua(wl + 2, 0.4, 3.4, L, 'telhado', 0.4), PI), 0));
      k.em(0, hN, z0 - L - 6, () => k.duasAguas(w + 3.4, 6, 31, 'telhado', 0.4), PI / 2); k.em(0, hN - 1, z0 - L - 17, () => k.duasAguas(w + 2.8, 5.6, 11, 'telhado', 0.4));
    });
    const zc = z0 - L - 6;
    k.parte('transepto', () => {
      k.espelha(() => { for (const s of [-1, 1]) k.em(10.5, 0, zc + s * 5.6, () => k.parede(9.4, hN, 1.1, [{ x: 0, y: 8, w: 1.6, h: 4, vidro: 1 }]));
        k.em(15, 0, zc, () => { k.placa([[-6.1, 0], [6.1, 0], [6.1, hN], [0, hN + 5.4], [-6.1, hN]], null, 1.1, 'pedra'); for (const x of [-3, 3]) k.caixa(x, 5, 0.3, 1.6, 5, 0.9, 'vidro'); lombarda(k, 12, 9, hN - 1.6, 0.6); }, PI / 2);
        k.em(9.8, 12, zc, () => k.aresta(9.6, 10, 0.4)); });
    });
    k.parte('abside', () => {
      for (const s of [-1, 1]) k.caixa(s * 5.4, 0, zc - 11, 1.2, hN - 1, 10.4); k.em(0, 11.6, zc - 11, () => k.aresta(9.6, 10, 0.4));
      k.em(0, 0, zc - 16.2, () => { k.tubo(5.6, 4.6, 11.5, 'pedra', 24, PI / 2, PI); k.em(0, 11.5, 0, () => { k.cupula(5.4, 4.6, 0.7, { ini: PI / 2, arco: PI, seg: 20, mat: 'pedra' }); k.revolucao([[0, 5.6], [6, 0], [6, 0.4], [0, 6]], 24, PI / 2, PI, 'telhado'); });
        k.gira(5, i => { k.caixa(0, 0, 5.7, 0.7, 10.6, 0.4, 'detalhe'); }, PI / 2 + 0.3, PI * 1.02); [-0.75, 0, 0.75].forEach(t => k.em(0, 0, 0, () => k.caixa(0, 5.4, -5.2, 1.4, 3.6, 1.2, 'vidro'), t)); });
      k.em(0, hN - 1, zc - 16.4, () => k.placa([[-6, 0], [6, 0], [0, 5.2]], null, 0.9, 'pedra'));
    });
    // torres: helper com andares
    const andares = (l, hs, y0, f) => hs.reduce((y, h, i) => { f(y, h, i); return y + h; }, y0);
    const quad = (l, y0, hs, cob) => { const y = andares(l, hs, y0, (y, h, i) => { k.gira(4, () => { k.em(0, y, l / 2 - 0.35, () => k.parede(l, h, 0.7, i ? espaco(2, -l * 0.2, l * 0.2).map(x => ({ x, y: h * 0.24, w: l * 0.2, h: h * 0.52 })) : [])); k.em(0, y, l / 2 + 0.05, () => lombarda(k, l, 6, h - (l / 6) * 0.62 - 0.5, 0)); for (const s of [-1, 1]) k.caixa(s * (l / 2 - 0.35), y, l / 2 + 0.05, 0.7, h, 0.3, 'detalhe'); }); }); cob(y); };
    k.parte('torreCentral', () => k.em(0, 0, 0, () => {
      k.em(0, 0, zc, () => { for (let i = 0; i < 4; i++) k.em(0, 0, 0, () => { k.caixa(5.2, 0, 5.2, 1.9, hN, 1.9); k.em(0, 12, 5.2, () => k.arquivolta(9, 0.9, 1.3, 'pleno', 'detalhe')); k.em(0, hN - 0.5, 5.4, () => k.caixa(0, 0, 0, 12, 4, 0.9)); }, (i * PI) / 2);
        k.em(0, hN + 3.4, 0, () => { k.tubo(6.6, 5.7, 7.4, 'pedra', 8, PI / 8); k.gira(8, () => { for (const x of [-1, 1]) k.caixa(x, 2.4, 6, 1.1, 2.8, 0.6, 'vidro'); }); k.em(0, 7.4, 0, () => k.tubo(7, 5.7, 0.6, 'detalhe', 8, PI / 8)); k.em(0, 8, 0, () => k.cone(0, 0, 0, 7.2, 7, 'telhado', 8, PI / 8)); k.em(0, 1, 0, () => k.cupula(5.7, 5, 0.4, { seg: 24, mat: 'pedra' })); k.cruz(0, 14.8, 0, 2.4); }); });
    }));
    k.parte('torresLeste', () => k.espelha(() => k.em(8.4, 0, zc - 9.4, () => quad(5.6, 0, [17, 6.4, 6.4, 5.6], y => { k.piramide(0, y, 0, 6.2, 6.2, 6, 'telhado'); k.cruz(0, y + 5.8, 0, 2); }))));
    k.parte('torreOeste', () => k.em(0, 0, z0 + 6.4, () => { quad(12, 0, [18, 7, 8], y => {
      // telhado renano (romboidal): quatro empenas e pirâmide girada
      k.gira(4, () => k.em(0, y, 5.8, () => k.placa([[-6, 0], [6, 0], [0, 6.2]], null, 0.6, 'pedra', 'emplaach'))); k.em(0, y, 0, () => k.piramide(0, 0, 0, 12 * Math.SQRT1_2 * 1.02, 12 * Math.SQRT1_2 * 1.02, 13.6, 'telhado'), PI / 4); k.cruz(0, y + 13.4, 0, 2.6); }); }));
    k.parte('torresRedondas', () => k.espelha(() => k.em(9.4, 0, z0 + 7, () => {
      const y = andares(0, [15, 6, 6, 6.4], 0, (y, h, i) => { k.em(0, y, 0, () => { k.tubo(3, 2.3, h, 'pedra', 28); k.em(0, h - 0.6, 0, () => k.tubo(3.3, 2.9, 0.6, 'detalhe', 28)); k.gira(8, j => { k.caixa(0, 0, 3, 0.35, h, 0.3, 'detalhe'); if (i && j % 2) k.em(0, 0, 0, () => k.caixa(0, h * 0.3, 2.75, 0.9, h * 0.4, 0.7, 'vidro'), PI / 8); }); }); });
      k.cone(0, y, 0, 3.5, 6, 'telhado', 28); k.cruz(0, y + 5.8, 0, 1.8);
    })));
    k.parte('absideOeste', () => k.em(0, 0, z0 + 12.2, () => { k.tubo(4.9, 4, 11, 'pedra', 20, -PI / 2, PI); k.em(0, 11, 0, () => k.revolucao([[0, 5], [5.3, 0], [5.3, 0.4], [0, 5.4]], 20, -PI / 2, PI, 'telhado')); [-0.7, 0, 0.7].forEach(t => k.em(0, 0, 0, () => k.caixa(0, 5.4, 4.4, 1.2, 3.2, 1.2, 'vidro'), t)); }));
    k.parte('paraiso', () => k.em(0, 0, z0 + 24, () => {
      const W = 30, D = 23; k.em(0, 0, D / 2, () => k.parede(W, 5.6, 0.7, [{ x: 0, w: 3, h: 4.3, moldura: 0.5 }, ...[-12, -9, -6, 6, 9, 12].map(x => ({ x, y: 1.6, w: 1.9, h: 2.6 }))]));
      k.espelha(() => { k.em(W / 2, 0, 0, () => k.parede(D, 5.6, 0.7, espaco(7, -9, 9).map(x => ({ x, y: 1.6, w: 1.9, h: 2.6 }))), PI / 2); k.em(W / 2 - 4.4, 0, -0.5, () => k.parede(D - 8, 5, 0.6, espaco(6, -6.2, 6.2).map(x => ({ x, y: 1, w: 1.6, h: 2.8 }))), PI / 2); k.em(W / 2 - 2.2, 5.4, -0.5, () => k.duasAguas(6, 2.4, D + 1, 'telhado', 0.3)); });
      k.em(0, 0, D / 2 - 4.4, () => k.parede(W - 8, 5, 0.6, espaco(8, -9, 9).map(x => ({ x, y: 1, w: 1.6, h: 2.8 })))); k.em(0, 5.4, D / 2 - 2.2, () => k.duasAguas(6, 2.4, W + 1.2, 'telhado', 0.3), PI / 2);
      k.cil(0, 0, -1.5, 1.9, 1.9, 0.8, 'detalhe', 20); k.cil(0, 0.8, -1.5, 0.3, 0.3, 1.2, 'detalhe', 10);
    }));
    k.parte('chao', () => { [[-25, 40], [25, 36], [-26, 8], [27, -4], [-24, -34], [23, -46], [-14, -52], [26, 18]].forEach(([x, z], i) => k.arvore(x, z, 8 + (i % 3) * 2)); });
    k.parte('gente', () => k.gente([[0, 48], [1, 49.4], [-6, 54], [0, 14], [22, 50]]));
  },
};

export const pisa = {
  cores: { pedra: '#efe9dc', detalhe: '#fbf7ee', telhado: '#c9bfae', chao: '#a9b083', cor2: '#8fa0a8' },
  vista: { az: 8, el: 8, zoom: 1.05 }, corte: { eixo: 'z', em: 0 }, vistaCorte: { az: 8, el: 8, zoom: 1.05 }, planta: 4, plantaZoom: 1,
  construir(k) {
    k.chao(34, 34, 1.2);
    k.parte('fosso', () => { k.tubo(14.5, 13.8, 0.7, 'detalhe', 40); });
    const re = 7.4, ri = 3.7;
    k.em(0, -0.6, 0, () => {
      k.parte('base', () => {
        k.cil(0, 0, 0, 9.6, 9.6, 0.7, 'detalhe', 48); k.em(0, 0.7, 0, () => { k.tubo(re, ri, 11, 'pedra', 48); k.gira(15, i => { k.coluna(0, 0, re + 0.35, 8.4, 0.42, 'corintia', 'detalhe', { lisa: 1, seg: 12 }); k.em(0, 8.2, re + 0.2, () => k.arquivolta(2.45, 0.42, 0.7, 'pleno', 'detalhe', 10), PI / 15); if (i % 2) k.em(0, 0, 0, () => k.em(0, 5.2, re, () => k.caixa(0, 0, 0, 1.3, 1.3, 0.3, 'cor2', 0), 0, 1, 0, PI / 4), PI / 15); }); k.em(0, 10.4, 0, () => k.tubo(re + 0.9, re - 0.3, 0.6, 'detalhe', 48)); });
      });
      k.parte('galerias', () => { for (let a = 0; a < 6; a++) k.em(0, 11.7 + a * 6, 0, () => { k.tubo(re + 0.8, re - 1.9, 0.45, 'detalhe', 48); k.gira(30, () => { k.cil(0, 0.45, re + 0.35, 0.21, 0.19, 3.3, 'detalhe', 8); k.caixa(0, 3.7, re + 0.2, 0.6, 0.4, 0.8, 'detalhe'); k.em(0, 4.1, re + 0.3, () => k.arquivolta(1.16, 0.32, 0.6, 'pleno', 'detalhe', 6), PI / 30); }); k.em(0, 5.2, 0, () => k.tubo(re + 0.7, re - 1.9, 0.8, 'detalhe', 48)); }); });
      k.parte('cilindro', () => k.em(0, 11.7, 0, () => { k.tubo(re - 1.2, re - 1.9, 36, 'pedra', 40); k.tubo(ri + 0.7, ri, 36, 'pedra', 40); }));
      k.parte('escada', () => { const n = 251, voltas = 5.2; for (let i = 0; i < n; i++) k.em(0, 1 + i * 0.184, 0, () => k.caixa(0, 0, (re - 1.9 + ri + 0.7) / 2, 0.62, 0.36, re - 1.9 - ri - 0.7, 'cor2'), (i / n) * voltas * TAU); });
      k.parte('campanario', () => k.em(0, 47.7, 0, () => { k.gira(6, () => { k.tubo(5.6, 4.7, 5.6, 'pedra', 6, -0.24, 0.48); k.em(0, 3.4, 5.15, () => k.arquivolta(2.7, 0.5, 0.9, 'pleno', 'detalhe'), PI / 6); for (const s of [-1, 1]) k.em(0, 0, 0, () => k.cil(0, 0, 5.8, 0.2, 0.18, 4.6, 'detalhe', 8), s * 0.2); }); k.em(0, 5.4, 0, () => k.tubo(6, 4.6, 1.6, 'pedra', 40)); k.em(0, 7, 0, () => k.tubo(6.4, 4.6, 0.5, 'detalhe', 40)); k.gira(6, () => { k.cil(0, 1.7, 5.1, 0.9, 0.35, 1.3, 'ouro', 12); }, PI / 6); }));
    }, 0, 1, 0, -(3.97 * PI) / 180);
    k.parte('prumo', () => k.cil(0, 0, 0, 0.16, 0.16, 56, 'fantasma', 8));
    k.parte('gente', () => k.gente([[11, 6], [12, 7], [-10, 9], [5, 13]]));
  },
};
