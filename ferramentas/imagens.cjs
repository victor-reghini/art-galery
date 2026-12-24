// node ferramentas/imagens.cjs <escolhas.json> <pasta com os originais>
// Gera img/<id>.webp (até 1920 × 2400) e img/<id>-p.webp, e escreve js/dados/imagens.js com autoria e licença.
const fs = require('fs'), path = require('path'), sharp = require(process.env.SHARP || 'sharp'), raiz = path.join(__dirname, '..');
// recorte em % [esquerda, topo, direita, base] para tirar molduras, réguas e bordas do escaneamento
const CORTE = JSON.parse(fs.readFileSync(path.join(__dirname, 'recortes.json')));
const LIC = l => (/^(public domain|pd)/i.test(l) || !l ? 'Domínio público' : l === 'CC0' ? 'CC0, domínio público' : l);
const limpa = s => s.replace(/^(Photographer|Photo|Author|Unknown author)\s*:?\s*/i, '').replace(/\s*\(\s*(talk|discussão|contribs?).*$/i, '').replace(/Creator:\s*/i, '').replace(/\s+/g, ' ').trim();
// autoria conferida na página de cada foto, quando o campo do Commons traz o autor da obra e não o do registro
const AUTOR = { 'obras/autun': 'Lamettrie', 'obras/teresa': 'Alvesgaspar', 'salas/brutalismo': 'Mike Peel (www.mikepeel.net)', 'obras/national-theatre': 'Aurelien Guichard' };
(async () => {
  const [, , lista, dir] = process.argv, esc = JSON.parse(fs.readFileSync(lista)), out = {};
  const so = process.env.SO?.split(','); // SO=obras/venus,sonho refaz só essas imagens
  if (so) Object.assign(out, (await import(path.join(raiz, 'js/dados/imagens.js'))).imagens);
  for (const id of Object.keys(esc).sort()) { if (so && !so.includes(id)) continue;
    if (id.startsWith('x/')) continue; const f = esc[id], ent = path.join(dir, id.replace('/', '__') + '.jpg'), sai = path.join(raiz, 'img', id); if (!fs.existsSync(ent + '.txt')) { console.log('falta', id); continue; }
    let b = sharp(ent, { limitInputPixels: false }).rotate(), m = await sharp(await b.toBuffer()).metadata(); const c = CORTE[id];
    b = sharp(await sharp(ent).rotate().toBuffer()); if (c) b = sharp(await b.extract({ left: Math.round(m.width * c[0] / 100), top: Math.round(m.height * c[1] / 100), width: Math.round(m.width * (100 - c[0] - c[2]) / 100), height: Math.round(m.height * (100 - c[1] - c[3]) / 100) }).toBuffer());
    fs.mkdirSync(path.dirname(sai), { recursive: true }); const buf = await b.toBuffer(), capa = id.startsWith('salas') || id === 'sonho';
    let g; for (const [L, q] of [[1920, capa ? 78 : 80], [1920, 70], [1600, 66], [1400, 58]]) { g = await sharp(buf).resize({ width: L, height: L * 1.25, fit: 'inside', withoutEnlargement: true }).webp({ quality: q, effort: 5, smartSubsample: true }).toFile(sai + '.webp'); if (g.size < 9e5) break; }
    await sharp(buf).resize({ width: capa ? 1000 : 640, height: capa ? 900 : 640, fit: capa ? 'outside' : 'inside', withoutEnlargement: true }).webp({ quality: 76, effort: 5 }).toFile(sai + '-p.webp');
    const lic = LIC(f.lic); out[id] = { w: g.width, h: g.height, autor: /domínio/i.test(lic) ? 'reprodução via Wikimedia Commons' : AUTOR[id] || limpa(f.autor), licenca: lic, fonte: f.pag };
  }
  fs.writeFileSync(path.join(raiz, 'js/dados/imagens.js'), '// Gerado por ferramentas/imagens.cjs\nexport const imagens = ' + JSON.stringify(out, null, 1) + ';\n'); console.log(Object.keys(out).length, 'imagens');
})();
