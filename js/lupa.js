// Visor de pintura: encaixa a imagem, aproxima por botão, toque duplo, pinça ou alfinete, e arrasta quando está perto.
import { $, $$, ico } from './util.js';
export function lupa(el, { src, pequena, w, h, alt, pontos }) {
  el.classList.add('visor');
  el.innerHTML = `<div class="plano"><img src="${src}" alt="${alt}" style="background:url('${pequena}') center/100% 100%" draggable="false">${pontos.map((p, i) => p.x == null ? '' : `<button class="alfinete" data-i="${i}" aria-pressed="false" style="--x:${p.x}%;--y:${p.y}%" aria-label="Detalhe ${i + 1}: ${p.t}"><span>${i + 1}</span></button>`).join('')}</div>
    <div class="zoom"><button class="redondo" data-z="menos" aria-label="Afastar">${ico('menos')}</button><button class="redondo" data-z="mais" aria-label="Aproximar">${ico('mais')}</button><button class="redondo" data-z="todo" aria-label="Ver a obra inteira">${ico('todo')}</button></div>`;
  const pl = $('.plano', el); let W, H, base = 1, z = 1, cx = 0.5, cy = 0.5; const max = 7, dedos = new Map(); let ini;
  function mede() { W = el.clientWidth; H = el.clientHeight; const f = innerWidth < 760 ? 20 : 56; base = Math.min((W - f * 2) / w, (H - f * 2) / h); pl.style.width = w * base + 'px'; pl.style.height = h * base + 'px'; poe(); }
  function poe(anda) {
    z = Math.min(max, Math.max(1, z)); const lw = w * base * z, lh = h * base * z, lim = (c, l, L) => (l <= L ? 0.5 : Math.min(1 - L / 2 / l, Math.max(L / 2 / l, c)));
    cx = lim(cx, lw, W); cy = lim(cy, lh, H); el.classList.toggle('anda', !!anda); el.classList.toggle('perto', z > 1.01);
    pl.style.transform = `translate(${-cx * lw}px,${-cy * lh}px) scale(${z})`; pl.style.setProperty('--inv', 1 / z); $('[data-z=menos]', el).disabled = $('[data-z=todo]', el).disabled = z <= 1.01; $('[data-z=mais]', el).disabled = z >= max - 0.01;
  }
  const api = { ponto(i) { const p = pontos[i]; $$('.alfinete', el).forEach(a => a.setAttribute('aria-pressed', +a.dataset.i === i)); if (!p || p.x == null) { z = 1; return poe(true); } z = p.zoom || 2.8; cx = p.x / 100; cy = p.y / 100; poe(true); }, aoPonto: null };
  const zoomEm = (k, X, Y, anda) => { const lw = w * base * z, lh = h * base * z, px = cx + (X - W / 2) / lw, py = cy + (Y - H / 2) / lh, z1 = Math.min(max, Math.max(1, z * k)); cx = px - (X - W / 2) / (w * base * z1); cy = py - (Y - H / 2) / (h * base * z1); z = z1; poe(anda); };
  el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.i) { const i = +b.dataset.i, on = b.getAttribute('aria-pressed') !== 'true'; api.ponto(on ? i : null); api.aoPonto?.(on ? i : null); } if (b.dataset.z === 'mais') zoomEm(1.7, W / 2, H / 2, true); if (b.dataset.z === 'menos') zoomEm(1 / 1.7, W / 2, H / 2, true); if (b.dataset.z === 'todo') { api.ponto(null); api.aoPonto?.(null); } });
  el.addEventListener('dblclick', e => { if (e.target.closest('button')) return; const r = el.getBoundingClientRect(); z > 1.01 ? ((z = 1), poe(true)) : zoomEm(2.6, e.clientX - r.left, e.clientY - r.top, true); });
  el.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; dedos.set(e.pointerId, e); ini = null; if (z > 1.01) el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => {
    const a = dedos.get(e.pointerId); if (!a) return; const r = el.getBoundingClientRect();
    if (dedos.size === 1 && z > 1.01) { cx -= (e.clientX - a.clientX) / (w * base * z); cy -= (e.clientY - a.clientY) / (h * base * z); poe(); }
    dedos.set(e.pointerId, e);
    if (dedos.size === 2) { const [p, q] = [...dedos.values()], d = Math.hypot(p.clientX - q.clientX, p.clientY - q.clientY); if (ini) zoomEm(d / ini, (p.clientX + q.clientX) / 2 - r.left, (p.clientY + q.clientY) / 2 - r.top); ini = d; }
  });
  for (const t of ['pointerup', 'pointercancel']) el.addEventListener(t, e => { dedos.delete(e.pointerId); ini = null; });
  // pinça no celular: com dois dedos o navegador não deve rolar a página
  el.addEventListener('touchmove', e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
  const ro = new ResizeObserver(mede); ro.observe(el); mede(); api.fecha = () => ro.disconnect(); return api;
}
