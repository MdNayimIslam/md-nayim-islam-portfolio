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

  // Rotating roles
  const roles = document.querySelectorAll('.roles span');
  if (roles.length > 1 && !reduce) {
    let i = 0;
    setInterval(() => {
      const current = roles[i];
      i = (i + 1) % roles.length;
      current.classList.remove('on');
      current.classList.add('off');
      roles[i].classList.remove('off');
      roles[i].classList.add('on');
      setTimeout(() => current.classList.remove('off'), 750);
    }, 2400);
  }

  // Counters
  const animateCount = (el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = Number(el.dataset.decimals || 0);
    const suffix = el.querySelector('small');
    const suffixHTML = suffix ? suffix.outerHTML : '';
    if (reduce || !target) return;
    const start = performance.now();
    const duration = 1400;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      el.innerHTML = (target * eased).toFixed(decimals) + suffixHTML;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  // Reveal on scroll
  const revealables = document.querySelectorAll('.reveal, .result');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        entry.target.querySelectorAll('[data-count]').forEach(animateCount);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealables.forEach((el) => io.observe(el));
  } else {
    revealables.forEach((el) => el.classList.add('in'));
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

  // Pause decorative autoplay video when reduced motion is requested
  if (reduce) document.querySelectorAll('video[autoplay]').forEach((v) => { v.removeAttribute('autoplay'); v.pause(); v.controls = true; });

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

  // Demo filters
  const filters = document.querySelector('.filters');
  const tiles = document.querySelectorAll('.demo-tile');
  const count = document.querySelector('#demo-count');
  if (filters) {
    filters.hidden = false;
    filters.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-filter]');
      if (!btn) return;
      filters.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      let n = 0;
      tiles.forEach((tile) => {
        const show = btn.dataset.filter === 'all' || tile.dataset.kind === btn.dataset.filter;
        tile.hidden = !show;
        if (show) n += 1;
      });
      if (count) count.textContent = n + (n === 1 ? ' item' : ' items');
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
          if (poster) asset.poster = poster.src;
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
