// Filmy z instrukcjami w oknie na stronie. Adres …/#film-varmero otwiera od razu dany film (do wysłania komuś).
// Bez JavaScriptu link po prostu otwiera plik MP4.
const kino = document.getElementById('kino'), wideo = kino.querySelector('video');
const linki = [...document.querySelectorAll('[data-film]')];

function otworz(link) {
  document.getElementById('kino-tytul').textContent = 'Instrukcja: ' + link.dataset.tytul;
  wideo.poster = `filmy/${link.dataset.film}.jpg`;
  wideo.src = link.getAttribute('href');
  if (!kino.open) kino.showModal();
  history.replaceState(null, '', '#film-' + link.dataset.film);
}
for (const link of linki) {
  link.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    otworz(link);
    wideo.play().catch(() => { /* przeglądarka poczeka na kliknięcie */ });
  });
}
document.getElementById('kino-zamknij').addEventListener('click', () => kino.close());
kino.addEventListener('click', (e) => { if (e.target === kino) kino.close(); });
kino.addEventListener('close', () => {
  wideo.pause();
  wideo.removeAttribute('src');
  wideo.load();
  history.replaceState(null, '', location.pathname);
});
const zAdresu = () => { const l = linki.find((x) => '#film-' + x.dataset.film === location.hash); if (l) otworz(l); };
window.addEventListener('hashchange', zAdresu);
zAdresu();
