#!/usr/bin/env node
/**
 * Yayından sonra değişen sayfaları IndexNow ile Bing'e bildirir (ChatGPT ve Copilot aramaları Bing dizinini kullanır).
 *   node tools/indexnow.mjs <önceki-commit> [<yeni-commit>]        --dry: yalnız listeyi yazar
 * Anahtar gizli değildir: kökteki <anahtar>.txt dosyası sitenin sahibi olduğumuzu gösterir, silme.
 * Adres, sayfanın kendi canonical etiketinden okunur; noindex ve canonical'sız sayfalar atlanır.
 */
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const KEY = '8a0c8a2d5392c1ecb228d39ab00e45f6';
const HOST = 'ufedigital.github.io';
const arg = process.argv.slice(2).filter((a) => a !== '--dry');
const [once, simdi = 'HEAD'] = arg;
if (!/^[0-9a-f]{7,40}$/.test(once || '') || /^0+$/.test(once)) { console.log('Önceki commit yok, bildirim atlandı.'); process.exit(0); }

const dosyalar = execFileSync('git', ['diff', '--name-only', '--diff-filter=AMR', '-z', once, simdi, '--', '*.html'], { encoding: 'utf8', maxBuffer: 1 << 26 }).split('\0').filter(Boolean);
const urls = new Set();
for (const f of dosyalar) {
  if (f.startsWith('_') || !fs.existsSync(f)) continue;
  const h = fs.readFileSync(f, 'utf8');
  if (/<meta name="robots"[^>]*noindex/i.test(h)) continue;
  const u = h.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (u?.startsWith(`https://${HOST}/`)) urls.add(u);
}
const urlList = [...urls].slice(0, 10000);
console.log(`${urlList.length} sayfa bildirilecek.\n${urlList.slice(0, 20).join('\n')}`);
if (!urlList.length || process.argv.includes('--dry')) process.exit(0);
const govde = JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList });
// Anahtar dosyası ilk istekte henüz doğrulanmamış olabilir (403): bekleyip yeniden dene.
for (let i = 1; i <= 4; i++) {
  const r = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: govde,
  });
  console.log(`IndexNow yanıtı: ${r.status} ${(await r.text()).slice(0, 300)}`); // 200 ve 202 başarılı
  if (r.ok) process.exit(0);
  if (r.status !== 403 && r.status < 500 || i === 4) break;
  await new Promise((f) => setTimeout(f, 45000));
}
process.exit(1);
