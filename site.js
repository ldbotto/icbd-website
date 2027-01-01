/* The menu: marks the current page, and opens and closes on a phone. */
{
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelector(`.site-menu a[href="${here.replace(/["\\]/g, "")}"]`)?.setAttribute("aria-current", "page");
  document.querySelector('.skip').addEventListener('click', e => { e.preventDefault(); const m = document.getElementById('page'); m.scrollIntoView(); m.focus(); });
  const button = document.querySelector('.menu-button'), menu = document.getElementById('site-menu');
  const set = open => { menu.classList.toggle('open', open); button.setAttribute('aria-expanded', open); button.textContent = open ? 'Close' : 'Menu'; };
  button.addEventListener('click', () => set(!menu.classList.contains('open')));
  addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { set(false); button.focus(); } });
}
