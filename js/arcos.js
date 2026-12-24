// As nove portas, desenhadas como elevações de arquitetura (viewBox 200 × 560, chão em y = 560).
// As cores saem de --parede (l* = plano iluminado, s* = sombra), então a porta muda com a parede.
const r = Math.round;
const f = (d, c, x = '') => `<path d="${d}" fill="var(--${c})" ${x}/>`;
const ret = (x, y, w, h, c, x2 = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="var(--${c})" ${x2}/>`;
const lin = (d, c, w = 1, x = '') => `<path d="${d}" fill="none" stroke="var(--${c})" stroke-width="${w}" ${x}/>`;
const serie = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');

// fuste com luz à esquerda: x central, topo, base, raio em cima e embaixo
function fuste(x, y0, y1, r0, r1, caneluras = 0) {
  const m = (a, b, c) => f(`M${x - r0 + 2 * r0 * a} ${y0}L${x - r0 + 2 * r0 * b} ${y0}L${x - r1 + 2 * r1 * b} ${y1}L${x - r1 + 2 * r1 * a} ${y1}Z`, c);
  return m(0, 1, 'l1') + m(0, 0.12, 'l3') + m(0.55, 1, 'l0') + m(0.78, 1, 's1') + m(0.92, 1, 's2') +
    serie(caneluras, i => { const t = (i + 1) / (caneluras + 1); return lin(`M${x - r0 + 2 * r0 * t} ${y0}L${x - r1 + 2 * r1 * t} ${y1}`, 's1', 0.7, 'opacity=".7"'); });
}
const degraus = (w, n, y0 = 560, h = 8) => serie(n, i => ret(100 - w / 2 + i * 6, y0 - h * (i + 1), w - i * 12, h, i % 2 ? 'l2' : 'l1') + ret(100 - w / 2 + i * 6, y0 - h * (i + 1), w - i * 12, 1.4, 'l3'));
const cornija = (x, y, w, h, bal = 5) => ret(x - bal, y, w + 2 * bal, h * 0.45, 'l3') + ret(x - bal * 0.5, y + h * 0.45, w + bal, h * 0.55, 'l1') + ret(x, y + h, w, 3.5, 's1');
const arcoPleno = (cx, y, rad, base) => `M${cx - rad} ${base}V${y}A${rad} ${rad} 0 0 1 ${cx + rad} ${y}V${base}Z`;
const ogiva = (cx, y, m, base, k = 1.05) => `M${cx - m} ${base}V${y}A${2 * m * k} ${2 * m * k} 0 0 1 ${cx} ${y - Math.sqrt((2 * m * k) ** 2 - (2 * m * k - m) ** 2)}A${2 * m * k} ${2 * m * k} 0 0 1 ${cx + m} ${y}V${base}Z`;
function aduelas(cx, cy, r0, r1, n, a = 'l2', b = 'l0', de = 180, ate = 0) {
  const p = (g, q) => [cx + q * Math.cos(g * Math.PI / 180), cy - q * Math.sin(g * Math.PI / 180)].map(v => v.toFixed(2)).join(' ');
  return serie(n, i => { const g0 = de + (ate - de) * i / n, g1 = de + (ate - de) * (i + 1) / n; return f(`M${p(g0, r0)}L${p(g0, r1)}A${r1} ${r1} 0 0 1 ${p(g1, r1)}L${p(g1, r0)}A${r0} ${r0} 0 0 0 ${p(g0, r0)}Z`, i % 2 ? a : b); });
}

const portas = {
  antiguidade: {
    vao: 'M30 536V176H170V536Z',
    tras: () => degraus(200, 3),
    frente: () => {
      const col = x => fuste(x, 196, 536, 12, 15.5, 6) + f(`M${x - 12} 196L${x - 19} 184H${x + 19}L${x + 12} 196Z`, 'l2') + f(`M${x + 4} 196L${x + 8} 184H${x + 19}L${x + 12} 196Z`, 's1') + ret(x - 20, 175, 40, 9, 'l3') + ret(x + 10, 175, 10, 9, 'l0');
      return ret(6, 145, 188, 30, 'l1') + ret(6, 145, 188, 3, 'l3') + ret(6, 172, 188, 3, 's1') + ret(6, 114, 188, 31, 'l0') +
        serie(8, i => ret(8 + i * 24.6, 114, 12, 27, 'l2') + lin(`M${12 + i * 24.6} 118V141M${16 + i * 24.6} 118V141`, 's2', 1.4)) + ret(6, 110, 188, 4, 's1') +
        ret(0, 102, 200, 8, 'l3') + f('M0 102L100 54L200 102Z', 'l1') + f('M18 99L100 60L182 99Z', 's1') + f('M34 99L100 68L166 99Z', 's2', 'opacity=".45"') + lin('M0 101L100 53L200 101', 'l3', 4) +
        f('M100 34C92 40 92 48 100 53C108 48 108 40 100 34Z', 'l2') + f('M2 102C-2 94 4 88 8 92L10 99ZM198 102C202 94 196 88 192 92L190 99Z', 'l2') + col(28) + col(172);
    },
  },
  bizantino: {
    vao: 'M58 546V236A42 42 0 0 1 142 236V546Z',
    tras: () => {
      const faixas = serie(13, i => ret(8, 176 + i * 29, 184, 9, 'l0'));
      return f('M42 118A58 62 0 0 1 158 118Z', 'l2') + f('M108 56A58 62 0 0 1 158 118H128C128 90 122 68 108 56Z', 'l0') + f('M140 80A58 62 0 0 1 158 118H146C147 102 145 90 140 80Z', 's1') +
        serie(5, i => lin(`M100 56C${70 + i * 15} 72 ${58 + i * 21} 96 ${56 + i * 22} 118`, 's1', 0.9)) + lin('M100 56V34M93 41H107', 'l3', 3) +
        ret(38, 118, 124, 26, 'l1') + ret(120, 118, 42, 26, 'l0') + serie(7, i => f(arcoPleno(48 + i * 17.3, 128, 4.2, 144), 's3')) + ret(34, 114, 132, 4, 'l3') + ret(8, 150, 184, 400, 'l1') + faixas + cornija(8, 144, 184, 9, 5) + degraus(200, 1, 560, 12);
    },
    frente: () => aduelas(100, 236, 42, 49, 40, 'o1', 'o2') + aduelas(100, 236, 49, 61, 19, 'l3', 'l0') + lin('M39 236A61 61 0 0 1 161 236', 's1', 2) +
      ret(39, 236, 19, 26, 'l2') + ret(142, 236, 19, 26, 'l1') + ret(39, 236, 5, 26, 'l3') +
      [50, 150].map(x => fuste(x, 306, 530, 7, 8) + f(`M${x - 15} 270H${x + 15}L${x + 8} 304H${x - 8}Z`, 'l3') + f(`M${x + 4} 270H${x + 15}L${x + 8} 304H${x + 2}Z`, 'l0') +
        serie(3, i => lin(`M${x - 12 + i * 2} ${275 + i * 9}l4 8l4 -8l4 8l4 -8l4 8l${4 - i} -8`, 's2', 0.9)) + ret(x - 17, 262, 34, 8, 'l2') + ret(x - 10, 302, 20, 5, 'o1') + ret(x - 12, 530, 24, 8, 'l2') + ret(x - 14, 538, 28, 10, 'l1')).join(''),
  },
  romanico: {
    vao: arcoPleno(100, 268, 34, 548),
    tras: () => f('M10 550V112L100 58L190 112V550Z', 'l1') + f('M190 112V550H176V104Z', 's1') + lin('M4 116L100 58L196 116', 'l3', 7) + lin('M10 120L100 66L190 120', 's1', 3) +
      serie(9, i => { const x = 26 + i * 18.5, y = 134 - (i < 4.5 ? i : 8 - i) * 11.1; return f(`M${x - 8} ${y + 4}A8 8 0 0 1 ${x + 8} ${y + 4}V${y - 6}H${x - 8}Z`, 'l2') + lin(`M${x - 8} ${y + 4}A8 8 0 0 1 ${x + 8} ${y + 4}`, 's1', 1.6); }) +
      f(arcoPleno(100, 122, 9, 146), 's3') + aduelas(100, 122, 9, 15, 7) +
      serie(15, i => lin(`M10 ${166 + i * 26}H190`, 's1', 0.7, 'opacity=".6"') + serie(4, j => lin(`M${28 + j * 38 + (i % 2) * 18} ${166 + i * 26}v26`, 's1', 0.7, 'opacity=".5"'))) + degraus(196, 1, 560, 12),
    frente: () => {
      let s = '';
      for (const [a, b, n, h, k] of [[70, 82, 21, 548, 0], [54, 68, 17, 548, 1], [36, 52, 13, 548, 2]]) {
        s += f(`M${100 - b} ${h}V268H${100 - a}V${h}ZM${100 + a} ${h}V268H${100 + b}V${h}Z`, ['l0', 's1', 's2'][k]) + aduelas(100, 268, a, b, n, ['l3', 'l2', 'l1'][k], ['l0', 's1', 's2'][k]) + lin(`M${100 - a} 268A${a} ${a} 0 0 1 ${100 + a} 268`, 's2', 1.6);
        const m = (a + b) / 2; for (const x of [100 - m, 100 + m]) s += fuste(x, 286, 534, 5, 5) + f(`M${x - 8} 270H${x + 8}L${x + 5} 286H${x - 5}Z`, 'l2') + ret(x - 8, 534, 16, 14, 'l0') + ret(x - 9, 264, 18, 6, 'l3');
      }
      return s;
    },
  },
  gotico: {
    vao: ogiva(100, 292, 40, 548),
    tras: () => [18, 182].map(x => ret(x - 14, 170, 28, 380, 'l1') + ret(x + 4, 170, 10, 380, 's1') + ret(x - 14, 170, 4, 380, 'l3') + f(`M${x - 15} 172L${x} 142L${x + 15} 172Z`, 'l2') + ret(x - 8, 104, 16, 50, 'l1') + ret(x + 2, 104, 6, 50, 's1') + f(`M${x - 10} 106L${x} 34L${x + 10} 106Z`, 'l2') + f(`M${x} 34L${x + 10} 106H${x + 2}Z`, 's1') +
      serie(4, i => `<circle cx="${x - 3 - i * 1.9}" cy="${52 + i * 14}" r="2.4" fill="var(--l3)"/><circle cx="${x + 3 + i * 1.9}" cy="${52 + i * 14}" r="2.4" fill="var(--l0)"/>`) + f(ogiva(x, 206, 6, 250), 's2') + f(ogiva(x, 312, 6, 356), 's2')).join('') +
      f('M32 550V262L100 66L168 262V550Z', 'l1') + f('M100 66L168 262V300L100 100Z', 'l0') + lin('M28 266L100 62L172 266', 'l3', 5) + serie(6, i => `<circle cx="${91 - i * 10.4}" cy="${84 + i * 29.5}" r="4" fill="var(--l3)"/><circle cx="${109 + i * 10.4}" cy="${84 + i * 29.5}" r="4" fill="var(--l2)"/>`) + lin('M100 64V34M92 44H108', 'l3', 4) +
      `<circle cx="100" cy="156" r="17" fill="var(--s3)"/>` + serie(6, i => `<circle cx="${100 + 9.5 * Math.cos(i * Math.PI / 3 + 0.52)}" cy="${156 + 9.5 * Math.sin(i * Math.PI / 3 + 0.52)}" r="5" fill="var(--l0)" opacity=".55"/>`) + lin('M100 139a17 17 0 1 0 .01 0Z', 'l3', 3) + degraus(200, 1, 560, 12),
    frente: () => {
      const od = (m, c, w) => lin(ogiva(100, 292, m, 548).replace('Z', ''), c, w);
      const y0 = 214;
      return od(60, 'l3', 7) + od(54, 's1', 5) + od(49, 'l2', 6) + od(44, 's2', 5) + od(40, 'l3', 2.4) +
        lin('M100 300V548', 'l3', 5) + lin('M103 300V548', 's1', 1.6) + lin(ogiva(80, 322, 19, 330).replace('Z', ''), 'l3', 3.6) + lin(ogiva(120, 322, 19, 330).replace('Z', ''), 'l3', 3.6) +
        lin('M100 252a18 18 0 1 0 .01 0Z', 'l3', 4) + serie(4, i => { const g = i * Math.PI / 2 + Math.PI / 4; return lin(`M${(100 + 8 * Math.cos(g) + 6.6).toFixed(1)} ${(270 + 8 * Math.sin(g)).toFixed(1)}a6.6 6.6 0 1 0 0 .01Z`, 'l3', 2); }) + lin('M61 420H139', 'l2', 2.4) +
        [-1, 1].map(s => serie(3, i => fuste(100 + s * (45 + i * 6.4), 306, 534, 2.4, 2.4) + ret(100 + s * (45 + i * 6.4) - 3.4, 290, 6.8, 14, 'l2')) + ret(s < 0 ? 36 : 140, 534, 24, 14, 'l0')).join('');
    },
  },
  renascimento: {
    vao: arcoPleno(100, 296, 42, 532),
    tras: () => ret(10, 180, 180, 360, 'l1') + ret(4, 532, 192, 16, 'l2') + degraus(204, 1, 560, 12),
    frente: () => aduelas(100, 296, 42, 45, 1, 'l3', 'l3') + aduelas(100, 296, 45, 54, 1, 'l2', 'l2') + aduelas(100, 296, 54, 57, 1, 's1', 's1') +
      ret(46, 296, 12, 236, 'l2') + ret(142, 296, 12, 236, 'l0') + ret(44, 288, 14, 9, 'l3') + ret(142, 288, 14, 9, 'l2') + ret(56, 296, 2, 236, 's1') + f('M93 257L90 236H110L107 257Z', 'l3') + f('M101 257V236H110L107 257Z', 'l0') +
      [58, 142].map(x => `<circle cx="${x}" cy="240" r="0" />`).join('') + [62, 138].map(x => `<circle cx="${x}" cy="232" r="9" fill="var(--l3)"/><circle cx="${x}" cy="232" r="6.4" fill="var(--s1)"/>`).join('') +
      [24, 176].map(x => ret(x - 11, 218, 22, 306, 'l2') + ret(x - 11, 218, 3, 306, 'l3') + ret(x + 8, 218, 3, 306, 's1') + ret(x - 5.5, 232, 11, 278, 'l0') + lin(`M${x - 5.5} 510V232H${x + 5.5}`, 's1', 1.2) +
        f(`M${x - 11} 216C${x - 15} 208 ${x - 15} 200 ${x - 14} 196H${x + 14}C${x + 15} 200 ${x + 15} 208 ${x + 11} 216Z`, 'l3') + lin(`M${x - 8} 214C${x - 9} 206 ${x - 3} 204 ${x} 200C${x + 3} 204 ${x + 9} 206 ${x + 8} 214`, 's1', 1.4) + ret(x - 15, 191, 30, 5, 'l2') + ret(x - 13, 522, 26, 10, 'l3')).join('') +
      ret(6, 178, 188, 13, 'l1') + ret(6, 178, 188, 2, 'l3') + ret(6, 160, 188, 18, 'l2') + serie(9, i => lin(`M${20 + i * 20} 164a5 5 0 1 0 .01 0Z`, 's1', 1.2)) + ret(4, 156, 192, 4, 's1') + ret(-2, 146, 204, 10, 'l3') + serie(20, i => ret(3 + i * 10, 153, 5, 5, 'l0')) +
      f('M-2 146L100 88L202 146Z', 'l1') + f('M20 143L100 97L180 143Z', 's1') + lin('M-2 145L100 87L202 145', 'l3', 5) + f('M78 143A22 22 0 0 1 122 143Z', 'l2') + serie(6, i => lin(`M100 143L${(100 + 22 * Math.cos(Math.PI * (i + 0.5) / 6)).toFixed(1)} ${(143 - 22 * Math.sin(Math.PI * (i + 0.5) / 6)).toFixed(1)}`, 's1', 1.2)),
  },
  barroco: {
    vao: 'M60 534V286C60 270 72 272 74 260C78 238 88 230 100 230C112 230 122 238 126 260C128 272 140 270 140 286V534Z',
    tras: () => f('M12 540V200C12 190 24 190 26 180H174C176 190 188 190 188 200V540Z', 'l1') + ret(172, 200, 16, 340, 's1') + degraus(204, 2, 560, 11),
    frente: () => {
      const tor = x => { let s = ''; const n = 9, h = 256 / n; for (let i = 0; i < n; i++) { const y = 246 + i * h, d = i % 2 ? 3.4 : -3.4; s += f(`M${x - 9 - d} ${y}C${x - 13 + d} ${y + h * 0.3} ${x - 13 + d} ${y + h * 0.7} ${x - 9 + d} ${y + h}H${x + 9 + d}C${x + 13 + d} ${y + h * 0.7} ${x + 13 + d} ${y + h * 0.3} ${x + 9 - d} ${y}Z`, 'l2') + f(`M${x + 2} ${y + 1}C${x + 6 + d} ${y + h * 0.3} ${x + 6 + d} ${y + h * 0.7} ${x + 1} ${y + h - 1}H${x + 9 + d}C${x + 13 + d} ${y + h * 0.7} ${x + 13 + d} ${y + h * 0.3} ${x + 9 - d} ${y + 1}Z`, 's1') + lin(`M${x - 10} ${y + 3}Q${x} ${y + h * 0.7} ${x + 11} ${y + h - 4}`, 'l3', 2.2); }
        return s + f(`M${x - 11} 246C${x - 18} 236 ${x - 14} 228 ${x - 15} 222H${x + 15}C${x + 14} 228 ${x + 18} 236 ${x + 11} 246Z`, 'l3') + lin(`M${x - 8} 243C${x - 11} 234 ${x - 4} 232 ${x} 226C${x + 4} 232 ${x + 11} 234 ${x + 8} 243`, 's2', 1.6) + ret(x - 14, 502, 28, 8, 'l3') + ret(x - 17, 510, 34, 28, 'l2') + ret(x + 9, 510, 8, 28, 's1') + ret(x - 10, 515, 16, 18, 'l0'); };
      return lin(portas.barroco.vao.replace('Z', ''), 'l3', 9) + lin(portas.barroco.vao.replace('Z', ''), 's1', 2.4) +
        tor(32) + tor(168) +
        ret(12, 204, 40, 18, 'l2') + ret(148, 204, 40, 18, 'l2') + ret(52, 208, 96, 12, 'l0') + ret(8, 192, 48, 12, 'l3') + ret(144, 192, 48, 12, 'l3') + ret(56, 196, 88, 9, 'l1') + ret(8, 202, 184, 3, 's1') +
        f('M6 192C8 150 40 140 62 146C80 151 84 132 72 126C62 122 56 132 62 136C46 132 52 110 72 112C96 116 94 158 66 162C46 164 34 170 30 192Z', 'l2') + lin('M6 192C8 150 40 140 62 146C80 151 84 132 72 126', 'l3', 3.4) +
        `<g transform="matrix(-1 0 0 1 200 0)">${f('M6 192C8 150 40 140 62 146C80 151 84 132 72 126C62 122 56 132 62 136C46 132 52 110 72 112C96 116 94 158 66 162C46 164 34 170 30 192Z', 'l0')}${lin('M6 192C8 150 40 140 62 146C80 151 84 132 72 126', 'l2', 3.4)}</g>` +
        serie(17, i => { const g = Math.PI * (i / 16), a = i % 2 ? 48 : 38; return lin(`M${(100 + 18 * Math.cos(g)).toFixed(1)} ${(104 - 18 * Math.sin(g)).toFixed(1)}L${(100 + a * Math.cos(g)).toFixed(1)} ${(104 - a * Math.sin(g)).toFixed(1)}`, 'o1', 2.6); }) +
        f('M100 74C120 74 124 92 120 108C117 124 108 134 100 142C92 134 83 124 80 108C76 92 80 74 100 74Z', 'l3') + f('M100 82C113 82 116 94 113 106C111 117 106 125 100 131C94 125 89 117 87 106C84 94 87 82 100 82Z', 'l0') + lin('M100 90V122M91 102H109', 'l3', 3) +
        f('M88 226C90 212 110 212 112 226C112 240 104 246 100 252C96 246 88 240 88 226Z', 'l3') + f('M100 216C108 216 108 236 100 246Z', 's1');
    },
  },
  neoclassico: {
    vao: 'M58 544V306H142V544ZM52 268A48 48 0 0 1 148 268Z',
    tras: () => ret(8, 172, 184, 376, 'l1') + serie(7, i => lin(`M8 ${330 + i * 31}H192`, 's1', 0.8, 'opacity=".55"')) + degraus(204, 2, 560, 8),
    frente: () => lin('M52 268A48 48 0 0 1 148 268', 'l3', 7) + lin('M46 268A54 54 0 0 1 154 268', 's1', 1.6) + ret(44, 268, 112, 5, 'l3') + [72, 100, 128].map(x => lin(`M${x} 268V${x === 100 ? 221 : 230}`, 'l3', 4)).join('') +
      ret(50, 306, 8, 238, 'l3') + ret(142, 306, 8, 238, 'l1') + ret(42, 288, 116, 12, 'l2') + ret(38, 280, 124, 8, 'l3') + ret(42, 299, 116, 2, 's1') + ret(50, 301, 100, 6, 'l2') + [46, 154].map(x => f(`M${x - 4} 288H${x + 4}V312C${x + 4} 320 ${x - 4} 320 ${x - 4} 312Z`, 'l3')).join('') +
      [22, 178].map(x => fuste(x, 216, 528, 10, 11.5, 5) + ret(x - 15, 528, 30, 6, 'l3') + ret(x - 17, 534, 34, 10, 'l2') + f(`M${x - 16} 200H${x + 16}V206H${x - 16}Z`, 'l3') + `<circle cx="${x - 12}" cy="211" r="6" fill="var(--l3)"/><circle cx="${x + 12}" cy="211" r="6" fill="var(--l1)"/><circle cx="${x - 12}" cy="211" r="2.4" fill="var(--s2)"/><circle cx="${x + 12}" cy="211" r="2.4" fill="var(--s2)"/>` + ret(x - 12, 206, 24, 5, 'l2')).join('') +
      ret(4, 176, 192, 24, 'l2') + ret(4, 184, 192, 1.2, 's1') + ret(4, 192, 192, 1.2, 's1') + ret(4, 198, 192, 3, 's1') + ret(4, 156, 192, 20, 'l1') + serie(24, i => ret(6 + i * 8, 168, 4.6, 6, 'l3')) + ret(-3, 146, 206, 10, 'l3') + ret(0, 155, 200, 2.4, 's1') +
      ret(22, 108, 156, 38, 'l1') + ret(16, 100, 168, 8, 'l3') + ret(22, 108, 156, 3, 's1') + ret(58, 84, 84, 16, 'l2') + ret(52, 78, 96, 6, 'l3') +
      serie(3, i => lin(`M${40 + i * 40} 120Q${60 + i * 40} 142 ${80 + i * 40} 120`, 'l3', 4.4) + `<circle cx="${40 + i * 40}" cy="119" r="3.6" fill="var(--l3)"/>`) + `<circle cx="160" cy="119" r="3.6" fill="var(--l3)"/>`,
  },
  romantismo: {
    vao: ogiva(100, 268, 44, 548, 1.12),
    tras: () => f('M4 550V318L14 300L10 268L26 252L24 222L38 212L40 180L54 172L58 140L72 128L80 96L92 88L98 60L110 66L116 92L130 100L134 128L150 140L152 172L166 184L170 210L184 226L182 262L196 276V550Z', 'l1') +
      f('M182 262L196 276V550H172V226L184 226Z', 's1') + serie(11, i => { const y = 296 + i * 24; return lin(`M8 ${y}h${26 + (i % 3) * 6}M${158 - (i % 2) * 6} ${y - 8}h${32}`, 's1', 0.9, 'opacity=".7"'); }) + lin('M58 142L72 130L80 98L92 90L98 62', 'l3', 3) + degraus(204, 1, 560, 12) + f('M0 560C10 540 26 546 34 552C44 540 58 548 62 560ZM146 560C152 546 170 540 178 552C186 542 200 548 202 560Z', 's2'),
    frente: () => {
      const od = (m, c, w) => lin(ogiva(100, 268, m, 548, 1.12).replace('Z', ''), c, w);
      const folha = (x, y, k, c) => f(`M${x} ${y}c${-5 * k} ${-2 * k} ${-7 * k} ${2 * k} ${-5 * k} ${6 * k}c${-3 * k} ${3 * k} ${1 * k} ${7 * k} ${5 * k} ${6 * k}c${4 * k} ${2 * k} ${8 * k} ${-2 * k} ${5 * k} ${-6 * k}c${2 * k} ${-4 * k} ${-1 * k} ${-8 * k} ${-5 * k} ${-6 * k}Z`, c);
      let hera = ''; const tr = [[26, 540], [22, 500], [32, 470], [20, 444], [30, 416], [24, 388], [36, 366], [28, 340], [42, 326], [36, 300], [48, 288], [42, 262], [54, 246], [50, 222], [62, 208], [60, 186], [74, 172], [72, 150], [84, 140], [168, 540], [176, 512], [166, 488], [174, 462], [164, 440], [172, 418]];
      tr.forEach(([x, y], i) => { hera += folha(x - 5, y + 6, 1.15, 's2') + folha(x + 6, y - 4, 1, 's3') + folha(x, y, 1.25, i % 3 ? 's1' : 'l0'); });
      return od(56, 'l2', 6) + od(51, 's2', 4) + od(47, 'l3', 5) +
        lin('M84 548V322M116 548V352', 'l3', 4) + lin('M86.5 548V322M118.5 548V352', 's2', 1.4) + lin('M56 318C58 296 72 286 84 300C90 276 104 268 112 262', 'l3', 3.6) + lin('M84 322C84 306 92 296 100 292', 'l3', 3.4) + lin('M116 352L119 340', 'l3', 4) + lin('M144 300C138 292 134 292 130 296', 'l3', 3.6) +
        lin('M26 552C20 490 34 440 24 400C18 360 40 330 36 300C34 270 56 240 52 214C52 190 74 170 84 136', 's2', 2) + hera + lin('M134 92l5-6l5 6l5-7l6 5M150 70l4-5l4 5l4-6l5 4', 's3', 1.8);
    },
  },
  brutalismo: {
    vao: 'M64 548V338L46 262H154L136 338V548Z',
    tras: () => ret(18, 236, 164, 314, 'l1') + ret(150, 236, 32, 314, 's1') + degraus(204, 1, 560, 12),
    frente: () => {
      const tab = (x, y, w, h, c, n) => ret(x, y, w, h, c) + serie(n - 1, i => lin(`M${x} ${y + h * (i + 1) / n}H${x + w}`, 's1', 0.9, `opacity="${0.4 + (i % 3) * 0.2}"`));
      const furos = (x, y, w, h, nx, ny) => serie(nx * ny, i => `<circle cx="${x + w * ((i % nx) + 0.5) / nx}" cy="${y + h * ((i / nx | 0) + 0.5) / ny}" r="1.9" fill="var(--s3)"/>`);
      const vert = (x, y, w, h, c, n) => ret(x, y, w, h, c) + serie(n - 1, i => lin(`M${x + w * (i + 1) / n} ${y}V${y + h}`, 's1', 0.9, `opacity="${0.4 + (i % 2) * 0.3}"`));
      return vert(18, 262, 28, 288, 'l2', 5) + f('M46 262L64 338V548H46Z', 's2') + f('M154 262L136 338V548H154Z', 'l3') + vert(154, 262, 28, 288, 'l1', 5) + ret(18, 262, 4, 288, 'l3') +
        ret(4, 252, 192, 12, 's3') + tab(-4, 162, 208, 90, 'l2', 9) + ret(-4, 162, 208, 3.4, 'l3') + furos(-4, 162, 208, 90, 6, 2) + ret(-4, 246, 208, 6, 's1') +
        ret(22, 152, 156, 10, 's3') + tab(14, 92, 120, 60, 'l1', 6) + ret(14, 92, 120, 3, 'l3') + furos(14, 92, 120, 60, 4, 1) + ret(134, 104, 40, 48, 's1') + serie(4, i => ret(140 + i * 8.4, 110, 4, 42, 's3')) + ret(134, 100, 40, 4, 'l2') +
        tab(40, 44, 52, 48, 'l2', 5) + ret(92, 44, 12, 48, 's2') + ret(40, 44, 52, 3, 'l3') + ret(48, 56, 34, 9, 's3');
    },
  },
};
let n = 0;
/** Porta completa. `img`: {src, foco:'50% 40%'} aparece pelo vão. */
export function porta(id, { img, classe = '', quadro = '-6 24 212 538' } = {}) {
  const p = portas[id], k = `vao${id}${n++}`; const [fx, fy] = (img?.foco || '50% 50%').split(' ').map(parseFloat);
  const ax = fx < 34 ? 'xMin' : fx > 66 ? 'xMax' : 'xMid', ay = fy < 34 ? 'YMin' : fy > 66 ? 'YMax' : 'YMid';
  return `<svg class="porta ${classe}" viewBox="${quadro}" aria-hidden="true" focusable="false"><defs><clipPath id="${k}"><path d="${p.vao}"/></clipPath></defs>${p.tras()}` +
    `<g clip-path="url(#${k})"><path class="fundo-vao" d="${p.vao}" fill="var(--s3)"/>${img?.src ? `<g class="vista"><image href="${img.src}" x="6" y="170" width="188" height="380" preserveAspectRatio="${ax}${ay} slice"/></g>` : ''}</g><path class="vao" d="${p.vao}" fill="none"/>${p.frente()}</svg>`;
}
/** Só o contorno do vão, para navegação e miniaturas. */
export const silhueta = id => `<svg class="silhueta" viewBox="20 160 160 392" aria-hidden="true" focusable="false"><path d="${portas[id].vao}"/></svg>`;
export const ordemPortas = Object.keys(portas);
/** Só a cabeça do arco, para a ficha da sala. */
export const cabeca = id => porta(id, { quadro: { antiguidade: '-4 40 208 208', bizantino: '0 140 200 200', romanico: '0 150 200 200', gotico: '0 140 200 200', renascimento: '-2 84 204 204', barroco: '0 60 200 200', neoclassico: '-3 140 206 206', romantismo: '0 120 200 200', brutalismo: '-6 150 212 212' }[id], classe: 'recorte' });
