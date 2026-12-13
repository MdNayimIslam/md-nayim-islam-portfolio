(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Header state
  const header = document.querySelector('.header');
  const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('#navigation');
  if (menu && nav) {
    header?.classList.add('menu-ready');
    const setOpen = (open) => {
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      nav.classList.toggle('open', open);
    };
    menu.addEventListener('click', () => setOpen(menu.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { setOpen(false); menu.focus(); }
    });
  }

  // Reveal on scroll
  const revealables = document.querySelectorAll('.reveal');
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealables.forEach((el) => io.observe(el));
  }

  const preview = document.querySelector('.reel-card video');
  const previewToggle = document.querySelector('.reel-motion');
  if (preview && previewToggle) {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let enabled = !motion.matches;
    let visible = false;

    const updatePreviewControl = () => {
      previewToggle.textContent = preview.paused ? 'Play preview' : 'Pause preview';
    };
    const syncPreview = () => {
      if (enabled && visible && !document.hidden) {
        if (!preview.getAttribute('src')) preview.src = preview.dataset.src;
        preview.play().catch(updatePreviewControl);
      } else {
        preview.pause();
      }
    };

    previewToggle.hidden = false;
    updatePreviewControl();
    preview.addEventListener('playing', updatePreviewControl);
    preview.addEventListener('pause', updatePreviewControl);
    previewToggle.addEventListener('click', () => {
      enabled = preview.paused;
      visible = true;
      syncPreview();
    });
    document.addEventListener('visibilitychange', syncPreview);
    motion.addEventListener('change', () => {
      if (motion.matches) enabled = false;
      syncPreview();
    });
    if ('IntersectionObserver' in window) {
      const previewObserver = new IntersectionObserver(([entry]) => {
        visible = entry.intersectionRatio >= 0.25;
        syncPreview();
      }, { threshold: 0.25 });
      previewObserver.observe(preview);
    }
  }

  // Spotlight on service cards
  document.querySelectorAll('.service').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%');
      card.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%');
    });
  });

  // Only one video plays at a time
  document.addEventListener('play', (e) => {
    if (!(e.target instanceof HTMLVideoElement) || e.target.muted) return;
    document.querySelectorAll('video').forEach((v) => { if (v !== e.target && !v.muted) v.pause(); });
  }, true);

  // Copy email
  const toast = document.querySelector('.toast');
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        if (toast) { toast.textContent = 'Email copied'; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2200); }
      } catch { window.location.href = 'mailto:' + btn.dataset.copy; }
    });
  });

  // Year
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  // Each library is fully visible until its filters are ready.
  const reportsLink = document.getElementById('ad-reports-link');
  if (reportsLink && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      if (!entries.some(e => e.isIntersecting)) return;
      io.disconnect();
      fetch('./assets/data/ad-reports.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).then(d => {
        const any = d && (d.brands || []).some(b => Object.values(b.reports || {}).some(r => r && r.verified === true));
        if (any) reportsLink.hidden = false;
      }).catch(() => {});
    }, { rootMargin: '800px 0px' });
    io.observe(document.getElementById('results') || reportsLink.parentElement);
  }

  const filters = document.querySelector('.filters');
  if (filters) {
    const projectTools = filters.closest('.project-tools');
    const tiles = document.querySelectorAll(projectTools ? '.project-card' : '.creative-tile');
    const count = document.querySelector(projectTools ? '#project-count' : '#creative-count');
    const showAll = document.querySelector('#show-projects');
    const buttons = [...filters.querySelectorAll('button[data-filter]')];

    const selectFilter = (value, updateUrl = false) => {
      if (updateUrl) {
        const url = new URL(location.href);
        if (value === buttons[0].dataset.filter) url.searchParams.delete('filter');
        else url.searchParams.set('filter', value);
        url.hash = projectTools ? 'products' : 'library';
        history.replaceState(null, '', url);
      }
      buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.filter === value)));
      let visible = 0;
      tiles.forEach((tile) => {
        const categories = tile.dataset.topics?.split(' ') || [tile.dataset.kind];
        tile.hidden = value !== 'all' && !categories.includes(value);
        if (!tile.hidden) visible++;
      });
      const noun = projectTools ? 'project' : 'item';
      count.textContent = visible + ' ' + noun + (visible === 1 ? '' : 's');
      if (showAll) {
        showAll.hidden = value === 'all';
        showAll.textContent = 'View all ' + tiles.length + ' projects';
      }
    };

    filters.hidden = false;
    if (projectTools) projectTools.hidden = false;
    const requested = new URLSearchParams(location.search).get('filter') || location.hash.slice(1);
    const linkedProject = projectTools && document.getElementById(location.hash.slice(1));
    const value = linkedProject?.classList?.contains('project-card') ? 'all' : requested;
    const initial = buttons.find((button) => button.dataset.filter === value) || buttons[0];
    selectFilter(initial.dataset.filter);
    buttons.forEach((button) => {
      button.addEventListener('click', () => selectFilter(button.dataset.filter, true));
    });
    showAll?.addEventListener('click', () => {
      selectFilter('all', true);
      filters.querySelector('[data-filter="all"]').focus({ preventScroll: true });
      filters.scrollIntoView({ block: 'start' });
    });
  }

  // Media viewer
  const viewer = document.querySelector('#media-dialog');
  if (viewer && typeof viewer.showModal === 'function') {
    const title = viewer.querySelector('#media-title');
    const brand = viewer.querySelector('#media-brand');
    const desc = viewer.querySelector('#media-description');
    const original = viewer.querySelector('#media-original');
    const stage = viewer.querySelector('#media-stage');
    let trigger;
    const text = (link, sel) => link.querySelector(sel)?.textContent.trim() || '';

    document.querySelectorAll('a[data-media]').forEach((link) => {
      link.addEventListener('click', (e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        trigger = link;
        title.textContent = link.dataset.title || text(link, 'h3, strong');
        brand.textContent = link.dataset.brand || text(link, '.tag');
        desc.textContent = link.dataset.desc || text(link, '.tile-desc');
        desc.hidden = !desc.textContent;
        original.href = link.href;
        const isVideo = link.dataset.media === 'video';
        const asset = document.createElement(isVideo ? 'video' : 'img');
        asset.src = link.href;
        if (isVideo) {
          asset.controls = true;
          asset.playsInline = true;
          const poster = link.querySelector('img');
          if (poster) asset.poster = poster.currentSrc || poster.src;
          asset.setAttribute('aria-label', title.textContent);
        } else {
          asset.alt = title.textContent;
        }
        stage.replaceChildren(asset);
        viewer.showModal();
        if (isVideo) asset.play().catch(() => {});
      });
    });
    viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); });
    viewer.addEventListener('close', () => {
      stage.querySelector('video')?.pause();
      stage.replaceChildren();
      trigger?.focus();
    });
  }
})();
