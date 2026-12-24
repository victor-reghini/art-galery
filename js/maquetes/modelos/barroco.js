import { espaco, lista, TAU } from '../kit.js';
const { PI, sin, cos } = Math;

export const karlskirche = {
  cores: { pedra: '#efe7d6', detalhe: '#faf5ea', telhado: '#7fa28c', cor1: '#a5543f', chao: '#c7bfad', cor2: '#c9b48c' },
  vista: { az: 24, el: 13 }, corte: { eixo: 'x', em: 0 }, planta: 4,
  construir(k) {
    k.chao(86, 96, 2);
    const E = [0.8, 1, 1]; // elipse: eixo maior no sentido da nave
    k.parte('corpo', () => {
      k.em(0, 0, -6, () => { k.gira(8, i => { }, 0); k.em(0, 0, 0, () => { for (let i = 0; i < 8; i++) { const p = TAU / 8; k.tubo(19.5, 14.6, 23, 'pedra', 6, p * i + 0.22, p - 0.44); k.em(0, i % 2 ? 11 : 17, 0, () => k.tubo(19.5, 14.6, i % 2 ? 12 : 6, 'pedra', 4, p * i - 0.221, 0.442)); } k.em(0, 22, 0, () => k.tubo(20.2, 14.2, 1.6, 'detalhe', 56)); }, 0, E); });
      k.espelha(() => { k.em(19.4, 0, -6, () => { k.parede(21, 20, 1.4, [-6, 0, 6].map(x => ({ x, y: 6, w: 2.6, h: 7, vidro: 1, moldura: 0.4 }))); espaco(4, -9.6, 9.6).forEach(x => k.caixa(x, 0, 0.8, 1.2, 19, 0.5, 'detalhe')); k.caixa(0, 19, 0.6, 21.6, 1.2, 2, 'detalhe'); }, PI / 2); for (const z of [4.4, -16.4]) k.em(14, 0, z, () => k.parede(12, 20, 1.4, z > 0 ? [] : [{ x: 0, y: 6, w: 2.6, h: 7, vidro: 1 }])); });
      k.em(0, 20.4, -6, () => k.placa([[-20, -11], [20, -11], [20, 11], [-20, 11]], [lista(40, i => [12 * cos((TAU * i) / 40), 15 * 0.72 * sin((TAU * i) / 40)])], 0.8, 'telhado'), 0, 1, PI / 2);
    });
    k.parte('coro', () => { k.espelha(() => k.caixa(8.6, 0, -30, 1.6, 21, 15)); k.em(0, 13, -30, () => k.berco(15.6, 15, 0.7, 'pleno', 'pedra')); k.em(0, 21, -30, () => k.duasAguas(20, 5, 15.6, 'telhado', 0.4)); k.em(0, 0, -37.4, () => { k.tubo(9.4, 7.8, 17, 'pedra', 20, PI / 2, PI); k.em(0, 17, 0, () => k.cupula(9.6, 6, 0.8, { ini: PI / 2, arco: PI, seg: 20 })); }); k.caixa(0, 0, -36, 5, 2.4, 2.4, 'cor2'); k.em(0, 9, -42, () => { k.gira(18, i => k.caixa(0, 0, 0, 0.18, i % 2 ? 3 : 4.4, 0.18, 'ouro'), 0, 0); for (let i = 0; i < 18; i++) k.em(0, 0, 0, () => k.caixa(0, 1.2, 0, 0.2, i % 2 ? 2.6 : 4, 0.2, 'ouro'), 0, 1, 0, (TAU * i) / 18); k.esfera(0, 0, 0, 0.9, 'ouro'); }); });
    const el = fn => k.em(0, 23.6, -6, fn, 0, E);
    k.parte('tambor', () => el(() => { const n = 8, p = TAU / n; for (let i = 0; i < n; i++) { k.tubo(15.6, 13.2, 15, 'pedra', 6, p * i + 0.17, p - 0.34); k.tubo(15.6, 13.2, 3, 'pedra', 4, p * i - 0.171, 0.342); k.em(0, 11.4, 0, () => k.tubo(15.6, 13.2, 3.6, 'pedra', 4, p * i - 0.171, 0.342)); k.em(0, 0, 0, () => { k.caixa(0, 3, 14.2, 4.6, 8.4, 0.12, 'vidro'); k.em(0, 11, 15.4, () => k.frontao(6.4, 1.6, 1, 'detalhe', 0.4)); }, p * i); for (const d of [-0.12, 0.12]) k.em(0, 0, 0, () => k.coluna(0, 0.6, 16.4, 12.6, 0.62, 'corintia', 'detalhe', { lisa: 1, seg: 14 }), p * (i + 0.5) + d); } k.em(0, 0, 0, () => k.tubo(17.6, 13.2, 0.6, 'detalhe', 56)); k.em(0, 13.2, 0, () => k.tubo(17.6, 13.2, 1.5, 'detalhe', 56)); k.em(0, 15, 0, () => k.tubo(16.2, 13.2, 2.6, 'pedra', 56)); }));
    k.parte('cupula', () => el(() => k.em(0, 17.4, 0, () => { const P = (r, h) => lista(17, i => [r * cos((PI / 2) * (i / 17.6)), h * sin((PI / 2) * (i / 17.6))]); k.revolucao([...P(15.8, 16.8), ...P(15, 16).reverse()], 56, 0, TAU, 'telhado', null, 0.4); k.gira(16, () => k.em(0, 0, 0, () => k.placa([...P(16.1, 17.1), ...P(15.4, 16.4).reverse()], null, 0.7, 'telhado', 'nervkar'), -PI / 2), PI / 16); k.gira(8, () => { k.em(0, 5.6, 14.6, () => k.anel(1.1, 0.5, 1.4, 'detalhe', 18), 0, 1, -0.2); }); })));
    k.parte('afresco', () => el(() => k.em(0, 15.4, 0, () => { const P = (r, h) => lista(17, i => [r * cos((PI / 2) * (i / 18)), h * sin((PI / 2) * (i / 18))]); k.revolucao([...P(13.6, 13.6), ...P(13.1, 13.1).reverse()], 48, 0, TAU, 'cor2', null, 0.4); })));
    k.parte('lanterna', () => el(() => k.em(0, 33.4, 0, () => { k.cil(0, 0, 0, 3.4, 3.2, 1, 'detalhe', 24); k.tubo(2.4, 1.8, 7, 'detalhe', 8, PI / 8); k.gira(8, () => { k.caixa(0, 2, 2.2, 1, 4, 0.3, 'vidro'); k.caixa(0, 1, 2.7, 0.4, 5.6, 0.8, 'detalhe'); }); k.em(0, 7, 0, () => { k.cupula(3, 2.6, 0.4, { seg: 24 }); k.cil(0, 2.4, 0, 0.6, 0.3, 1.8, 'telhado', 12); k.esfera(0, 4.6, 0, 0.7, 'ouro'); k.cruz(0, 5.2, 0, 2.6); }); })));
    k.parte('portico', () => { k.escada(0, 0, 31, 20, 9, 0.75, 0.36, 'detalhe'); k.caixa(0, 0, 19, 20, 3.2, 13); k.em(0, 3.2, 23.4, () => { espaco(6, -8.2, 8.2).forEach(x => k.coluna(x, 0, 0, 13, 0.78, 'corintia', 'detalhe', { lisa: 1 })); k.caixa(0, 13, -2, 19.6, 2, 7, 'detalhe'); k.em(0, 15.4, -1, () => k.frontao(20, 4.6, 5.4, 'detalhe', 0.6)); k.estatua(0, 20.2, 1.4, 3.6); for (const s of [-1, 1]) k.estatua(s * 9, 16, 1.4, 2.6); espaco(7, -4.6, 4.6).forEach((x, i) => k.estatua(x, 15.4, 2, 2.9 - Math.abs(i - 3) * 0.55, 'pedra')); }); k.em(0, 0, 14.6, () => k.parede(40, 22, 2.6, [{ x: 0, y: 3.2, w: 4, h: 9, t: 'pleno', moldura: 0.6 }])); for (const s of [-1, 1]) k.caixa(s * 9.4, 0, 9.4, 2, 22, 9.6); });
    k.parte('colunasTrajano', () => k.espelha(() => k.em(15.4, 0, 20.4, () => {
      k.caixa(0, 0, 0, 6.4, 5.4, 6.4, 'detalhe'); k.cil(0, 5.4, 0, 2.9, 2.6, 1, 'detalhe', 32); k.cil(0, 6.4, 0, 2.15, 1.95, 27, 'cor2', 32);
      const n = 200, v = 9; for (let i = 0; i < n; i++) k.em(0, 6.7 + (i / n) * 26, 0, () => { k.caixa(0, 0, 2.05, 0.72, 0.3, 0.5, 'detalhe'); if (i % 3 === 0) k.caixa(0, 0.9, 2.0, 0.3, 1.3, 0.42, 'pedra'); }, (i / n) * v * TAU);
      k.cil(0, 33.4, 0, 2, 2.9, 1, 'detalhe', 32); k.caixa(0, 34.4, 0, 6, 0.9, 6, 'detalhe'); k.gira(4, () => k.em(2.4, 35.3, 2.4, () => { k.esfera(0, 1, 0, [0.7, 1, 0.7], 'ouro', 10); k.placa([[0, 0], [1.6, 1.8], [0, 2.4]], null, 0.2, 'ouro'); })); k.cil(0, 35.3, 0, 1.4, 1.3, 3, 'detalhe', 16); k.em(0, 38.3, 0, () => k.cupula(1.6, 1.6, 0.3, { seg: 20 })); k.cruz(0, 39.8, 0, 1.6);
    })));
    k.parte('pavilhoes', () => k.espelha(() => k.em(26.6, 0, 14.4, () => {
      k.gira(4, i => k.em(0, 0, 4.6, () => { k.parede(10.4, 17, 1.2, [{ x: 0, w: 5, h: i % 2 ? 9 : 11, moldura: 0.6 }]); for (const s of [-1, 1]) k.caixa(s * 4.3, 0, 0.7, 1.3, 16, 0.5, 'detalhe'); })); k.caixa(0, 16.4, 0, 12, 1.2, 12, 'detalhe'); k.em(0, 17.6, 0, () => { k.gira(4, () => k.em(0, 0, 3.6, () => { k.parede(7.4, 6, 0.9, [{ x: 0, y: 0.8, w: 2.8, h: 4 }]); })); k.gira(4, () => k.em(0, 6, 4, () => k.arquivolta(3.4, 0.9, 1, 'abatido', 'detalhe'))); k.caixa(0, 6, 0, 8.6, 0.7, 8.6, 'detalhe'); });
      k.em(0, 24.2, 0, () => { k.revolucao([[0, 5.4], [0.6, 4.4], [2, 3.4], [3.6, 2], [4.4, 0], [0, 0]].reverse(), 4, PI / 4, TAU, 'telhado', 'pavk', 0.4); k.esfera(0, 5.8, 0, 0.5, 'ouro'); k.cruz(0, 6.2, 0, 1.4); });
    })));
    k.parte('gente', () => k.gente([[0, 38], [-5, 41], [6, 42], [18, 36], [0, -2], [1.4, -4]]));
  },
};

export const saoFrancisco = {
  cores: { pedra: '#f6f1e6', detalhe: '#c4a06f', telhado: '#a9553a', cor1: '#7e8f86', madeira: '#6f7f6a', chao: '#b7a98d', cor2: '#c9b9a0' },
  vista: { az: 26, el: 12 }, corte: { eixo: 'x', em: 0 }, planta: 3,
  construir(k) {
    k.chao(38, 72, 1.6);
    const W = 6.6, H = 13, zf = 17;
    k.parte('adro', () => { k.caixa(0, 0, 21, 27, 0.9, 12, 'cor2'); k.escada(0, 0, 28.4, 10, 5, 0.42, 0.18, 'cor2'); for (const s of [-1, 1]) k.em(s * 9.4, 0.9, 26.8, () => k.caixa(0, 0, 0, 8, 0.8, 0.5, 'cor2')); });
    k.parte('nave', () => k.em(0, 0.9, 0, () => {
      k.caixa(0, -0.9, -8, 2 * W + 1, 0.9, 50, 'cor2');
      k.espelha(() => { k.em(W, 0, 2, () => { k.parede(24, H, 1.1, [{ x: -5, y: 7.4, w: 1.6, h: 3, t: 'abatido', vidro: 1, moldura: 0 }, { x: 5, y: 7.4, w: 1.6, h: 3, t: 'abatido', vidro: 1 }, { x: 0, w: 1.7, h: 3.4, t: 'reto' }]); k.caixa(0, H - 0.5, 0.4, 24, 0.6, 1.3, 'detalhe'); for (const x of [-12, 12]) k.caixa(x, 0, 0.3, 1, H, 1, 'detalhe'); }, PI / 2); });
      k.em(0, 0, -9.8, () => k.parede(2 * W, H, 1, [{ x: 0, w: 6, h: 9.6, moldura: 0.6 }])); k.em(0, H, 2, () => k.duasAguas(2 * W + 2.6, 4.4, 25, 'telhado', 0.3));
    }));
    k.parte('nave', () => k.em(0, 0.9, 14.3, () => k.parede(0, 0, 0.8, [{ x: 0, w: 3.4, h: 6 }], 'pedra', [[-W, 0], [W, 0], [W, H], [0, H + 4], [-W, H]])));
    k.parte('forro', () => k.em(0, 0.9 + H - 2.4, 2, () => { k.arquivolta(2 * W - 1.2, 0.25, 23, 'abatido', 'madeira', 20); k.em(0, 1.9, 0, () => k.caixa(0, 0, 0, 3.4, 0.3, 14, 'ouro')); }));
    k.parte('capela', () => k.em(0, 0.9, -16.6, () => {
      k.espelha(() => { k.em(4.4, 0, 0, () => k.parede(13, 11, 1, [{ x: 0, y: 6, w: 1.4, h: 2.8, t: 'abatido', vidro: 1 }, { x: -3, w: 1.4, h: 3 }]), PI / 2); k.em(8, 0, -1, () => { k.em(1.6, 0, 0, () => k.parede(14.8, 7, 0.8, [-4.4, 0, 4.4].map(x => ({ x, y: 2.6, w: 1.3, h: 2.4, t: 'abatido', vidro: 1 }))), PI / 2); }); });
      k.em(0, 0, -6.4, () => k.parede(9.8, 11, 0.9)); k.em(0, 11, 0, () => k.duasAguas(11.6, 3.6, 14.4, 'telhado', 0.3)); k.espelha(() => { k.em(4.8, 7, -1, () => k.umaAgua(5.9, 2.4, 0.2, 15.6, 'telhado', 0.3)); });
      k.em(0, 8, 0, () => k.berco(7.8, 12, 0.25, 'pleno', 'madeira'));
    }));
    k.parte('retabulo', () => k.em(0, 0.9, -22, () => { k.caixa(0, 0, 0.4, 4, 1.1, 1.4, 'ouro'); k.em(0, 1.1, 0, () => { k.espelha(() => { for (const x of [1.9, 2.9]) { k.cil(x, 0, 0.2, 0.24, 0.2, 5.4, 'ouro', 10); k.caixa(x, 5.4, 0.2, 0.7, 0.4, 0.7, 'ouro'); } }); k.arquivolta(3, 0.6, 0.7, 'pleno', 'ouro'); k.em(0, 5.8, 0.1, () => k.arquivolta(4.4, 0.7, 0.8, 'pleno', 'ouro')); for (let i = 0; i < 4; i++) k.caixa(0, i * 0.7, -0.3 + 0.0, 2.6 - i * 0.55, 0.7, 1.1 - i * 0.2, 'ouro'); k.estatua(0, 2.8, 0, 1.8, 'pedra'); }); }));
    k.parte('sacristia', () => k.em(0, 0.9, -26.6, () => { k.em(0, 0, -3, () => k.parede(20, 8.4, 0.8, [-7, -3.5, 0, 3.5, 7].map(x => ({ x, y: 3, w: 1.4, h: 2.6, t: 'abatido', vidro: 1 })))); for (const s of [-1, 1]) k.caixa(s * 9.6, 0, 0, 0.8, 8.4, 6.6); k.em(0, 8.4, 0, () => k.quatroAguas(21.4, 8, 2.8, 'telhado', 0)); }));
    k.parte('frontispicio', () => k.em(0, 0.9, zf, () => {
      const topo = [[-4.6, 0], [4.6, 0], [4.6, H], [3.6, H + 0.6], [2.7, H + 1.8], [1.7, H + 2.7], [1.1, H + 4], [0, H + 4.4], [-1.1, H + 4], [-1.7, H + 2.7], [-2.7, H + 1.8], [-3.6, H + 0.6], [-4.6, H]];
      k.parede(0, 0, 1.2, [{ x: 0, w: 2.3, h: 4.4, t: 'abatido' }, ...[-3, 3].map(x => ({ x, y: 6.4, w: 1.4, h: 2.8, t: 'abatido', vidro: 1 }))], 'pedra', topo); k.placa(topo.slice(2).map(([x, y]) => [x * 1.05, y + 0.35]).concat([[-4.6, H - 0.4], [4.6, H - 0.4]].map(([x, y]) => [x * 1.05, y])), null, 0.8, 'detalhe');
      for (const x of [-4.7, 4.7]) { k.coluna(x, 1.4, 0.7, H - 2.2, 0.42, 'jonica', 'detalhe', { lisa: 1 }); k.caixa(x, 0, 0.7, 1.4, 1.4, 1.4, 'detalhe'); k.caixa(x, H - 0.8, 0.7, 1.4, 1, 1.4, 'detalhe'); } k.cruz(0, H + 4.6, 0, 2, 'detalhe');
      // paredes côncavas até as torres recuadas
      k.espelha(() => k.em(4.8, 0, -3.4, () => k.tubo(3.9, 2.8, H, 'pedra', 12, 0.1, PI / 2)));
    }));
    k.parte('portada', () => k.em(0, 0.9, zf + 0.7, () => { k.arquivolta; for (const s of [-1, 1]) { k.caixa(s * 1.45, 0, 0.1, 0.5, 4, 0.5, 'cor1'); k.esfera(s * 1.5, 5.1, 0.2, [0.5, 0.62, 0.3], 'cor1', 10); } k.em(0, 3.9, 0.1, () => k.arquivolta(2.4, 0.5, 0.5, 'abatido', 'cor1')); k.esfera(0, 6, 0.1, [0.85, 1.05, 0.34], 'cor1', 14); k.esfera(-0.1, 7.9, 0.05, [0.7, 0.8, 0.3], 'cor1', 12); k.caixa(0, 8.6, 0.1, 0.3, 0.9, 0.3, 'cor1'); k.em(0, 11, 0, () => { k.cil(0, 0, 0, 0.01, 0.01, 0.01); k.em(0, 0, 0, () => k.cil(0, -0.2, 0, 1.35, 1.35, 0.4, 'cor1', 28), 0, 1, PI / 2); k.anel(1.4, 0.3, 0.6, 'detalhe', 28); k.estatua(0.1, -0.9, 0.3, 1.6, 'pedra'); }); }));
    k.parte('torres', () => k.espelha(() => k.em(8.4, 0.9, zf - 5.6, () => {
      k.cil(0, 0, 0, 2.7, 2.7, 0.9, 'detalhe', 32); k.tubo(2.5, 1.7, 13, 'pedra', 32); k.em(0, 13, 0, () => k.tubo(2.95, 1.7, 0.7, 'detalhe', 32)); k.gira(4, i => { k.caixa(0, 3, 2.4, 0.5, 1.6, 0.3, 'vidro'); k.caixa(0, 8.4, 2.4, 0.5, 1.6, 0.3, 'vidro'); });
      k.em(0, 13.7, 0, () => { k.gira(4, () => { k.tubo(2.4, 1.8, 4.4, 'pedra', 8, -0.42, 0.84); k.em(0, 0, 0, () => k.coluna(0, 0, 2.55, 3.8, 0.22, 'toscana', 'detalhe', { lisa: 1, seg: 10 })); }, PI / 4); k.em(0, 3.3, 0, () => k.tubo(2.4, 1.8, 1.1, 'pedra', 32)); k.em(0, 4.4, 0, () => k.tubo(2.95, 1.7, 0.6, 'detalhe', 32)); k.cil(0, 1.6, 0, 0.75, 0.35, 1.1, 'ouro', 14); });
      k.em(0, 18.7, 0, () => { k.revolucao([[0, 0], [2.4, 0], [2.3, 1], [1.7, 1.9], [1, 2.5], [0.7, 3.2], [0.8, 3.7], [0.3, 4.4], [0, 4.4]], 32, 0, TAU, 'cor2', 'cupsf', 0.7); k.pinaculo(0, 4.3, 0, 0.5, 2.6, 'detalhe'); });
    })));
    k.parte('chao', () => [[-15, -12], [15.6, -18], [-16, 8]].forEach(([x, z], i) => k.arvore(x, z, 7 + i)));
    k.parte('gente', () => { k.gente([[2, 32], [-3, 33], [-8, 31]]); k.gente([[1, 6], [-2, 2]], 0.9); });
  },
};
