// Zgłasza adresy z sitemap.xml do IndexNow (Bing, Yandex, Seznam i inne).
// Użycie: npm run indexnow            -> wszystkie adresy z sitemap
//         npm run indexnow -- /a.html  -> tylko podane ścieżki
// Uruchamiaj PO wdrożeniu (push na master), bo wyszukiwarka sprawdza plik klucza na żywej stronie.
import { readFileSync } from 'node:fs';

const HOST = 'web-canvas.pl';
const KEY = 'ca1394955b071fa685ae84d155bb2e85';

const args = process.argv.slice(2);
const urls = args.length
  ? args.map((p) => new URL(p, `https://${HOST}`).href)
  : [...readFileSync(new URL('../public/sitemap.xml', import.meta.url), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${res.status} ${res.statusText}, zgłoszono ${urls.length} adresów`);
if (res.status >= 400) { console.log(await res.text()); process.exit(1); }
