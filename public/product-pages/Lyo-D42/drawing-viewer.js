const viewer = document.getElementById('drawing-viewer');

if (typeof viewer?.showModal === 'function') {
  const image = viewer.querySelector('img');
  const title = viewer.querySelector('#drawing-title');
  const drawingTitle = title.textContent;
  let opener;

  for (const link of document.querySelectorAll('.mount-plan > a, a[data-preview]')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.setAttribute('aria-controls', viewer.id);

    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      const thumbnail = link.querySelector('img');
      image.src = link.href;
      image.alt = thumbnail.alt;
      image.width = thumbnail.naturalWidth || Number(thumbnail.getAttribute('width'));
      image.height = thumbnail.naturalHeight || Number(thumbnail.getAttribute('height'));
      title.textContent = link.dataset.preview || drawingTitle;
      viewer.showModal();
    });
  }

  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => opener?.focus({ preventScroll: true }));
}
