// node ferramentas/confere.cjs : abre todas as rotas em três larguras e aponta erros, imagens quebradas, estouro lateral e alvos pequenos.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), raiz = path.join(__dirname, '..');
const T = { html: 'text/html', js: 'text/javascript', css: 'text/css', webp: 'image/webp', woff2: 'font/woff2', mp3: 'audio/mpeg', json: 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(raiz, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': T[f.split('.').pop()] || 'application/octet-stream' }); r.end(b); }); });
(async () => {
  await new Promise(ok => srv.listen(0, ok)); const base = `http://localhost:${srv.address().port}/index.html`;
  const { salas } = await import(path.join(raiz, 'js/dados/salas.js')), { obras } = await import(path.join(raiz, 'js/dados/obras.js')), { maquetes } = await import(path.join(raiz, 'js/dados/maquetes.js'));
  const ids = o => (Array.isArray(o) ? o.map(x => x.id) : Object.keys(o));
  const rotas = ['inicio', ...salas.map(s => 'sala-' + s.id), ...obras.map(o => 'obra-' + o.id), ...ids(maquetes).map(m => 'maquete-' + m), 'obras', 'artistas', 'maquetes', 'musica', 'creditos'], b = await chromium.launch(); let ruim = 0;
  const larguras = (process.env.L || '360,700,1440').split(',').map(Number);
  await Promise.all(larguras.map(async L => {
    const p = await b.newPage({ viewport: { width: L, height: 900 }, reducedMotion: 'reduce' }); let rota = ''; const mal = m => { ruim++; console.log(L, rota, m); };
    p.on('pageerror', e => mal('ERRO ' + e.message)); p.on('console', m => m.type() === 'error' && mal('console ' + m.text())); p.on('response', r => r.status() > 399 && mal(r.status() + ' ' + r.url()));
    await p.goto(base);
    for (rota of rotas) {
      await p.evaluate(r => { location.hash = r; }, rota); await p.waitForTimeout(250);
      const r = await p.evaluate(async () => {
        document.querySelectorAll('img[loading=lazy]').forEach(i => (i.loading = 'eager')); await Promise.race([Promise.all([...document.images].map(i => i.decode().catch(() => {}))), new Promise(k => setTimeout(k, 8000))]);
        const W = document.documentElement.clientWidth, vis = e => { const c = e.getBoundingClientRect(); return c.width && c.height; };
        return { h1: document.querySelectorAll('main h1').length, larg: document.documentElement.scrollWidth - W, quebradas: [...document.images].filter(i => vis(i) && !i.naturalWidth).map(i => i.src.slice(-50)), semAlt: [...document.images].filter(i => !i.hasAttribute('alt')).length,
          semNome: [...document.querySelectorAll('main button,main a')].filter(e => vis(e) && !(e.textContent.trim() || e.getAttribute('aria-label') || e.querySelector('img[alt]:not([alt=""])'))).length, miudos: [...document.querySelectorAll('main button')].filter(e => { const c = e.getBoundingClientRect(); return c.width && (c.width < 40 || c.height < 40) && !e.classList.contains('alfinete'); }).map(e => e.className + ':' + e.textContent.trim().slice(0, 20)).slice(0, 3) };
      });
      if (r.h1 !== 1) mal('h1=' + r.h1); if (r.larg > 0) mal('estoura ' + r.larg + 'px'); if (r.quebradas.length) mal('imagens ' + r.quebradas); if (r.semAlt) mal('sem alt ' + r.semAlt); if (r.semNome) mal('sem nome ' + r.semNome); if (r.miudos.length) mal('alvos pequenos ' + r.miudos);
    }
    await p.close();
  }));
  console.log(rotas.length, 'rotas ×', larguras.length, 'larguras;', ruim, 'problemas'); await b.close(); srv.close();
})();
