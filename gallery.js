'use strict';
document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
const galleryButtons = [...document.querySelectorAll('[data-full]')];
if (galleryButtons.length) {
  const dialog = document.createElement('dialog');
  dialog.className = 'image-viewer';
  dialog.setAttribute('aria-label', 'Portfolio image viewer');
  dialog.innerHTML = '<div class="viewer-controls"><span class="viewer-count" aria-live="polite"></span><button type="button" class="viewer-close">Close</button></div><div class="viewer-stage"><img alt=""></div><p class="viewer-caption"></p><div class="viewer-navigation"><button type="button" class="viewer-prev">Previous image</button><button type="button" class="viewer-next">Next image</button></div>';
  document.body.append(dialog);
  const img = dialog.querySelector('img');
  const previous = dialog.querySelector('.viewer-prev');
  const next = dialog.querySelector('.viewer-next');
  let current = 0;
  let opener;
  const update = () => {
    const item = galleryButtons[current];
    img.src = item.dataset.full;
    img.alt = item.dataset.caption;
    dialog.querySelector('.viewer-caption').textContent = item.dataset.caption;
    dialog.querySelector('.viewer-count').textContent = `${current + 1} of ${galleryButtons.length}`;
    previous.disabled = current === 0;
    next.disabled = current === galleryButtons.length - 1;
  };
  const move = delta => { if (current + delta >= 0 && current + delta < galleryButtons.length) { current += delta; update(); } };
  galleryButtons.forEach((button, index) => button.addEventListener('click', () => {
    current = index;
    opener = button;
    update();
    dialog.showModal();
    document.body.classList.add('viewer-open');
  }));
  dialog.querySelector('.viewer-close').addEventListener('click', () => dialog.close());
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); move(1); }
  });
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { document.body.classList.remove('viewer-open'); opener?.focus(); });
}
