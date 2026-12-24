import { espaco, lista, TAU } from '../kit.js';
const { PI, sin, cos, sqrt } = Math;

export const florenca = {
  cores: { pedra: '#ece5d6', detalhe: '#f8f3e8', telhado: '#b5543a', cor1: '#c98d84', cor2: '#48695c', chao: '#cbbfa7', vidro: '#6d8b9b' },
  vista: { az: 128, el: 20 }, corte: { eixo: 'x', em: 0 }, vistaCorte: { az: 82, el: 9 }, planta: 6, sol: [0.75, 0.75, -0.3],
  construir(k) {
    k.chao(118, 176, 2);
    const zc = -34, r = 22.6, y0 = 53; // centro do octógono, raio interno (vértice), nascença da cúpula
    const oct = (R, ri, h, mat, a = PI / 8) => k.tubo(R, ri, h, mat, 8, a), face = R => R * cos(PI / 8), lado = R => 2 * R * sin(PI / 8);
    const faixas = (L, ys, z) => ys.forEach(y => k.caixa(0, y, z, L, 0.55, 0.16, 'cor2'));
    k.parte('nave', () => {
      const n = 4, L = 78, tr = L / n, z0 = 50, zs = espaco(n, z0 - tr / 2, z0 - L + tr / 2), zm = z0 - L / 2;
      k.espelha(() => {
        k.em(9.2, 0, zm, () => k.parede(L, 41, 1.6, zs.flatMap(z => [{ x: zm - z, w: 15, h: 24, t: 'ogival' }, { x: zm - z, y: 32, w: 5, h: 5, t: 'circulo', vidro: 1 }])), PI / 2);
        k.em(19.6, 0, zm, () => { k.parede(L, 26, 1.7, zs.map(z => ({ x: zm - z, y: 6, w: 3, h: 13, t: 'ogival', vidro: 1, mont: 2, moldura: 0.6 }))); faixas(L, [2, 4.6, 20.5, 22.4, 24.4], 0.9); espaco(9, -L / 2, L / 2).forEach(x => { k.caixa(x, 0, 0.9, 1.6, 26, 0.9, 'detalhe'); k.caixa(x, 2, 1.4, 0.7, 20, 0.12, 'cor2'); }); k.caixa(0, 26, 0.4, L, 1.4, 1.8, 'detalhe'); }, PI / 2);
        k.em(9.9, 26, zm, () => k.umaAgua(10.4, 5.4, 1.2, L, 'telhado')); k.em(10, 38.4, zm, () => { faixas(L, [0, 1.5], 0.1); k.caixa(0, 2.4, 0.3, L, 1.2, 1.6, 'detalhe'); }, PI / 2);
        for (let i = 0; i <= n; i++) k.caixa(9.2, 0, z0 - tr * i, 2.8, 25, 2.8, 'pedra');
        zs.forEach(z => k.em(14.4, 17, z, () => k.aresta(9, tr, 0.4, 'pleno')));
      });
      zs.forEach(z => k.em(0, 26, z, () => k.em(0, 0, 0, () => k.aresta(17, tr, 0.4, 'ogival', 'pedra', 0.3), 0, [1, 0.92, 1]))); k.em(0, 41, zm, () => k.duasAguas(21.6, 6, L, 'telhado'));
    });
    k.parte('fachada', () => k.em(0, 0, 51, () => {
      k.parede(0, 0, 2, [{ x: 0, w: 5.6, h: 10, t: 'ogival', moldura: 1 }, { x: -14.4, w: 4, h: 8, t: 'ogival', moldura: 0.8 }, { x: 14.4, w: 4, h: 8, t: 'ogival', moldura: 0.8 }, { x: 0, y: 28, w: 7, h: 7, t: 'circulo', vidro: 1 }, ...[-14.4, 14.4].map(x => ({ x, y: 18.6, w: 4, h: 4, t: 'circulo', vidro: 1 }))], 'detalhe', [[-21, 0], [21, 0], [21, 29], [11.4, 31.4], [11.4, 43], [0, 49], [-11.4, 43], [-11.4, 31.4], [-21, 29]]);
      for (const x of [-20.4, -9.4, 9.4, 20.4]) { k.caixa(x, 0, 1.3, 2.4, Math.abs(x) > 12 ? 30 : 42, 1.4, 'detalhe'); for (const d of [-0.6, 0.6]) k.caixa(x + d, 2, 2.05, 0.3, Math.abs(x) > 12 ? 26 : 38, 0.12, 'cor2'); }
      for (const y of [13.4, 16, 25.6]) k.caixa(0, y, 1.1, 41, 0.6, 0.4, 'cor2'); for (const y of [15, 25]) k.caixa(0, y, 1.1, 41, 0.35, 0.5, 'cor1'); k.em(0, 31.5, 1.2, () => k.anel(4.4, 0.8, 0.6, 'cor1', 36));
      [[0, 7.8], [-14.4, 6], [14.4, 6]].forEach(([x, w]) => k.em(x, x ? 8 : 10, 1.3, () => k.placa([[-w / 2, 0], [w / 2, 0], [0, w * 0.6]], null, 0.6, 'cor1')));
    }));
    k.em(0, 0, zc, () => {
      k.parte('octogono', () => {
        // oito maciços de canto; arcos para a nave e as três tribunas
        k.gira(8, i => { k.em(0, 0, 0, () => { k.em(0, 0, face(r) + 2.6, () => k.parede(lado(r) + 4.2, 40, 5.2, i % 2 ? [{ x: 0, w: 3, h: 9, t: 'ogival' }] : [{ x: 0, w: 14.6, h: 33, t: 'ogival' }])); }); });
        k.em(0, 40, 0, () => { oct(r + 5.4, r, 1.6, 'detalhe'); });
      });
      k.parte('tambor', () => k.gira(8, () => k.em(0, 41.4, face(r) + 2.2, () => { const l = lado(r) + 3.6; k.parede(l, 12.2, 4.2, [{ x: 0, y: 3, w: 6, h: 6, t: 'circulo', vidro: 1 }]); k.em(0, 6, 2.2, () => k.anel(3.7, 0.8, 0.5, 'detalhe', 32)); for (const y of [0.6, 10.6]) k.caixa(0, y, 2.15, l, 0.5, 0.2, 'cor2'); for (const s of [-1, 1]) { k.caixa(s * (l / 2 - 1.2), 1.4, 2.15, 0.4, 9, 0.16, 'cor2'); k.caixa(s * 5.2, 1.4, 2.15, 0.4, 9, 0.16, 'cor2'); } k.caixa(0, 11.6, 0.6, l + 1.2, 1, 4.6, 'detalhe'); })));
      // cúpula dupla em arco de quinto agudo: raio = 4/5 do diâmetro
      const D = 2 * r, R = 0.8 * D, cx = r - R, oc = 3.4, arc = (d, a0 = 0) => lista(19, i => { const am = Math.acos((oc - cx) / (R + d)), a = a0 + ((am - a0) * i) / 18; return [cx + (R + d) * cos(a), (R + d) * sin(a)]; });
      k.parte('cascaInterna', () => k.em(0, y0, 0, () => k.revolucao([...arc(2.1), ...arc(0).reverse()], 8, PI / 8, TAU, 'pedra', null, 0.3)));
      k.parte('cascaExterna', () => k.em(0, y0, 0, () => k.revolucao([...arc(4.3), ...arc(3.4).reverse()], 8, PI / 8, TAU, 'telhado', null, 0.3)));
      k.parte('nervuras', () => k.em(0, y0, 0, () => { k.gira(8, () => k.em(0, 0, 0, () => k.placa([...arc(5.2), ...arc(2).reverse()], null, 1.5, 'detalhe', 'nervflo'), -PI / 2), PI / 8); }));
      k.parte('correntes', () => { for (const h of [3, 11, 19]) { const x = cx + sqrt((R + 2.7) ** 2 - h * h); k.em(0, y0 + h, 0, () => oct(x + 0.5, x - 0.5, 0.9, 'cor2')); } });
      k.parte('lanterna', () => k.em(0, y0 + 33.6, 0, () => {
        oct(5.4, 2.4, 1.6, 'detalhe'); k.gira(8, () => { k.em(0, 1.6, 2.7, () => k.parede(2.3, 10, 0.7, [{ x: 0, y: 0.6, w: 1.1, h: 8, vidro: 1 }])); }); k.gira(8, () => { k.caixa(0, 1.6, 3.5, 0.6, 8.6, 1.4, 'detalhe'); k.caixa(0, 1.6, 4.6, 0.6, 5.2, 1.2, 'detalhe'); k.pinaculo(0, 6.6, 4.6, 0.7, 2.4, 'detalhe'); }, PI / 8);
        k.em(0, 11.6, 0, () => { oct(3.9, 0.2, 1, 'detalhe'); k.cone(0, 1, 0, 3, 7.4, 'detalhe', 16); }); k.esfera(0, 21, 0, 1.2, 'ouro'); k.cruz(0, 22, 0, 2.6);
      }));
      k.parte('tribunas', () => k.gira(3, () => k.em(0, 0, 29, () => {
        const T = 15.6; k.tubo(T, T - 1.6, 26, 'pedra', 5, -PI / 2, PI); k.gira(5, () => { k.em(0, 0, T * cos(PI / 10) + 0.05, () => { const l = 2 * T * sin(PI / 10); faixas(l, [2, 4.6, 20.5, 22.4, 24.4], 0.1); k.caixa(0, 7, 0, 2.2, 10, 0.4, 'vidro'); k.em(0, 15.4, 0.1, () => k.arquivolta(2.2, 0.7, 0.4, 'ogival', 'detalhe', 8)); k.caixa(l / 2, 0, 0, 1.6, 26, 1, 'detalhe'); k.caixa(-l / 2, 0, 0, 1.6, 26, 1, 'detalhe'); }); }, -PI / 2 + PI / 10, PI);
        k.em(0, 26, 0, () => { k.tubo(T + 0.8, T - 1.6, 1.2, 'detalhe', 5, -PI / 2, PI); k.revolucao([[T - 5, 5], [T + 0.4, 1.2], [T + 0.4, 1.7], [T - 5, 5.5]], 5, -PI / 2, PI, 'telhado', null, 0.01); k.tubo(T - 4, T - 5.4, 8, 'pedra', 5, -PI / 2, PI); k.em(0, 8, 0, () => { const e = lista(11, i => [(T - 3.7) * cos((PI / 2) * (i / 10)), 9.6 * sin((PI / 2) * (i / 10))]), q = lista(11, i => [(T - 4.6) * cos((PI / 2) * (i / 10)), 8.7 * sin((PI / 2) * (i / 10))]); k.revolucao([...e, ...q.reverse()], 5, -PI / 2, PI, 'telhado', null, 0.3); }); });
      }), PI / 2, PI * 1.5));
      k.parte('exedras', () => { k.gira(4, () => k.em(0, 0, face(r) + 5, () => { k.tubo(5.4, 0.1, 33, 'pedra', 12, -PI / 2, PI); k.gira(5, () => k.caixa(0, 26.4, 5.3, 0.8, 5.4, 0.4, 'cor2'), -1.2, 3); k.em(0, 33, 0, () => k.revolucao([[0, 0], [6, 0], [0, 3.6]], 12, -PI / 2, PI, 'telhado', null, 0.4)); }), PI / 4); });
    });
    k.parte('campanario', () => k.em(31.5, 0, 45, () => {
      const l = 12.6; let y = 0; [[16, 0], [15, 0], [13.6, 2], [13.6, 2], [22, 3]].forEach(([h, v], i) => { k.gira(4, () => k.em(0, y, l / 2 - 0.9, () => { k.parede(l, h, 1.8, v === 3 ? [{ x: 0, y: 4, w: 6, h: 14, t: 'ogival', mont: 3, moldura: 0.6 }] : v === 2 ? [-2.7, 2.7].map(x => ({ x, y: 3, w: 2.6, h: 8, t: 'ogival', mont: 2, moldura: 0.4 })) : [], 'detalhe'); k.caixa(0, h - 1.1, 0.9, l, 1, 0.5, 'detalhe'); k.caixa(0, 0.6, 0.95, l - 2, 0.5, 0.14, 'cor2'); k.caixa(0, h - 2, 0.95, l - 2, 0.5, 0.14, 'cor1'); if (!v) for (const yy of [0.34, 0.6]) k.caixa(0, h * yy, 0.95, l - 3, 0.4, 0.14, 'cor2'); }));
        for (const [a, b] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) k.em((a * l) / 2, y, (b * l) / 2, () => k.cil(0, 0, 0, 1.5, 1.5, h, i % 2 ? 'detalhe' : 'pedra', 8)); k.caixa(0, y + h - 0.5, 0, l - 1, 0.5, l - 1, 'pedra'); y += h; });
      k.caixa(0, y, 0, l + 4.4, 2, l + 4.4, 'detalhe'); k.caixa(0, y + 2, 0, l + 5, 0.7, l + 5, 'cor1'); k.piramide(0, y + 2.6, 0, l, l, 2, 'telhado');
    }));
    k.parte('gente', () => k.gente([[0, 60], [2, 61], [-14, 64], [12, 66], [38, 60], [0, 20], [2, -34], [44, 10]]));
  },
};

export const tempietto = {
  cores: { pedra: '#ddd0b8', detalhe: '#efe6d3', telhado: '#8a959a', cor1: '#a8a196', chao: '#c5b89f' },
  vista: { az: 20, el: 14 }, corte: { eixo: 'x', em: 0 }, planta: 3,
  construir(k) {
    k.chao(15, 15, 0.8);
    k.parte('degraus', () => { for (let i = 0; i < 3; i++) k.cil(0, i * 0.22, 0, 5.6 - i * 0.35, 5.6 - i * 0.35, 0.22, 'pedra', 64); k.cil(0, 0.66, 0, 4.75, 4.75, 0.3, 'detalhe', 64); for (let i = 0; i < 4; i++) k.caixa(0, 0, 5.2 - i * 0.02 - i * 0.24 + 0.7, 1.9, 0.24 * (i + 1), 0.9 - i * 0.05, 'detalhe'); });
    const y0 = 0.96;
    k.parte('colunas', () => k.gira(16, () => k.coluna(0, y0, 4.2, 3.7, 0.23, 'toscana', 'cor1', { lisa: 1, seg: 20 }), PI / 16));
    k.parte('entablamento', () => k.em(0, y0 + 3.7, 0, () => { k.tubo(4.5, 2.6, 0.3, 'pedra', 64); k.em(0, 0.3, 0, () => { k.tubo(4.42, 2.6, 0.4, 'pedra', 64); k.gira(48, () => { for (const d of [-0.07, 0, 0.07]) k.caixa(d, 0.02, 4.45, 0.045, 0.36, 0.1, 'detalhe'); }); }); k.em(0, 0.7, 0, () => k.tubo(4.85, 2.6, 0.22, 'detalhe', 64)); }));
    k.parte('balaustrada', () => k.em(0, y0 + 4.62, 0, () => { k.tubo(4.45, 4.15, 0.14, 'detalhe', 64); k.gira(64, i => (i % 4 === 0 ? k.caixa(0, 0.14, 4.3, 0.26, 0.62, 0.26, 'detalhe') : k.revolucao([[0, 0], [0.07, 0], [0.045, 0.14], [0.1, 0.3], [0.05, 0.5], [0.07, 0.62], [0, 0.62]].map(([r, y]) => [r, y + 0.14]), 8, 0, TAU, 'detalhe', 'balt')), PI / 16); }));
    k.parte('balaustrada', () => { k.gira(64, i => i % 4 && k.em(0, y0 + 4.62, 4.3, () => k.revolucao([[0, 0.14], [0.07, 0.14], [0.045, 0.28], [0.1, 0.44], [0.05, 0.64], [0.07, 0.76], [0, 0.76]], 8, 0, TAU, 'detalhe', 'balu')), PI / 16); k.em(0, y0 + 5.38, 0, () => k.tubo(4.47, 4.13, 0.14, 'detalhe', 64)); });
    k.parte('cela', () => {
      const n = 16, p = TAU / n; k.em(0, y0, 0, () => { for (let i = 0; i < n; i++) { const porta = i % 4 === 0; if (porta) { k.tubo(3, 2.3, 0.01, 'pedra', 6, p * i - p / 2, p); k.em(0, 2.7, 0, () => k.tubo(3, 2.3, 1.2, 'pedra', 6, p * i - p / 2, p)); } else k.tubo(3, 2.3, 3.9, 'pedra', 6, p * i - p / 2, p); } k.gira(16, () => k.caixa(0, 0, 3.02, 0.3, 3.7, 0.16, 'detalhe'), PI / 16); });
      k.em(0, y0 + 3.9, 0, () => { for (let i = 0; i < n; i++) { if (i % 2 === 0) { k.tubo(3, 2.3, 0.7, 'pedra', 6, p * i - p / 2, p); k.em(0, 2.5, 0, () => k.tubo(3, 2.3, 0.7, 'pedra', 6, p * i - p / 2, p)); k.em(0, 0, 0, () => { k.caixa(0, 0.7, 2.62, 0.8, 1.8, 0.1, 'vidro'); k.em(0, 2.1, 2.9, () => k.arquivolta(0.8, 0.12, 0.16, 'pleno', 'detalhe', 8)); }, p * i); } else k.tubo(3, 2.3, 3.2, 'pedra', 6, p * i - p / 2, p); } k.gira(16, () => k.caixa(0, 0.9, 3.02, 0.26, 2, 0.16, 'detalhe'), PI / 16); });
    });
    k.parte('cupula', () => k.em(0, y0 + 7.1, 0, () => { k.tubo(3.35, 2.3, 0.35, 'detalhe', 64); k.em(0, 0.35, 0, () => { k.cupula(3.05, 2.95, 0.42, { seg: 56 }); k.gira(16, () => k.em(0, 0, 0, () => k.placa([...lista(11, i => [3.13 * cos((PI / 2) * (i / 10.6)), 3.03 * sin((PI / 2) * (i / 10.6))]), ...lista(11, i => [2.9 * cos((PI / 2) * (i / 10.6)), 2.8 * sin((PI / 2) * (i / 10.6))]).reverse()], null, 0.16, 'telhado', 'nervt')), PI / 16); k.cil(0, 2.9, 0, 0.4, 0.28, 0.5, 'detalhe', 16); k.esfera(0, 3.7, 0, 0.36, 'detalhe'); k.cruz(0, 4, 0, 1); }); }));
    k.parte('cripta', () => k.em(0, -0.0, 0, () => { k.cil(0, 0.96, 0, 0.5, 0.5, 0.06, 'ouro', 24); k.caixa(0, 0.96, -1.7, 1.4, 1, 0.6, 'detalhe'); }));
    k.parte('gente', () => k.gente([[3.4, 6.4], [4, 6], [-6, 3]]));
  },
};
