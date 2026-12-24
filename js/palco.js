// Palco das maquetes: liga o visor 3D aos controles. O three.js só é carregado quando o palco chega perto da tela.
import { $, $$, esc, ico, sala } from './util.js';
import { maquetes } from './dados/maquetes.js';
export const maquete = id => maquetes.find(m => m.id === id);
const vivos = new Set();
export const fechaPalcos = () => { vivos.forEach(f => f()); vivos.clear(); };

export function palco(el, ids, { titulo = 'h2' } = {}) {
  let m = maquete(ids[0]), v = null, def, morto = false, fatias = {};
  el.className = 'palco';
  el.innerHTML = `<div class="cena"><div class="tablado"><img class="poster" alt=""></div>
    <div class="controles"><div class="seg" role="group" aria-label="Modo de ver a maquete">${[['volume', 'Volume'], ['corte', 'Corte'], ['planta', 'Planta']].map(([k, n]) => `<button data-modo="${k}" aria-pressed="${k === 'volume'}">${n}</button>`).join('')}</div>
    <div class="seg" role="group" aria-label="Girar"><button data-gira="-30" aria-label="Girar para a esquerda">${ico('giraE')}</button><button data-gira="30" aria-label="Girar para a direita">${ico('giraD')}</button></div>
    <label class="faca"><span>Mover o corte</span><input type="range" min="2" max="100" step="0.5" value="50" aria-label="Posição do corte"></label></div></div>
    <div class="lado">${ids.length > 1 ? `<div class="seg" role="group" aria-label="Escolher maquete">${ids.map(i => `<button data-maq="${i}" aria-pressed="${i === m.id}">${esc(maquete(i).nome)}</button>`).join('')}</div>` : ''}<div class="info"></div></div>`;
  const tab = $('.tablado', el), faca = $('.faca', el), fx = $('input', faca), poster = $('.poster', el);
  const marca = (k, val) => $$(`[data-${k}]`, el).forEach(b => b.setAttribute('aria-pressed', b.dataset[k] === val));
  function info() {
    poster.src = `img/maquetes/${m.id}.webp`; poster.alt = `Maquete de ${m.nome}`;
    $('.info', el).innerHTML = `<${titulo} tabindex="-1">${esc(m.nome)}</${titulo}><p class="dados">${esc(m.local)}<br>${esc(m.data)}<br>${esc(m.autor)}<br>${esc(m.medidas)}</p><p class="txt">${esc(m.texto)}</p>
      <ul class="partes">${m.partes.map(p => `<li data-p="${p.id}"><button aria-expanded="false">${esc(p.nome)}</button><p>${esc(p.texto)}</p></li>`).join('')}</ul>`;
  }
  function abre(id, rola) {
    for (const li of $$('.partes li', el)) { const on = li.dataset.p === id; li.classList.toggle('aberta', on); $('button', li).setAttribute('aria-expanded', on); if (on && rola) { const l = $('.lado', el); if (l.scrollHeight > l.clientHeight + 4) l.scrollTo({ top: li.offsetTop - l.offsetTop - 60, behavior: 'smooth' }); } }
    v?.destaca(id);
  }
  function modo(k, seco) { marca('modo', k); faca.classList.toggle('ativa', k !== 'volume'); if (!v) return; v.modo(k, seco); const f = (v.corte?.f ?? 0.5) * 100; fx.value = f; fx.style.setProperty('--v', f + '%'); }
  async function carrega() {
    const alvo = m, [arq, nome] = m.arq.split('.');
    try {
      const [{ Visor }, mod] = await Promise.all([import('./maquetes/visor.js'), import(`./maquetes/modelos/${arq}.js`)]);
      if (morto || alvo !== m) return;
      if (!v) { v = new Visor(tab, { fundo: sala(m.sala).cores.parede }); v.aoEscolher = id => abre(id, true); vivos.add(fecha); }
      def = mod[nome]; def.partes = m.partes; v.fundo(sala(m.sala).cores.parede); v.carrega(def); v.modo('volume', true); v.vai(def.vista || {}, 0);
      requestAnimationFrame(() => requestAnimationFrame(() => tab.classList.add('pronta')));
    } catch (e) { console.warn('maquete', e); const c = $('.controles', el); if (!v) c.innerHTML = '<p>Este aparelho não conseguiu abrir a maquete em 3D. A imagem mostra a mesma vista.</p>'; }
  }
  function fecha() { morto = true; io.disconnect(); v?.destroi(); v = null; }
  el.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.modo) modo(b.dataset.modo);
    if (b.dataset.gira) v?.girar(+b.dataset.gira);
    if (b.dataset.maq && b.dataset.maq !== m.id) { m = maquete(b.dataset.maq); marca('maq', m.id); tab.classList.remove('pronta'); modo('volume', true); info(); carrega(); }
    const li = b.closest('.partes li'); if (li) abre(li.classList.contains('aberta') ? null : li.dataset.p);
  });
  fx.oninput = () => { v?.cortar(fx.value / 100); fx.style.setProperty('--v', fx.value + '%'); };
  info(); const io = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { io.disconnect(); carrega(); } }, { rootMargin: '500px' }); io.observe(el); vivos.add(fecha);
}
