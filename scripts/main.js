const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');
const colorPreference = window.matchMedia('(prefers-color-scheme: dark)');
function isDark() { return root.dataset.theme === 'dark' || (!root.dataset.theme && colorPreference.matches); }
function updateThemeLabel() {
  const label = isDark() ? 'Activar modo claro' : 'Activar modo oscuro';
  themeButton.setAttribute('aria-label', label);
  themeButton.title = label;
}
themeButton.addEventListener('click', () => {
  root.dataset.theme = isDark() ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
  updateThemeLabel();
});
colorPreference.addEventListener('change', updateThemeLabel);
updateThemeLabel();

const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav-links');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  nav.dataset.open = String(open);
}
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
});
window.matchMedia('(min-width: 741px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

const links = [...nav.querySelectorAll('a')];
const sections = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
let scheduled = false;
function highlightSection() {
  const position = window.scrollY + 150;
  let active = sections.filter(s => s.offsetTop <= position).at(-1);
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) active = sections.at(-1);
  links.forEach(a => {
    const current = Boolean(active && a.getAttribute('href') === '#' + active.id);
    a.classList.toggle('active', current);
    if (current) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
  });
  scheduled = false;
}
window.addEventListener('scroll', () => { if (!scheduled) { scheduled = true; requestAnimationFrame(highlightSection); } }, {passive: true});
window.addEventListener('resize', highlightSection);
highlightSection();
document.getElementById('year').textContent = new Date().getFullYear();
