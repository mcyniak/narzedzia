# Narzędzia FlexiPower

Strona startowa dla pracowników z linkami do narzędzi: **https://mcyniak.github.io/narzedzia/**

- Cała strona to `public/index.html` i `public/styles.css`. Nowe narzędzie = skopiowany blok `<div class="pozycja">`.
- `public/wydania.js` pobiera z GitHuba numer i pliki najnowszego wydania Scyzoryka Projektowego i Kalkulatora OZC,
  więc po nowym wydaniu nic tu nie trzeba zmieniać. Gdy GitHub nie odpowie, przyciski prowadzą do strony wydania.
- Filmy z instrukcjami: `public/filmy/<nazwa>.mp4` i okładka `.jpg`. Link prosto do filmu: `…/narzedzia/#film-varmero`.
- Zgłoszenia OSD: `public/zgloszenia-osd/`. Po zmianie w programie: `npm run build` w repozytorium `zgloszenia-osd`, potem tutaj
  `node dodaj-osd.mjs` i push. Skrypt kopiuje też `odczyt.js` (modele do odczytu skanów). Pliku `profil-firmy.js` nie wolno tu dodawać, bo są w nim dane firmy.
- Każdy push do `main` publikuje folder `public/` na GitHub Pages.
- Repozytorium i strona są publiczne: bez haseł i danych klientów.
