// node ferramentas/posteres.cjs <pastaVolume> <pastaCorte>  → img/maquetes/<id>.webp e <id>-corte.webp
const fs = require('fs'), path = require('path'); const sharp = require(process.env.SHARP || 'sharp');
(async () => {
  const { maquetes } = await import('../js/dados/maquetes.js'); const [, , a, b] = process.argv, out = path.join(__dirname, '../img/maquetes'); fs.mkdirSync(out, { recursive: true });
  for (const [dir, suf] of [[a, ''], [b, '-corte']]) if (dir && fs.existsSync(dir)) for (const f of fs.readdirSync(dir)) {
    const m = maquetes.find(m => f.startsWith(`m=${m.arq}_`)); if (!m) continue;
    await sharp(path.join(dir, f)).webp({ quality: 84, smartSubsample: true }).toFile(path.join(out, m.id + suf + '.webp'));
  }
})();
