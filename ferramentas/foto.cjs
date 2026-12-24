// node ferramentas/foto.cjs saida.png largura altura "query" ["query2" ...]  → folha de contato
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const raiz = path.resolve(__dirname, '..'), tipos = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.svg': 'image/svg+xml', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(raiz, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(raiz) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': tipos[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => {
  const [, , dir, w, h, ...qs] = process.argv; fs.mkdirSync(dir, { recursive: true });
  await new Promise(r => srv.listen(0, r)); const base = `http://localhost:${srv.address().port}/ferramentas/bancada.html?`;
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const fila = [...qs]; const um = async () => { for (let q; (q = fila.shift()); ) {
    const p = await b.newPage({ viewport: { width: +w, height: +h } }); p.on('console', m => m.type() === 'error' && console.log('  console:', m.text())); p.on('pageerror', e => console.log('  ERRO', e.message, e.stack?.split('\n')[1]));
    const t = Date.now(); await p.goto(base + q); await p.waitForFunction('window.pronto', null, { timeout: 180000 }).catch(e => console.log('  timeout', q));
    const nome = q.replace(/[^\w.=-]+/g, '_') + '.png'; await p.screenshot({ path: path.join(dir, nome) }); console.log(nome, JSON.stringify(await p.evaluate('window.info')), Date.now() - t + 'ms'); await p.close();
  } };
  await Promise.all([um(), um(), um(), um()]);
  await b.close(); srv.close();
})();
