import { imagens } from './dados/imagens.js';
import { salas } from './dados/salas.js';
export const $ = (s, e = document) => e.querySelector(s);
export const $$ = (s, e = document) => [...e.querySelectorAll(s)];
export const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const sala = id => salas.find(s => s.id === id);
export const movimento = () => !matchMedia('(prefers-reduced-motion:reduce)').matches;
export const pilar = id => imagens[id]; // ficha da imagem: {w,h,autor,licenca,url,fonte}
export const src = (id, p) => (imagens[id] ? `img/${id}${p ? '-p' : ''}.webp` : '');
export const cores = c => `--parede:${c.parede};--fundo:${c.fundo};--tinta:${c.tinta};--acento:${c.acento}`;
const D = {
  toca: '<path class="cheio" d="M7 4.5v15l12.5-7.5z"/>', pausa: '<path d="M7 4.5h3.6v15H7zM13.4 4.5H17v15h-3.6z"/>',
  ante: '<path d="M18.5 5v14L8.5 12zM5 5h2.4v14H5z"/>', prox: '<path d="M5.5 5v14l10-7zM16.6 5H19v14h-2.4z"/>',
  esq: '<path d="M14.5 5l-7 7 7 7"/>', dir: '<path d="M9.5 5l7 7-7 7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', mais: '<path d="M12 5v14M5 12h14"/>', menos: '<path d="M5 12h14"/>',
  menu: '<path d="M4 8h16M4 16h16"/>', todo: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', giraE: '<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5"/>', giraD: '<path d="M20 12a8 8 0 1 1-2.6-5.9M20 4v4.5h-4.5"/>',
};
export const ico = n => `<svg class="ico${/^(toca|pausa|ante|prox)$/.test(n) ? ' cheio' : ''}" viewBox="0 0 24 24" aria-hidden="true">${D[n]}</svg>`;
export const juntos = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' e ' + a.at(-1);
/** Botões ← → que rolam um trilho e se desligam nas pontas. */
export function setas(trilho, ant, seg) {
  const passo = d => trilho.scrollBy({ left: d * Math.max(260, trilho.clientWidth * 0.7), behavior: movimento() ? 'smooth' : 'auto' });
  const ver = () => { ant.disabled = trilho.scrollLeft < 8; seg.disabled = trilho.scrollLeft > trilho.scrollWidth - trilho.clientWidth - 8; };
  ant.onclick = () => passo(-1); seg.onclick = () => passo(1); trilho.addEventListener('scroll', ver, { passive: true }); new ResizeObserver(ver).observe(trilho); ver();
}
