// node ferramentas/sons.cjs <sons.json> <pasta com os originais>
// sons.json: { idDaFaixa: { arq, interprete, licenca, fonte, remoto, seg, de?, dur?, mono? } }. Precisa do ffmpeg no PATH.
// Converte para MP3, iguala o volume, apara (de/dur em segundos, com fade) e escreve js/dados/sons.js.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process'), raiz = path.join(__dirname, '..');
const [, , lista, dir] = process.argv, S = JSON.parse(fs.readFileSync(lista)), out = {}; fs.mkdirSync(path.join(raiz, 'som'), { recursive: true }); let total = 0; const falta = [];
const dura = f => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);
for (const [id, s] of Object.entries(S)) {
  const ent = path.join(dir, s.arq), sai = path.join(raiz, 'som', id + '.mp3'); if (!fs.existsSync(ent)) { out[id] = { remoto: s.remoto, seg: s.seg, interprete: s.interprete, licenca: s.licenca, fonte: s.fonte }; falta.push(id); continue; } // sem arquivo: o site toca do Wikimedia Commons ou leva à página da gravação
  const cheio = dura(ent), de = s.de || 0, dur = Math.min(s.dur || 1e9, cheio - de);
  if (!fs.existsSync(sai)) execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(de), '-t', String(dur), '-i', ent, '-map', '0:a:0', '-map_metadata', '-1', '-af', [`loudnorm=I=-18:TP=-1.5:LRA=14`, de ? 'afade=t=in:d=0.6' : '', s.dur && de + dur < cheio - 1 ? `afade=t=out:st=${dur - 5}:d=5` : ''].filter(Boolean).join(','), '-ar', '44100', '-ac', s.mono ? '1' : '2', '-b:a', s.mono ? '64k' : '96k', sai]);
  const kb = fs.statSync(sai).size / 1024; total += kb; out[id] = { src: `som/${id}.mp3`, seg: Math.round(dura(sai)), interprete: s.interprete, licenca: s.licenca, fonte: s.fonte }; if (s.dur && de + dur < cheio - 1) out[id].trecho = true;
  console.log(id.padEnd(16), String(out[id].seg).padStart(4) + 's', Math.round(kb) + ' KB');
}
fs.writeFileSync(path.join(raiz, 'js/dados/sons.js'), '// Gerado por ferramentas/sons.cjs\nexport const sons = ' + JSON.stringify(out, null, 1) + ';\n'); if (falta.length) console.log('sem arquivo:', falta.join(', ')); console.log(Object.keys(out).length - falta.length, 'faixas,', (total / 1024).toFixed(1), 'MB');
