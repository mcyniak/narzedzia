// Podmienia linki „Pobierz” na bezpośrednie pliki z najnowszego wydania.
// Bez odpowiedzi z GitHuba zostają linki do strony wydania z index.html.
for (const program of document.querySelectorAll('[data-repo]')) {
  fetch(`https://api.github.com/repos/mcyniak/${program.dataset.repo}/releases/latest`)
    .then((o) => (o.ok ? o.json() : Promise.reject(new Error(`GitHub: ${o.status}`))))
    .then((wydanie) => {
      program.querySelector('[data-wersja]').textContent = `Wersja ${wydanie.tag_name.replace(/^v/, '')}`;
      for (const link of program.querySelectorAll('[data-plik]')) {
        const plik = wydanie.assets.find((p) => new RegExp(link.dataset.plik).test(p.name));
        if (!plik) continue;
        link.href = plik.browser_download_url;
        link.querySelector('small').textContent = `${Math.round(plik.size / 1048576)} MB`;
      }
    })
    .catch((blad) => console.warn(program.dataset.repo, blad.message));
}
