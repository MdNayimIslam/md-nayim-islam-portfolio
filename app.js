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
    menu.addEventListener('click', e => {
      const open = menu.getAttribute('aria-expanded') !== 'true';
      setOpen(open);
      if (open && e.detail === 0) nav.querySelector('a')?.focus();
    });
    document.addEventListener('click', e => {
      if (menu.getAttribute('aria-expanded') === 'true' && !header.contains(e.target)) setOpen(false);
    });
    header.addEventListener('focusout', e => {
      if (e.relatedTarget && !header.contains(e.relatedTarget)) setOpen(false);
    });
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { setOpen(false); menu.focus(); }
    });
  }

  // Keep direct links into expandable case studies and the campaign plan usable.
  function openLinkedSection() {
    const target = document.getElementById(location.hash.slice(1));
    const panel = target?.closest('details:not([open])');
    if (!panel) return;
    panel.open = true;
    target.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  openLinkedSection();
  window.addEventListener('hashchange', openLinkedSection);
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link && link.hash === location.hash) openLinkedSection();
  });

  // Narrow report panels show one pair of metrics at a time. The full table
  // stays intact for wide screens, printing and the "All columns" option.
  function addColumnPickers(root) {
    root.querySelectorAll('.px-tw > table.px-t').forEach(table => {
      const wrap = table.parentElement;
      const headings = Array.from(table.tHead.rows[0].cells, cell => cell.textContent.trim());
      if (headings.length <= 3 || wrap.classList.contains('metrics-ready')) return;
      const remaining = headings.map((_, i) => i).slice(1);
      const groups = [];
      const defaults = [
        ['Conversions', 'Cost / conv.'], ['Results', 'Cost per result'],
        ['Conversions', 'CPA'], ['Status', 'Total events'], ['Count', 'All conv.']
      ];
      for (const pair of defaults) {
        if (!pair.every(label => headings.includes(label))) continue;
        groups.push(pair.map(label => headings.indexOf(label)));
        for (const col of groups[0]) remaining.splice(remaining.indexOf(col), 1);
        break;
      }
      while (remaining.length) groups.push(remaining.splice(0, 2));
      const label = document.createElement('label');
      label.className = 'metric-choice';
      label.append('Columns');
      const select = document.createElement('select');
      groups.forEach((group, i) => select.add(new Option(group.map(col => headings[col]).join(' + '), String(i))));
      select.add(new Option('All columns · scroll across', 'all'));
      const change = () => {
        const group = groups[select.value];
        table.classList.toggle('compact-columns', Boolean(group));
        for (const row of table.rows) {
          for (const cell of row.cells) {
            cell.classList.toggle('extra-column', Boolean(group && cell.cellIndex && !group.includes(cell.cellIndex)));
          }
        }
        wrap.scrollLeft = 0;
      };
      select.addEventListener('change', change);
      label.append(select);
      wrap.prepend(label);
      wrap.classList.add('metrics-ready');
      change();
    });
  }
  addColumnPickers(document);
  document.querySelectorAll('#rp-report, #tk-capi, #tk-gconv, #tk-web-report').forEach(root => {
    new MutationObserver(() => addColumnPickers(root)).observe(root, { childList: true });
  });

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
  let hideToast;
  const toast = document.querySelector('.toast');
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      let message = 'Email copied';
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
      } catch {
        const address = document.querySelector('.contact-item[href^="mailto:"] strong');
        if (!address) return;
        const range = document.createRange();
        range.selectNodeContents(address);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        message = 'Address selected. Use Copy to save it.';
      }
      if (toast) {
        clearTimeout(hideToast);
        toast.textContent = message;
        toast.classList.add('show');
        hideToast = setTimeout(() => toast.classList.remove('show'), 3500);
      }
    });
  });

  // Year
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  // Each library is fully visible until its filters are ready.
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
