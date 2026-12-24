// Tocador persistente. A "acústica" convolui o som com uma resposta ao impulso sintética
// cujo tempo de reverberação é o medido (ou estimado por pesquisadores) em cada edifício.
import { $, ico, esc, sala, src } from './util.js';
import { musica } from './dados/musica.js';
import { sons } from './dados/sons.js';
export const acusticas = [
  { id: 'seca', nome: 'Como foi gravada', rt: 0 },
  { id: 'musikverein', nome: 'Musikverein, Viena (2 s)', rt: 2, agudo: 0.62, mistura: 0.38, pre: 0.022 },
  { id: 'notre-dame', nome: 'Notre-Dame de Paris (6 s)', rt: 6, agudo: 0.42, mistura: 0.5, pre: 0.035 },
  { id: 'santa-sofia', nome: 'Santa Sofia (11 s)', rt: 11, agudo: 0.33, mistura: 0.58, pre: 0.05 },
];
// Faixa sem arquivo em som/ toca do Wikimedia Commons. O visualizador de artefatos do claude.ai bloqueia mídia de fora: lá sobra o link para a gravação.
export const deFora = !(window.claude || /claude|frame\.localhost/.test(location.hostname));
export const faixasDe = s => musica[s].faixas.map(f => { const g = sons[f.id]; return { ...f, sala: s, som: g?.src || (deFora && g?.remoto) ? g : null, livre: g }; });
const barra = $('#tocador'), audio = new Audio(); audio.preload = 'auto'; audio.crossOrigin = 'anonymous';
let fila = [], i = -1, ctx, seco, molhado, conv, eco = 'seca', blobs = new Map(), pedido = 0;
const tempo = s => (isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00');
export const atual = () => (i >= 0 ? fila[i].id : null);
export const tocando = () => i >= 0 && !audio.paused;

barra.innerHTML = `<div class="botoes"><button data-a="ante" aria-label="Faixa anterior">${ico('ante')}</button><button class="tocar" data-a="toca" aria-label="Tocar">${ico('toca')}</button><button data-a="prox" aria-label="Próxima faixa">${ico('prox')}</button></div>
<div class="nome"><a href="#"></a><span></span></div>
<div class="linha-tempo"><span class="t0">0:00</span><input type="range" min="0" max="1000" value="0" aria-label="Posição na música"><span class="t1">0:00</span></div>
<label class="eco"><span>Acústica</span><select aria-label="Ouvir com a acústica de um edifício">${acusticas.map(a => `<option value="${a.id}">${a.nome}</option>`).join('')}</select></label>
<button data-a="fecha" class="fecha" aria-label="Fechar o tocador" style="width:44px;height:44px;display:grid;place-items:center">${ico('x')}</button>`;
const pos = $('input', barra), sel = $('select', barra), bt = $('.tocar', barra);

function impulso({ rt, agudo, pre }) {
  const sr = ctx.sampleRate, p = Math.floor(pre * sr), n = p + Math.floor(sr * rt * 1.02), b = ctx.createBuffer(2, n, sr);
  for (let c = 0; c < 2; c++) {
    const d = b.getChannelData(c); let g = 0, a = 0; // grave decai em rt; agudo decai em rt × agudo
    for (let k = p; k < n; k++) {
      const t = (k - p) / sr, r = Math.random() * 2 - 1; g += 0.12 * (r - g); a = r - g;
      d[k] = (g * 2.1 * 10 ** (-3 * t / rt) + a * 0.55 * 10 ** (-3 * t / (rt * agudo))) * Math.min(1, t / 0.008);
    }
    for (let e = 0; e < 7; e++) d[Math.floor((pre * 0.4 + Math.random() * pre * 1.6) * sr)] += (Math.random() - 0.5) * 1.1; // primeiras reflexões
  }
  return b;
}
function grafo() {
  if (ctx) return; const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
  ctx = new C(); const f = ctx.createMediaElementSource(audio); seco = ctx.createGain(); molhado = ctx.createGain(); conv = ctx.createConvolver(); molhado.gain.value = 0;
  f.connect(seco).connect(ctx.destination); f.connect(conv); conv.connect(molhado).connect(ctx.destination);
}
export function acustica(id) {
  eco = id; sel.value = id; const a = acusticas.find(x => x.id === id); if (!ctx) { if (id === 'seca') return; grafo(); if (!ctx) return; }
  if (a.rt) conv.buffer = impulso(a); const t = ctx.currentTime;
  seco.gain.setTargetAtTime(a.rt ? 1 - a.mistura * 0.55 : 1, t, 0.08); molhado.gain.setTargetAtTime(a.rt ? a.mistura * 1.9 : 0, t, 0.08);
}
async function carrega(f) {
  if (!f.som.src) return f.som.remoto; if (blobs.has(f.id)) return blobs.get(f.id);
  const r = await fetch(f.som.src); if (!r.ok) throw new Error('som ' + r.status);
  const u = URL.createObjectURL(new Blob([await r.arrayBuffer()], { type: 'audio/mpeg' })); blobs.set(f.id, u); return u;
}
async function vai(n) {
  const f = fila[n]; if (!f) return; i = n; const p = ++pedido; barra.classList.add('aberto'); medida();
  const m = $('.nome', barra); $('a', m).textContent = f.titulo; $('a', m).href = `#sala-${f.sala}`; $('span', m).textContent = [f.autor, f.som.interprete].filter(Boolean).join(' · ');
  audio.pause(); pinta(); grafo(); ctx?.resume();
  try { const u = await carrega(f); if (p !== pedido) return; audio.src = u; await audio.play(); }
  catch (e) { if (p === pedido && e.name !== 'AbortError') $('span', m).innerHTML = `Não tocou aqui. <a class="la" href="${f.som.fonte}" target="_blank" rel="noopener">Ouvir no Wikimedia Commons</a>`; }
  if ('mediaSession' in navigator) { navigator.mediaSession.metadata = new MediaMetadata({ title: f.titulo, artist: f.autor, album: `Nave: ${sala(f.sala).nome}`, artwork: src(`salas/${f.sala}`, 1) ? [{ src: new URL(src(`salas/${f.sala}`, 1), document.baseURI).href, type: 'image/webp' }] : [] }); }
}
/** Toca a faixa `id`; a fila é a playlist da sala. Se já for a atual, alterna pausa. */
export function toca(salaId, id) {
  const nova = faixasDe(salaId).filter(f => f.som); if (!nova.length) return;
  if (id && atual() === id) return alterna(); fila = nova; vai(id ? nova.findIndex(f => f.id === id) : 0);
}
export const alterna = () => { ctx?.resume(); audio.paused ? audio.play().catch(() => {}) : audio.pause(); };
function pinta() {
  const on = !audio.paused; bt.innerHTML = ico(on ? 'pausa' : 'toca'); bt.setAttribute('aria-label', on ? 'Pausar' : 'Tocar');
  $('[data-a=ante]', barra).disabled = i <= 0; $('[data-a=prox]', barra).disabled = i >= fila.length - 1;
  document.dispatchEvent(new CustomEvent('tocador'));
}
function medida() { document.documentElement.style.setProperty('--tocador', barra.classList.contains('aberto') ? barra.offsetHeight + 'px' : '0px'); }
barra.onclick = e => { const a = e.target.closest('[data-a]')?.dataset.a; if (a === 'toca') alterna(); if (a === 'ante') audio.currentTime > 4 ? (audio.currentTime = 0) : vai(i - 1); if (a === 'prox') vai(i + 1); if (a === 'fecha') { audio.pause(); i = -1; barra.classList.remove('aberto'); medida(); pinta(); } };
sel.onchange = () => acustica(sel.value);
let puxando = false; pos.oninput = () => { puxando = true; pos.style.setProperty('--v', pos.value / 10 + '%'); $('.t0', barra).textContent = tempo(pos.value / 1000 * audio.duration); };
pos.onchange = () => { audio.currentTime = pos.value / 1000 * (audio.duration || 0); puxando = false; };
audio.ontimeupdate = () => { if (puxando) return; const k = audio.currentTime / (audio.duration || 1); pos.value = k * 1000; pos.style.setProperty('--v', k * 100 + '%'); pos.setAttribute('aria-valuetext', `${tempo(audio.currentTime)} de ${tempo(audio.duration)}`); $('.t0', barra).textContent = tempo(audio.currentTime); $('.t1', barra).textContent = tempo(audio.duration); };
audio.onplay = audio.onpause = pinta; audio.onended = () => (i < fila.length - 1 ? vai(i + 1) : pinta());
addEventListener('resize', medida);
if ('mediaSession' in navigator) for (const [k, fn] of [['play', alterna], ['pause', alterna], ['previoustrack', () => vai(i - 1)], ['nexttrack', () => vai(i + 1)]]) try { navigator.mediaSession.setActionHandler(k, fn); } catch {}
