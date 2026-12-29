// Kopiuje zbudowane Zgłoszenia OSD na stronę: node dodaj-osd.mjs (wcześniej npm run build w zgloszenia-osd).
// Celowo NIE kopiuje profil-firmy.js – są w nim dane firmy i instalatora, a strona jest publiczna.
import fs from 'node:fs';
const zrodlo = new URL('../zgloszenia-osd/dist/Zgloszenia-OSD.html', import.meta.url), cel = new URL('./public/zgloszenia-osd/index.html', import.meta.url);
const html = fs.readFileSync(zrodlo, 'utf8');
if (!html.includes('<meta charset')) throw new Error('Nie znalazłem <meta charset> w ' + zrodlo.pathname);
fs.writeFileSync(cel, html.replace(/<meta charset[^>]*>/i, (m) => m + '\n<meta name="robots" content="noindex, nofollow">'));
// Modele do odczytu skanów (ok. 70 MB). Kopiowane tylko po zmianie, żeby repozytorium nie rosło bez potrzeby.
const modele = new URL('../zgloszenia-osd/dist/odczyt.js', import.meta.url), celModeli = new URL('./public/zgloszenia-osd/odczyt.js', import.meta.url);
if (!fs.existsSync(celModeli) || !fs.readFileSync(modele).equals(fs.readFileSync(celModeli))) { fs.copyFileSync(modele, celModeli); console.log('Skopiowano odczyt.js'); }
console.log('Skopiowano', (html.length / 1048576).toFixed(1), 'MB');
