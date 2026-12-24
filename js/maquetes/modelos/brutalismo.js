import { espaco, lista, TAU } from '../kit.js';
const { PI, sin, cos, abs } = Math;
const semente = s => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;

export const wotruba = {
  cores: { pedra: '#b9b4a9', detalhe: '#a9a499', cor2: '#c6c1b6', vidro: '#8fa9b3', madeira: '#8d6a4a', chao: '#9ba07d', cor1: '#8a857b' },
  vista: { az: 32, el: 15 }, corte: { eixo: 'x', em: 0 }, planta: 3, poche: '#c4311f',
  construir(k) {
    const r = semente(1976); let n = 0; const tons = ['pedra', 'detalhe', 'cor2'];
    const b = (parte, x, y, z, w, h, d) => k.parte(parte, () => { k.caixa(x, y, z, w, h, d, tons[n % 3]); n++; });
    k.chao(46, 44, 1.2);
    k.parte('plataforma', () => { k.caixa(0, 0, 0, 31, 0.8, 25, 'cor1'); k.escada(3, 0, 15.6, 9, 4, 0.7, 0.2, 'cor1'); });
    const y = 0.8, X = 10.6, Z = 7.8;
    // 1) blocos de pé: anel irregular em torno do espaço interno, com frestas de vidro
    const lado = (L, fx, porta) => { let t = -L / 2; while (t < L / 2 - 0.6) { const w = 1.3 + r() * 1.5, h = 4.6 + r() * 6.6, d = 1.3 + r() * 1.7, o = (r() - 0.4) * 1.7; const c = t + w / 2; if (!(porta && abs(c - 2.4) < 1.6)) fx(c, w, h, d, o); t += w + 0.34 + r() * 0.42; } };
    const viga = [];
    lado(2 * X, (c, w, h, d, o) => { b('blocosPe', c, y, Z + o, w, h, d); viga.push([c, h, Z + o, w, d]); }, 1);
    lado(2 * X, (c, w, h, d, o) => { b('blocosPe', c, y, -Z - o, w, h, d); viga.push([c, h, -Z - o, w, d]); });
    lado(2 * Z - 2, (c, w, h, d, o) => { b('blocosPe', X + o, y, c, d, h, w); viga.push([X + o, h, c, d, w]); });
    lado(2 * Z - 2, (c, w, h, d, o) => { b('blocosPe', -X - o, y, c, d, h, w); viga.push([-X - o, h, c, d, w]); });
    // 2) blocos em balanço apoiados no topo dos primeiros
    viga.forEach(([x, h, z, w, d], i) => { if (i % 2 === 0) { const hh = 1.2 + r() * 2.6; b('blocosTopo', x * (0.94 + r() * 0.1), y + h, z * (0.94 + r() * 0.12), w + r() * 1.6, hh, d + r() * 1.5); if (i % 4 === 0) b('blocosTopo', x * 0.9, y + h + hh, z * 0.9, w * (0.7 + r() * 0.4), 1 + r() * 2, d * (0.7 + r() * 0.5)); } });
    // 3) cobertura: grandes blocos horizontais em alturas desencontradas
    for (const [x, z, w, d, h, a] of [[-6.8, -3.4, 7, 7.6, 1.6, 9.4], [0.4, -4, 6.8, 6.4, 2, 11], [7, -3.6, 6, 7, 1.5, 9.8], [-6.4, 4, 7.4, 6.6, 1.5, 10.4], [0.8, 3.4, 6.6, 7.8, 1.7, 9.2], [7.2, 4, 6, 6.8, 1.9, 10.8]]) b('cobertura', x, y + a, z, w, h, d);
    for (const [x, z, w, d, h, a] of [[-3, -1, 3, 3.4, 2.4, 12.4], [2.6, -3, 2.4, 2.8, 3, 12.8], [5.4, 1.6, 3, 2.2, 1.8, 12.4], [-6, 2.6, 2.6, 3, 2, 11.8]]) b('cobertura', x, y + a, z, w, h, d);
    // 4) blocos soltos no terreno completam exatamente 152
    let g = 0; while (n < 152) { const a = g * 2.39996, R = 11.2 + (g % 7) * 0.62, x = cos(a) * R * 1.12, z = sin(a) * R * 0.86; g++; if (z > 7 && x > -2.6 && x < 8.4) continue; const h = 0.9 + r() * 3.4; b('blocosBaixos', x, y, z, 0.9 + r() * 1.7, h, 0.9 + r() * 1.6); }
    k.parte('vidro', () => { for (const s of [-1, 1]) { k.caixa(0, y, s * (Z - 0.2), 2 * X - 1, 9, 0.12, 'vidro'); k.caixa(s * (X - 0.2), y, 0, 0.12, 9, 2 * Z - 1, 'vidro'); } });
    k.parte('altar', () => { k.caixa(0, y, -4.4, 6, 0.3, 4, 'cor1'); k.caixa(0, y + 0.3, -4.6, 2.2, 1, 1, 'cor2'); k.cruz(1.9, y + 0.3, -5.6, 3.6, 'cor1'); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) k.caixa(s * 3, y, 0.4 + i * 1.05, 4.2, 0.45, 0.42, 'madeira'); });
    k.parte('chao', () => [[-19, -16], [19, -15], [-20, 6], [20, 12], [-15, -19]].forEach(([x, z], i) => k.arvore(x, z, 6 + (i % 3) * 1.6)));
    k.parte('gente', () => { k.gente([[4, 18], [5.2, 18.6], [-9, 17]]); k.gente([[0.8, -1.4]], y); });
    this.blocos = n;
  },
};

export const masp = {
  cores: { pedra: '#a7a39b', detalhe: '#c4c0b7', cor1: '#c3271c', vidro: '#a9c0c4', cor2: '#8b877f', chao: '#a9a08c', madeira: '#8d6a4a', ouro: '#d9a32e' },
  vista: { az: 26, el: 13 }, corte: { eixo: 'x', em: 0 }, vistaCorte: { az: 70, el: 9 }, planta: 17, poche: '#2b2b2a',
  construir(k) {
    const V = 74, P = 30, LP = 4; // vão livre, profundidade, largura dos pilares
    // terreno: Av. Paulista na frente (y=0) e queda para a Nove de Julho atrás
    k.parte('chao', () => { k.caixa(0, -11, 28, 100, 11, 26, 'chao'); k.caixa(0, -14, -4, 100, 3.6, 90, 'chao'); k.caixa(0, 0, 34, 100, 0.2, 12, 'cor2'); });
    k.parte('subsolo', () => {
      k.caixa(0, -0.6, 0, 78, 0.6, 32, 'detalhe'); for (const y of [-5.4]) k.caixa(0, y, 0, 78, 0.5, 32, 'detalhe'); k.em(0, -10.4, -16, () => k.parede(78, 9.8, 0.5, espaco(13, -36, 36).flatMap(x => [0.6, 5.6].map(y => ({ x, y, w: 5, h: 3.4, t: 'reto', vidro: 1 }))))); for (const s of [-1, 1]) k.caixa(s * 38.7, -10.4, 0, 0.6, 9.8, 32); espaco(7, -32, 32).forEach(x => [-8, 0, 8].forEach(z => k.caixa(x, -10.4, z, 0.6, 9.8, 0.6, 'cor2')));
      for (let i = 0; i < 9; i++) k.caixa(-18, -10.4, -4 + i * 1.6, 20, 0.5 + i * 0.42, 1.6, 'madeira'); k.em(0, 0, -15.8, () => k.balaustrada(78, 1.1, 'cor2', 1.6)); k.espelha(() => k.caixa(30, -0.0, -6, 12, 0.5, 10, 'chao'));
    });
    k.parte('vaoLivre', () => { k.caixa(0, 0, 0, 78, 0.12, 31, 'cor2'); k.caixa(0, 0.12, 0, V - 6, 0.1, 24, 'fantasma'); });
    k.parte('porticos', () => k.espelhaZ(() => { for (const s of [-1, 1]) k.caixa(s * (V / 2), 0, 11, LP * 0.62, 25.4, 4, 'cor1'); k.caixa(0, 21.9, 11, V + LP * 0.62, 3.5, 2.5, 'cor1'); }));
    k.parte('vigasInternas', () => k.espelhaZ(() => k.caixa(0, 8.9, 5, V, 3.5, 2.5, 'detalhe')));
    k.parte('lajes', () => { k.caixa(0, 8.2, 0, 70, 0.7, P, 'pedra'); k.caixa(0, 14.4, 0, 70, 0.6, P, 'pedra'); k.caixa(0, 21, 0, 70, 0.7, P, 'pedra'); });
    k.parte('tirantes', () => k.espelhaZ(() => espaco(8, -31, 31).forEach(x => { k.caixa(x, 8.9, 14.2, 0.3, 12.2, 0.3, 'cor2'); k.caixa(x, 15, 11, 0.16, 7, 0.4, 'cor2'); })));
    k.parte('fachada', () => { k.espelhaZ(() => { for (const [y, h] of [[8.9, 5.5], [15, 6]]) { k.caixa(0, y, 14.8, 69.6, h, 0.1, 'vidro'); espaco(36, -34.8, 34.8).forEach(x => k.caixa(x, y, 14.9, 0.14, h, 0.24, 'cor2')); } }); k.espelha(() => { for (const [y, h] of [[8.9, 5.5], [15, 6]]) k.caixa(34.8, y, 0, 0.1, h, P - 0.6, 'vidro'); }); });
    k.parte('cavaletes', () => { const c = ['cor1', 'ouro', 'madeira', 'chao', 'cor2']; let i = 0; for (const z of [-9, -5, -1, 3, 7]) espaco(13, -30, 30).forEach(x => { k.caixa(x + (i % 2) * 1.2, 15, z, 0.5, 0.42, 0.42, 'pedra'); k.caixa(x + (i % 2) * 1.2, 15.3, z, 1.5, 2.3, 0.06, 'vidro'); k.caixa(x + (i % 2) * 1.2, 16, z + 0.06, 0.8 + (i % 3) * 0.24, 0.9 + ((i * 7) % 4) * 0.2, 0.08, c[i % 5]); i++; }); });
    k.parte('escada', () => { for (let i = 0; i < 24; i++) k.caixa(-27 + i * 0.36, i * 0.36, -9, 0.4, 0.16, 2.6, 'cor1'); k.caixa(-31, 0.1, -3, 4.2, 8, 4.2, 'vidro'); });
    k.parte('agua', () => k.caixa(22, 21.7, 0, 0.01, 0.01, 0.01, 'agua'));
    k.parte('gente', () => { k.gente([[0, 6], [2, 5], [3, 5.6], [-12, 8], [14, -4], [15, -5], [-20, 20], [8, 24], [26, 22], [-6, -10]], 0.12); k.gente([[-10, 1], [4, 5], [18, -3]], 15); });
  },
};
