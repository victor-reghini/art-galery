// node ferramentas/ver.cjs saida.png largura altura caminho [js a executar antes da foto] [esperaMs]
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const raiz = path.resolve(__dirname, '..'), tipos = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u.endsWith('/')) u += 'index.html'; const f = path.join(raiz, u); if (!f.startsWith(raiz) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { console.log('  404', u); r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': tipos[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
(async () => {
  const [, , out, w, h, cam, js, ms] = process.argv; await new Promise(r => srv.listen(0, r));
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: +w, height: +h }, hasTouch: +w < 500, isMobile: +w < 500 });
  p.on('console', m => m.type() === 'error' && console.log('  console:', m.text())); p.on('pageerror', e => console.log('  ERRO', e.message, e.stack?.split('\n').slice(1, 3).join('|')));
  await p.goto(`http://localhost:${srv.address().port}/${cam}`, { waitUntil: 'load' }); await p.waitForTimeout(700);
  if (js) { const r = await p.evaluate(js); if (r !== undefined) console.log(JSON.stringify(r)); }
  await p.waitForTimeout(+(ms || 700)); await p.screenshot({ path: out, fullPage: process.env.TUDO === '1' }); await b.close(); srv.close();
})();
