// Rotas por âncora simples (#sala-gotico, #obra-venus, #maquetes…) e montagem das páginas.
import { $, $$, esc, ico, sala, src, pilar, cores, movimento, setas, juntos } from './util.js';
import { salas } from './dados/salas.js';
import { obras } from './dados/obras.js';
import { artistas } from './dados/artistas.js';
import { maquetes } from './dados/maquetes.js';
import { musica, radios } from './dados/musica.js';
import { imagens } from './dados/imagens.js';
import { sons } from './dados/sons.js';
import { sonho } from './dados/sonho.js';
import { porta, silhueta, cabeca } from './arcos.js';
import { palco, maquete, fechaPalcos } from './palco.js';
import { lupa } from './lupa.js';
import { faixasDe, toca, atual, tocando, acusticas, deFora } from './tocador.js';

const main = $('#conteudo'), corpo = document.body;
const obrasDe = s => obras.filter(o => o.sala === s);
const nomeArt = o => artistas[o.artista].nome;
const im = (id, p, extra = '') => { const m = pilar(id); return m ? `<img src="${src(id, p)}" width="${m.w}" height="${m.h}" ${extra}>` : ''; };
const alt = o => esc(`${o.titulo}, ${nomeArt(o)}`);
const MOLDURA = { antiguidade: 'm-nada', bizantino: 'm-fino', romanico: 'm-nada', gotico: 'm-fino', renascimento: 'm-nogueira', barroco: 'm-ebano', neoclassico: 'm-claro', romantismo: 'm-largo', brutalismo: 'm-foto' };
const moldura = o => (/Óleo|Têmpera|Encáustica/.test(o.tecnica) && !/reboco|Teto/.test(o.tecnica + o.dim) ? MOLDURA[o.sala] : /Mármore|Pedra|Ânfora|Edifício|Vitral/.test(o.tecnica) ? 'm-foto' : 'm-nada');
const AR = (id, d = 1) => { const m = pilar(id); return m ? m.w / m.h : d; };

/* ---------- moldura fixa: topo, menu, rodapé ---------- */
const INDICES = [['obras', 'Obras'], ['artistas', 'Artistas'], ['maquetes', 'Maquetes'], ['musica', 'Música']];
$('#topo').innerHTML = `<a class="marca" href="#inicio">Nave</a><nav class="portinhas" aria-label="Salas">${salas.map(s => `<a href="#sala-${s.id}" data-s="${s.id}">${silhueta(s.id)}<span>${s.nome}</span></a>`).join('')}</nav>
  <nav class="indices" aria-label="Índices">${INDICES.map(([k, n]) => `<a href="#${k}" data-i="${k}">${n}</a>`).join('')}</nav><button class="abre-menu" aria-haspopup="dialog">${ico('menu')}Salas</button>`;
const menu = $('#menu');
menu.innerHTML = `<div class="cab"><span>Nave</span><button aria-label="Fechar o menu" style="width:44px;height:44px;display:grid;place-items:center">${ico('x')}</button></div>
  <nav class="salas-menu" aria-label="Salas">${salas.map(s => `<a href="#sala-${s.id}" class="tons" style="${cores(s.cores)}">${silhueta(s.id)}<span data-letra="${s.id}">${s.curto}</span><small>${s.anos}</small></a>`).join('')}</nav>
  <nav class="outros" aria-label="Índices"><a href="#inicio">Entrada</a>${INDICES.map(([k, n]) => `<a href="#${k}">${n}</a>`).join('')}<a href="#creditos">Créditos</a></nav>`;
$('.abre-menu').onclick = () => menu.showModal(); menu.onclick = e => { if (e.target.closest('.cab button, a')) menu.close(); };
$('#rodape').innerHTML = `<p>Nave é um site de estudo. As imagens são de domínio público ou de licença livre, com autoria indicada em cada obra.</p><a href="#creditos">Créditos e licenças</a><a href="#inicio">Voltar à entrada</a>`;

function veste(c, escuro) {
  const r = document.documentElement.style; for (const [k, v] of Object.entries({ parede: c.parede, fundo: c.fundo, tinta: c.tinta, acento: c.acento })) corpo.style.setProperty('--' + k, v);
  r.setProperty('--parede', c.parede); r.colorScheme = c.claro ? 'light' : 'dark'; $('meta[name=theme-color]').content = c.parede;
}
const CUBO = { parede: '#f3f4f3', fundo: '#e6e8e7', tinta: '#16181a', acento: '#17277a', claro: true };

/* ---------- peças ---------- */
const cartaoMaq = m => { const s = sala(m.sala); return `<a class="maq tons" href="#maquete-${m.id}" style="${cores(s.cores)}"><span class="fotos"><img src="img/maquetes/${m.id}.webp" alt="Maquete de ${esc(m.nome)}" loading="lazy"><img src="img/maquetes/${m.id}-corte.webp" alt="" loading="lazy"></span><span class="leg"><b>${esc(m.nome)}</b><span>${esc(s.curto)}</span></span></a>`; };
const parSetas = nome => `<div class="setas"><button class="redondo" data-ant aria-label="${nome}: anteriores">${ico('esq')}</button><button class="redondo" data-seg aria-label="${nome}: próximas">${ico('dir')}</button></div>`;
const busca = f => encodeURIComponent(`${f.autor.replace(/^(Atribuíd[oa] a|Tradição|Anônimo.*|Corte de|Livro).*/i, '')} ${f.titulo}`.trim());
const botaoFaixa = (s, f) => `<button class="tocar" data-toca="${f.id}" data-sala="${s}" aria-label="Tocar ${esc(f.titulo)}">${ico('toca')}</button>`;
const faixa = (s, f) => `<li data-f="${f.id}">${f.som ? botaoFaixa(s, f) : '<span class="mudo"></span>'}<div><b>${esc(f.titulo)}</b><div class="aut">${esc(f.autor)}, ${esc(f.data)}${f.som?.interprete ? `. Gravação: ${esc(f.som.interprete)}` : ''}</div></div>
  <div class="fora">${f.livre && !f.som ? `<a href="${f.livre.fonte}" target="_blank" rel="noopener" aria-label="Ouvir ${esc(f.titulo)} no Wikimedia Commons, gravação livre">Ouvir</a>` : ''}<a href="https://www.youtube.com/results?search_query=${busca(f)}" target="_blank" rel="noopener" aria-label="Procurar ${esc(f.titulo)} no YouTube">YouTube</a><a href="https://open.spotify.com/search/${busca(f)}" target="_blank" rel="noopener" aria-label="Procurar ${esc(f.titulo)} no Spotify">Spotify</a></div><p class="nt">${esc(f.nota)}</p></li>`;
const externa = p => `<a href="${p.url}" target="_blank" rel="noopener"><b>${esc(p.nome)}</b><span>${esc(p.por)}</span><em>${p.servico || 'Abrir'}</em></a>`;
function blocoMusica(id, H = 'h2') {
  const m = musica[id], fs = faixasDe(id), n = fs.filter(f => f.som).length;
  return `<div class="corpo"><div><${H} class="titulo" ${H === 'h3' ? 'style="font-size:clamp(2rem,3.4vw,3.2rem)"' : ''}>${esc(m.titulo)}</${H}><p>${esc(m.texto)}</p>${n ? `<button class="botao" data-toca="" data-sala="${id}">${ico('toca')}Tocar a playlist</button>` : ''}
    <div class="mais"><h3>Playlists mais longas</h3>${m.externas.map(externa).join('')}</div></div><ol class="faixas${n ? '' : ' sem-som'}">${fs.map(f => faixa(id, f)).join('')}</ol></div>`;
}
function marcaFaixas() {
  $$('[data-f]').forEach(l => l.classList.toggle('tocando', l.dataset.f === atual()));
  $$('.tocar[data-toca]').forEach(b => { if (!b.dataset.toca) return; const on = b.dataset.toca === atual() && tocando(); b.innerHTML = ico(on ? 'pausa' : 'toca'); });
}
document.addEventListener('tocador', marcaFaixas);
document.addEventListener('click', e => { const b = e.target.closest('[data-toca]'); if (b) toca(b.dataset.sala, b.dataset.toca || null); });

/* ---------- entrada ---------- */
function inicio() {
  veste(sala('gotico').cores); const dia = Math.floor(Date.now() / 864e5), od = obras.filter(o => pilar('obras/' + o.id)), o = od[dia * 7 % (od.length || 1)];
  main.innerHTML = `<section class="arcada" aria-label="Escolha uma sala"><div class="letreiro"><div class="casa"><h1 tabindex="-1">Nave</h1><p>Nove salas de história da arte, da arquitetura e da música. Cada porta tem o arco da sua época. Dentro há pinturas comentadas, maquetes que se abrem ao meio e a música que se ouvia ali.</p></div>
    ${salas.map(s => `<div class="nomeada" data-n="${s.id}" data-letra="${s.id}" aria-hidden="true"><b>${s.curto}</b><i>${s.chamada}</i></div>`).join('')}</div>
    <div class="portas">${salas.map(s => `<a href="#sala-${s.id}" data-s="${s.id}">${porta(s.id, { img: { src: src('salas/' + s.id, 1), foco: s.capa.foco } })}<span class="rotulo"><span data-letra="${s.id}">${s.curto}</span><small>${s.anos}</small></span></a>`).join('')}</div></section>
  ${pilar('sonho') ? `<section class="sonho"><div class="quadro" style="--ar:${AR('sonho')}"><div class="fala"><h2 class="titulo">O sonho do arquiteto</h2><p>${esc(sonho.texto)}</p></div><div class="rola"><div class="folha">${im('sonho', 0, 'alt="Pintura de Thomas Cole: um arquiteto deitado sobre livros, no alto de uma coluna, contempla templos egípcios, gregos e romanos e uma igreja gótica" loading="lazy"')}${sonho.pinos.map((p, i) => `<button class="pino" data-p="${i}" aria-expanded="false" style="--x:${p.x}%;--y:${p.y}%" aria-label="${esc(p.nome)}"></button>`).join('')}</div></div></div></section>` : ''}
  <section class="bloco claro tons"><div class="cabeca"><div><h2 class="titulo">Dezoito maquetes para abrir ao meio</h2><p class="sub">Gire o prédio, passe a faca e veja como ele para em pé. Cada parte tem nome e função.</p></div>${parSetas('Maquetes')}</div><div class="trilho" tabindex="0" role="region" aria-label="Maquetes">${['notre-dame', 'panteao', 'sao-francisco', 'florenca', 'santa-sofia', 'masp', 'karlskirche', 'maria-laach', 'partenon', 'neuschwanstein', 'san-vitale', 'sainte-chapelle', 'tempietto', 'pisa', 'pantheon-paris', 'brandemburgo', 'big-ben', 'wotruba'].map(i => cartaoMaq(maquete(i))).join('')}</div></section>
  ${o ? `<section class="bloco tons" style="${cores(sala(o.sala).cores)};background:var(--parede);color:var(--tinta)"><div class="do-dia"><a class="tela ${moldura(o)}" href="#obra-${o.id}" style="width:min(100%,calc(74svh*${AR('obras/' + o.id)}))">${im('obras/' + o.id, 0, `alt="${alt(o)}" loading="lazy"`)}</a><div><p class="quem">Obra do dia</p><h2>${esc(o.titulo)}</h2><p class="quem">${esc(nomeArt(o))}, ${esc(o.data)}</p><p class="hist">${esc(o.historia)}</p><a class="botao" style="padding-left:22px" href="#obra-${o.id}">Ver de perto</a></div></div></section>` : ''}
  <section class="bloco claro tons" style="padding-bottom:0"><div class="cabeca"><div><h2 class="titulo">O que se ouvia em cada sala</h2><p class="sub">Do epitáfio de Sícilo, gravado em pedra, às nuvens de som de Ligeti.</p></div></div></section>
  <ul class="escuta">${salas.map(s => { const fs = faixasDe(s.id), f = fs.find(f => f.som) || fs[0]; return `<li class="tons" style="${cores(s.cores)};margin:0">${f.som ? botaoFaixa(s.id, f) : '<span></span>'}${silhueta(s.id)}<b data-letra="${s.id}">${s.curto}</b><p>${esc(f.titulo)}<span>${esc(f.autor)}, ${esc(f.data)}</span></p><a class="vai" href="#sala-${s.id}" data-secao="musica" aria-label="Playlist da sala ${s.nome}">Playlist</a></li>`; }).join('')}</ul>`;
  const arc = $('.arcada', main), portas = $$('.portas a', main), cel = matchMedia('(max-width:760px)');
  const espia = id => { arc.classList.toggle('espia', !!id); $$('.nomeada', arc).forEach(n => n.classList.toggle('ativa', n.dataset.n === id)); if (id) veste(sala(id).cores); };
  portas.forEach(a => { a.onpointerenter = e => e.pointerType === 'mouse' && espia(a.dataset.s); a.onfocus = () => a.matches(':focus-visible') && espia(a.dataset.s); a.onblur = () => espia(null); });
  $('.portas', main).onpointerleave = () => espia(null);
  const tr = $('.portas', main), centra = () => { if (!cel.matches) return; const c = tr.scrollLeft + tr.clientWidth / 2, p = portas.reduce((m, a) => (Math.abs(a.offsetLeft + a.offsetWidth / 2 - c) < Math.abs(m.offsetLeft + m.offsetWidth / 2 - c) ? a : m)); portas.forEach(a => a.classList.toggle('centro', a === p)); if (corpo.dataset.vista === 'inicio') veste(sala(p.dataset.s).cores); };
  tr.addEventListener('scroll', centra, { passive: true }); if (cel.matches) { const g = portas[3]; tr.scrollLeft = g.offsetLeft + g.offsetWidth / 2 - tr.clientWidth / 2; centra(); }
  setas($('.trilho', main), $('[data-ant]', main), $('[data-seg]', main));
  const om = new IntersectionObserver(e => corpo.classList.toggle('sem-marca', e.at(-1).isIntersecting)); om.observe($('h1', main)); limpezas.push(() => { om.disconnect(); corpo.classList.remove('sem-marca'); });
  const rola = $('.sonho .rola', main); if (rola) rola.onclick = e => {
    const b = e.target.closest('.pino'), era = $('.nota-pino', main), i = era?.dataset.p; if (e.target.closest('.nota-pino')) return; era?.remove(); $$('.pino', main).forEach(p => p.setAttribute('aria-expanded', 'false')); if (!b || b.dataset.p === i) return;
    const p = sonho.pinos[b.dataset.p], q = $('.sonho .quadro', main).getBoundingClientRect(), r = b.getBoundingClientRect(); b.setAttribute('aria-expanded', 'true');
    const n = document.createElement('div'); n.className = 'nota-pino'; n.dataset.p = b.dataset.p; n.innerHTML = `<b>${esc(p.nome)}</b>${esc(p.texto)}${p.sala ? `<br><a href="#sala-${p.sala}">Entrar na sala ${sala(p.sala).curto}</a>` : ''}`; $('.sonho .quadro', main).append(n); n.setAttribute('role', 'status');
    const x = r.left - q.left + 22, y = r.top - q.top + 22; n.style.left = Math.max(16, Math.min(q.width - n.offsetWidth - 16, x - n.offsetWidth / 2)) + 'px'; n.style.top = (y + 30 + n.offsetHeight > q.height - 12 ? y - 30 - n.offsetHeight : y + 30) + 'px';
  };
  return 'Nave, história da arte';
}

/* ---------- sala ---------- */
const KS = { gotico: 1.3, brutalismo: 0.84, bizantino: 0.86, antiguidade: 0.98, renascimento: 0.98, romanico: 0.95, neoclassico: 0.98 };
const FUNDO_MUSICA = { antiguidade: 'misterios', bizantino: 'justiniano', romanico: 'beatus', gotico: 'unicornio', renascimento: 'atenas', barroco: 'licao-musica', neoclassico: 'horacios', romantismo: 'temerario', brutalismo: 'habitat' };
function verSala(id, secao) {
  const s = sala(id), n = salas.indexOf(s), px = salas[(n + 1) % salas.length], os = obrasDe(id), c = pilar('salas/' + id); if (!s) return null; veste(s.cores);
  main.innerHTML = `<section class="capa"><div class="pintura" style="--foco:${s.capa.foco}">${im('salas/' + id, 0, 'alt="" fetchpriority="high"')}</div><div class="texto"><div><p class="chamada">${esc(s.chamada)}</p><h1 tabindex="-1" data-letra="${id}" style="--k:${KS[id] || 1}">${s.curto}</h1></div><p class="anos">${s.anos}${c ? `<small>Ao fundo: ${esc(s.capa.obra)}. ${esc(s.capa.autor)}</small>` : ''}</p></div></section>
  <nav class="subnav" aria-label="Partes da sala">${[['sala', 'A sala'], ['galeria', id === 'brutalismo' ? 'Obras' : 'Galeria'], ['maquetes', 'Maquetes'], ['musica', 'Música']].map(([k, t]) => `<button data-vai="${k}">${t}</button>`).join('')}</nav>
  <section class="bloco abertura" data-sec="sala"><div class="intro">${s.intro.map(p => `<p>${esc(p)}</p>`).join('')}</div>
    <dl class="ficha"><div><span class="fig">${cabeca(id)}</span><div><dt>${s.arco.nome}</dt><dd>${esc(s.arco.texto)}</dd></div></div><div><span class="fig ag" data-letra="${id}" aria-hidden="true">Ag</span><div><dt>${s.letra.nome}</dt><dd>${esc(s.letra.texto)}</dd></div></div><div><span class="fig cor"></span><div><dt>${s.pigmento.nome}</dt><dd>${esc(s.pigmento.texto)}</dd></div></div></dl></section>
  <section class="bloco reconhecer"><h2>Como reconhecer</h2><ul>${s.reconhecer.map(r => `<li>${esc(r)}</li>`).join('')}</ul></section>
  <section class="galeria" data-sec="galeria"><div class="cabeca"><h2 class="titulo">${id === 'brutalismo' ? 'Sete edifícios' : 'Na parede'}</h2>${parSetas('Obras')}</div>
    <div class="parede" tabindex="0" role="region" aria-label="Galeria da sala">${os.map(o => { const a = AR('obras/' + o.id, 0.8), t = pilar('obras/' + o.id); return `<a class="quadro-obra" href="#obra-${o.id}"><span class="prende"><span class="tela ${moldura(o)}" style="aspect-ratio:${a};${t ? '' : 'background:var(--s1);'}width:min(calc(min(52svh,520px)*${a}),74vw,${a > 1.6 ? 820 : 700}px)">${im('obras/' + o.id, 0, `alt="${alt(o)}" loading="lazy"`)}</span></span><span class="placa"><i>${esc(o.titulo)}</i><span>${esc(nomeArt(o))}<br>${esc(o.data)}</span></span></a>`; }).join('')}</div></section>
  <section data-sec="maquetes"><div class="alvo-palco"></div></section>
  <section class="bloco musica" data-sec="musica"><div class="fundo">${im('obras/' + FUNDO_MUSICA[id], 0, 'alt="" loading="lazy"')}</div>${blocoMusica(id)}</section>
  <a class="passagem tons" href="#sala-${px.id}" style="${cores(px.cores)}"><span class="ir">Próxima sala</span>${porta(px.id, { img: { src: src('salas/' + px.id, 1), foco: px.capa.foco } })}<span class="nm" data-letra="${px.id}">${px.curto}<small>${esc(px.chamada)}</small></span></a>`;
  palco($('.alvo-palco', main), s.maquetes); setas($('.parede', main), $('.galeria [data-ant]', main), $('.galeria [data-seg]', main));
  const bs = $$('.subnav button', main), secs = $$('[data-sec]', main);
  bs.forEach(b => (b.onclick = () => vaiSecao(b.dataset.vai)));
  const ob = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) bs.forEach(b => b.dataset.vai === e.target.dataset.sec ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); }), { rootMargin: '-35% 0px -60%' }); secs.forEach(x => ob.observe(x)); limpezas.push(() => ob.disconnect());
  if (secao) requestAnimationFrame(() => vaiSecao(secao, true));
  return `${s.nome} · Nave`;
}
function vaiSecao(k, seco) { const el = $(`[data-sec=${k}]`, main); if (el) scrollTo({ top: k === 'sala' ? el.offsetTop - 110 : el.getBoundingClientRect().top + scrollY - $('#topo').offsetHeight - ($('.subnav', main)?.offsetHeight || 0) + 1, behavior: seco || !movimento() ? 'instant' : 'smooth' }); }

/* ---------- obra ---------- */
const PESSOA = 'M7 0a3.4 3.4 0 1 1 0 6.8A3.4 3.4 0 0 1 7 0ZM3.6 8h6.8c2 0 2.8 1.2 2.8 3v11.4H11V13h-.8v28H7.6V26H6.4v15H3.8V13H3v9.400H.8V11c0-1.800.8-3 2.800-3Z';
function escala(o) {
  if (/Edifício|navio|Teto|Figuras|Abside/.test(o.dim + o.tecnica)) return ''; const n = s => parseFloat(s.replace(',', '.')); let h, w; const k = u => (u === 'cm' ? 0.01 : 1);
  let m = o.dim.match(/([\d,]+) × ([\d,]+) (m|cm)/); if (m) [h, w] = [n(m[1]) * k(m[3]), n(m[2]) * k(m[3])]; else if ((m = o.dim.match(/([\d,]+) (m|cm)/)) && !/×/.test(o.dim)) { h = n(m[1]) * k(m[2]); w = h * AR('obras/' + o.id); }
  if (!h || w > 14) return ''; const T = Math.max(h + 0.25, 1.9), L = w + 1.5, y = v => T - v, base = h < 1.5 ? 1.5 - h / 2 : 0.12;
  return `<svg class="escala" viewBox="0 0 ${L} ${T}" preserveAspectRatio="xMinYMax meet" role="img" aria-label="Tamanho da obra ao lado de uma pessoa de 1,70 m"><rect x="0" y="${y(base + h)}" width="${w}" height="${h}"/><g transform="translate(${w + 0.5} ${T - 1.7}) scale(${1.7 / 41})"><path d="${PESSOA}"/></g><line x1="0" x2="${L}" y1="${T}" y2="${T}" stroke-width="${T / 90}"/></svg>`;
}
function verObra(id) {
  const o = obras.find(x => x.id === id); if (!o) return null; const s = sala(o.sala), a = artistas[o.artista], os = obrasDe(o.sala), k = os.indexOf(o), an = os[(k - 1 + os.length) % os.length], pr = os[(k + 1) % os.length], m = pilar('obras/' + id), outras = obras.filter(x => x.artista === o.artista && x !== o); veste(s.cores);
  const pts = o.repare.map(r => (typeof r === 'string' ? { t: r } : r)), comPino = pts.some(p => p.x != null) && m;
  main.innerHTML = `<article class="obra"><div class="alvo-lupa visor"></div><div class="sobre"><a class="volta" href="#sala-${s.id}" data-secao="galeria">${ico('esq')}Sala ${s.curto}</a><h1 tabindex="-1">${esc(o.titulo)}</h1><p class="de">${esc(a.nome)}<br>${esc(o.data)}</p><p class="hist">${esc(o.historia)}</p>
    <h2>Repare</h2><ul class="repare">${pts.map((p, i) => `<li>${comPino && p.x != null ? `<button data-i="${i}" aria-pressed="false"><span>${i + 1}</span><span>${esc(p.t)}</span></button>` : `<div>${esc(p.t)}</div>`}</li>`).join('')}</ul>
    <h2>Quem fez: ${esc(a.nome)}</h2><p class="sans" style="font-size:1.1rem;margin-bottom:.5em">${esc(a.vida)}</p><p>${esc(a.bio)}</p>${outras.length ? `<p style="margin-top:.7em">Também aqui: ${juntos(outras.map(x => `<a href="#obra-${x.id}">${esc(x.titulo)}</a>`))}.</p>` : ''}
    <h2>Ficha</h2><dl class="tecnica"><dt>Técnica</dt><dd>${esc(o.tecnica)}</dd><dt>Tamanho</dt><dd>${esc(o.dim)}</dd><dt>Onde está</dt><dd>${esc(o.local)}</dd></dl>${escala(o)}
    ${m ? `<p class="credito">Imagem: ${esc(m.autor)}. ${esc(m.licenca)}. <a href="${m.fonte}" target="_blank" rel="noopener">Ver a fonte</a></p>` : ''}</div></article>
  <nav class="vizinhas" aria-label="Outras obras da sala"><a href="#obra-${an.id}">${im('obras/' + an.id, 1, 'alt="" loading="lazy"')}<span><span>Anterior</span><i>${esc(an.titulo)}</i></span></a><a href="#obra-${pr.id}"><span><span>Próxima</span><i>${esc(pr.titulo)}</i></span>${im('obras/' + pr.id, 1, 'alt="" loading="lazy"')}</a></nav>`;
  if (m) { const l = lupa($('.alvo-lupa', main), { src: src('obras/' + id), pequena: src('obras/' + id, 1), w: m.w, h: m.h, alt: alt(o), pontos: pts }), bs = $$('.repare button', main), marca = i => bs.forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === i)); l.aoPonto = marca; limpezas.push(l.fecha);
    bs.forEach(b => (b.onclick = () => { const i = b.getAttribute('aria-pressed') === 'true' ? null : +b.dataset.i; marca(i); l.ponto(i); if (innerWidth <= 900) scrollTo({ top: 0, behavior: movimento() ? 'smooth' : 'instant' }); })); } else $('.alvo-lupa', main).remove();
  return `${o.titulo} · Nave`;
}

/* ---------- maquete avulsa ---------- */
function verMaquete(id) {
  const m = maquete(id); if (!m) return null; veste(sala(m.sala).cores); const k = maquetes.indexOf(m), an = maquetes.at(k - 1), pr = maquetes[(k + 1) % maquetes.length];
  main.innerHTML = `<div class="alvo-palco"></div><nav class="vizinhas" aria-label="Outras maquetes"><a href="#maquete-${an.id}"><img src="img/maquetes/${an.id}.webp" alt=""><span><span>${sala(an.sala).curto}</span><i>${esc(an.nome)}</i></span></a><a href="#maquete-${pr.id}"><span><span>${sala(pr.sala).curto}</span><i>${esc(pr.nome)}</i></span><img src="img/maquetes/${pr.id}.webp" alt=""></a></nav>`;
  palco($('.alvo-palco', main), [id], { titulo: 'h1' }); return `${m.nome} · Nave`;
}

/* ---------- índices ---------- */
const cabSala = (s, extra = '') => `<h2><a href="#sala-${s.id}" data-letra="${s.id}">${s.curto}</a><small>${extra || s.anos}</small></h2>`;
const paginas = {
  obras() { main.innerHTML = `<div class="pagina"><h1 tabindex="-1">Obras</h1><p class="sub">Todas as obras das nove salas, em ordem de época.</p>${salas.map(s => `<section class="grupo">${cabSala(s)}<div class="mosaico">${obrasDe(s.id).map(o => `<a href="#obra-${o.id}" style="--ar:${Math.min(2.4, Math.max(0.6, AR('obras/' + o.id, 0.8))).toFixed(3)}"><span class="im">${im('obras/' + o.id, 1, `alt="${alt(o)}" loading="lazy"`)}</span><i>${esc(o.titulo)}</i><span>${esc(nomeArt(o))}</span></a>`).join('')}</div></section>`).join('')}</div>`; return 'Obras · Nave'; },
  artistas() { main.innerHTML = `<div class="pagina artistas"><h1 tabindex="-1">Artistas</h1><p class="sub">Quem fez o que está nas paredes. Muitos não assinaram: até o Renascimento, o nome importava menos que o ofício.</p>${salas.map(s => `<section class="grupo">${cabSala(s)}${[...new Set(obrasDe(s.id).map(o => o.artista))].map(k => `<article><div><h3>${esc(artistas[k].nome)}</h3><span>${esc(artistas[k].vida)}</span></div><p>${esc(artistas[k].bio)}</p><div class="ob">${obras.filter(o => o.artista === k).map(o => `<a href="#obra-${o.id}">${im('obras/' + o.id, 1, `alt="${esc(o.titulo)}" loading="lazy"`) || esc(o.titulo)}</a>`).join('')}</div></article>`).join('')}</section>`).join('')}</div>`; return 'Artistas · Nave'; },
  maquetes() { main.innerHTML = `<div class="pagina"><h1 tabindex="-1">Maquetes</h1><p class="sub">Dois edifícios por sala, modelados a partir de plantas e medidas publicadas. São simplificações para estudo, não levantamentos exatos.</p><div class="vitrine">${maquetes.map(cartaoMaq).join('')}</div></div>`; return 'Maquetes · Nave'; },
  musica() { main.innerHTML = `<div class="pagina" style="padding-bottom:40px"><h1 tabindex="-1">Música</h1><p class="sub">Uma playlist por sala. ${deFora ? 'As gravações livres tocam aqui mesmo' : 'Algumas gravações livres tocam aqui mesmo; “Ouvir” leva às outras, no Wikimedia Commons'}. YouTube e Spotify abrem a busca pela peça. No tocador, troque a acústica para ouvir a peça como ela soaria sob uma cúpula ou numa catedral.</p><div class="mais" style="max-width:640px"><h3>Para deixar tocando</h3>${radios.map(r => externa({ nome: r.nome, por: r.texto, url: r.url })).join('')}</div></div>${salas.map(s => `<section class="bloco tons musica" style="${cores(s.cores)};color:var(--tinta);background:var(--parede)"><p style="font-size:1.6rem;margin-bottom:.5em"><a href="#sala-${s.id}" data-letra="${s.id}">${s.curto}</a></p>${blocoMusica(s.id)}</section>`).join('')}`; return 'Música · Nave'; },
  creditos() {
    const li = (t, m) => `<li><b>${t}</b><br>${esc(m.autor)}. ${esc(m.licenca)}. <a href="${m.fonte}" target="_blank" rel="noopener">Fonte</a></li>`; const T = Object.fromEntries(salas.flatMap(s => musica[s.id].faixas.map(f => [f.id, f])));
    main.innerHTML = `<div class="pagina"><h1 tabindex="-1">Créditos</h1><p class="sub">De onde vem cada coisa que está aqui.</p>
    <h2 class="sec">Maquetes e portas</h2><p class="prosa">Modelos e desenhos feitos para este site, a partir de plantas e medidas publicadas. Simplificam ornamentos e proporções menores.</p>
    <h2 class="sec">Acústica</h2><p class="prosa">A acústica dos edifícios é uma simulação. O som passa por um eco sintético com o tempo de reverberação de cada lugar: cerca de 11 segundos em Santa Sofia (pesquisa Icons of Sound, Universidade Stanford), cerca de 6 segundos em Notre-Dame antes do incêndio de 2019 e 2 segundos no Musikverein de Viena com a sala cheia (medidas reunidas por Leo Beranek).</p>
    <h2 class="sec">Letras</h2><p class="prosa">Alegreya, Alegreya Sans, ${salas.map(s => s.letra.nome).join(', ')}. Todas com licença SIL Open Font.</p>
    ${Object.keys(sons).length ? `<h2 class="sec">Gravações</h2>${deFora ? '<p class="prosa">As que não estão guardadas no site tocam direto do Wikimedia Commons, que recebe então o endereço IP de quem ouve.</p>' : ''}<ul class="lista-cred">${Object.entries(sons).map(([k, m]) => li(`${esc(T[k]?.titulo)}, ${esc(T[k]?.autor)}`, { ...m, autor: m.interprete || 'Intérprete não identificado' })).join('')}</ul>` : ''}
    <h2 class="sec">Imagens</h2><ul class="lista-cred">${Object.entries(imagens).map(([k, m]) => { const [t, i] = k.split('/'), o = t === 'obras' && obras.find(x => x.id === i), s = t === 'salas' && sala(i); return li(esc(o ? `${o.titulo}, ${nomeArt(o)}` : s ? `${s.capa.obra}, ${s.capa.autor}` : 'O sonho do arquiteto, Thomas Cole'), m); }).join('')}</ul></div>`; return 'Créditos · Nave'; },
};

/* ---------- rotas ---------- */
let limpezas = [], novo = false, pedeSecao = null; const rolagem = new Map(); let hash = null;
history.scrollRestoration = 'manual';
function rota() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'inicio'; if (hash !== null && h === hash) { if (pedeSecao) vaiSecao(pedeSecao); pedeSecao = null; return; }
  if (hash !== null) rolagem.set(hash, ultimo); const primeira = hash === null; hash = h; limpezas.forEach(f => f()); limpezas = []; fechaPalcos();
  const [t, ...r] = h.split('-'), id = r.join('-'); corpo.dataset.vista = h === 'inicio' ? 'inicio' : t; let titulo = null;
  if (t === 'sala' && sala(id)) titulo = verSala(id, pedeSecao); else if (t === 'obra') titulo = verObra(id); else if (t === 'maquete') titulo = verMaquete(id); else if (paginas[h]) { veste(CUBO); titulo = paginas[h](); }
  if (!titulo) { corpo.dataset.vista = 'inicio'; titulo = inicio(); }
  document.title = titulo; marcaFaixas();
  $$('.portinhas a').forEach(a => (t === 'sala' && a.dataset.s === id) || (t === 'obra' && obras.find(o => o.id === id)?.sala === a.dataset.s) || (t === 'maquete' && maquete(id)?.sala === a.dataset.s) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  $$('.indices a').forEach(a => (a.dataset.i === h ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  if (!pedeSecao) scrollTo({ top: novo || primeira ? 0 : rolagem.get(h) || 0, behavior: 'instant' }); if (!primeira) ($('h1', main) || main).focus({ preventScroll: true });
  novo = false; pedeSecao = null;
}
let ultimo = 0; addEventListener('scroll', () => (ultimo = scrollY), { passive: true });
addEventListener('hashchange', rota);
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; novo = true; pedeSecao = a.dataset.secao || null; if (a.getAttribute('href').slice(1) === hash) { e.preventDefault(); pedeSecao ? vaiSecao(pedeSecao) : scrollTo({ top: 0, behavior: movimento() ? 'smooth' : 'instant' }); novo = false; pedeSecao = null; return; }
  // entrar pela porta: o vão cresce até ocupar a tela
  const v = $('.porta .vao', a), s = a.getAttribute('href').replace('#sala-', ''), img = src('salas/' + s); if (!v || !img || !movimento()) return;
  e.preventDefault(); const r = v.getBoundingClientRect(), W = innerWidth, H = innerHeight, t = $('#topo').offsetHeight, veu = document.createElement('div'); veu.className = 'veu'; veu.style.top = t + 'px'; veu.innerHTML = `<img src="${img}" alt="" style="object-position:${sala(s).capa.foco}">`; corpo.append(veu);
  const de = `inset(${Math.max(0, r.top - t)}px ${Math.max(0, W - r.right)}px ${Math.max(0, H - r.bottom)}px ${Math.max(0, r.left)}px round ${r.width / 2}px ${r.width / 2}px 0 0)`;
  const an = veu.animate([{ clipPath: de, opacity: 0.2 }, { opacity: 1, offset: 0.25 }, { clipPath: 'inset(0px 0px 0px 0px round 0px 0px 0 0)', opacity: 1 }], { duration: 720, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'forwards' });
  const fim = () => { novo = true; location.hash = `sala-${s}`; setTimeout(() => veu.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, fill: 'forwards' }).finished.finally(() => veu.remove()), 60); }; an.finished.then(fim, fim);
});
rota();
