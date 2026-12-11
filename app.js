const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');

if (menu && navigation) {
  menu.hidden = false;
  const setMenuOpen = (open) => {
    menu.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('open', open);
  };
  menu.addEventListener('click', () => setMenuOpen(menu.getAttribute('aria-expanded') === 'false'));
  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      menu.focus();
    }
  });
}

const videos = document.querySelectorAll('video');
videos.forEach((video) => {
  video.addEventListener('play', () => {
    videos.forEach((other) => {
      if (other !== video) other.pause();
    });
  });
});

const filters = document.querySelector('.demo-filters');
const demoCards = document.querySelectorAll('.demo-tile');
const demoCount = document.querySelector('#demo-count');

if (filters && demoCount) {
  filters.hidden = false;
  filters.addEventListener('click', (event) => {
    const filter = event.target.closest('button[data-filter]');
    if (!filter) return;
    filters.querySelectorAll('button').forEach((button) => {
      button.setAttribute('aria-pressed', String(button === filter));
    });
    let count = 0;
    demoCards.forEach((card) => {
      const visible = filter.dataset.filter === 'all' || filter.dataset.filter === card.dataset.kind;
      card.hidden = !visible;
      if (visible) count += 1;
    });
    demoCount.textContent = count + (count === 1 ? ' item' : ' items');
  });
}

const viewer = document.querySelector('#media-dialog');
if (viewer && typeof viewer.showModal === 'function') {
  const title = viewer.querySelector('#media-title');
  const brand = viewer.querySelector('#media-brand');
  const description = viewer.querySelector('#media-description');
  const original = viewer.querySelector('#media-original');
  const stage = viewer.querySelector('#media-stage');
  let trigger;

  document.querySelectorAll('a[data-media]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = link;
      title.textContent = link.querySelector('h3, strong').textContent;
      brand.textContent = link.querySelector('.tag').textContent;
      description.textContent = link.querySelector('.tile-desc')?.textContent ?? '';
      description.hidden = !description.textContent;
      original.href = link.href;
      const isVideo = link.dataset.media === 'video';
      const asset = document.createElement(isVideo ? 'video' : 'img');
      asset.src = link.href;
      if (isVideo) {
        asset.controls = true;
        asset.playsInline = true;
        asset.poster = link.querySelector('img').src;
        asset.setAttribute('aria-label', title.textContent);
      } else {
        asset.alt = title.textContent;
      }
      stage.replaceChildren(asset);
      viewer.showModal();
      if (isVideo) asset.play().catch(() => {});
    });
  });

  viewer.addEventListener('close', () => {
    stage.querySelector('video')?.pause();
    stage.replaceChildren();
    trigger?.focus();
  });
}
