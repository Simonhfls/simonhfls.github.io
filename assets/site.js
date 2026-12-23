const root = document.documentElement;
const navLinks = [...document.querySelectorAll('nav a')];
const dialog = document.querySelector('#citation');
const citation = dialog.querySelector('pre');
const copyStatus = dialog.querySelector('[role="status"]');

for (const button of document.querySelectorAll('.cite')) {
  button.hidden = false;
  button.addEventListener('click', () => {
    copyStatus.textContent = '';
    citation.textContent = button.closest('article').querySelector('pre').textContent;
    dialog.showModal();
    citation.scrollTop = 0;
  });
}
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
document.querySelector('#copy-cite').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(citation.textContent);
    copyStatus.textContent = 'Copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(citation);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = 'Press ⌘C or Ctrl+C';
  }
});

function updateNav() {
  const offset = document.querySelector('header').offsetHeight + 55;
  const atEnd = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
  let current = navLinks[0];
  for (const link of navLinks) {
    const section = document.querySelector(link.hash);
    if (section.getBoundingClientRect().top <= offset) current = link;
  }
  if (atEnd && window.scrollY > 0) current = navLinks[navLinks.length - 1];
  for (const link of navLinks) {
    if (link === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

updateNav();
window.addEventListener('scroll', updateNav, {passive: true});
window.addEventListener('resize', updateNav);
window.addEventListener('hashchange', updateNav);
window.addEventListener('load', updateNav);
