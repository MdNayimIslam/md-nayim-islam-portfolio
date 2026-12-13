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
      el.innerHTML = (target * eased).toLocaleString('en-GB', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffixHTML;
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
  // Open the demos page pre-filtered, e.g. demos.html#concept
  if (filters && location.hash) {
    const pre = filters.querySelector('button[data-filter="' + location.hash.slice(1).replace(/[^a-z]/g, '') + '"]');
    if (pre) pre.click();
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

// Results dashboard: real daily Google Ads data (Online Dermatologist, pulled via Supermetrics 12 Dec 2026)
(() => {
  const host = document.getElementById('daily-chart');
  if (!host) return;
  const raw = [
    ['2026-03-31', 153, 21, 29.56, 0], ['2026-04-01', 92, 8, 9.28, 0], ['2026-04-02', 0, 0, 0, 0],
    ['2026-04-03', 149, 18, 20.72, 0], ['2026-04-04', 208, 20, 20.64, 0], ['2026-04-05', 238, 26, 28.14, 0],
    ['2026-04-06', 172, 19, 19.46, 0], ['2026-04-07', 202, 20, 17.26, 1], ['2026-04-08', 296, 20, 17.35, 0],
    ['2026-04-09', 406, 27, 14.79, 0], ['2026-04-10', 668, 33, 12.92, 0], ['2026-04-11', 615, 24, 10.4, 0],
    ['2026-04-12', 168, 7, 3.19, 0], ['2026-04-13', 619, 33, 12.71, 0], ['2026-04-14', 1061, 62, 29.9, 0],
    ['2026-04-15', 944, 42, 19.56, 0], ['2026-04-16', 196, 0, 0, 0], ['2026-04-17', 1008, 18, 39.9, 2],
    ['2026-04-18', 202, 1, 0.18, 0], ['2026-04-19', 122, 3, 10.1, 0], ['2026-04-20', 520, 9, 41.7, 0],
    ['2026-04-21', 1132, 16, 34.45, 0], ['2026-04-22', 106, 1, 9.16, 0],
  ];
  const rows = raw.map(([d, impressions, clicks, cost, conv]) => ({ date: new Date(d + 'T12:00:00'), impressions, clicks, cost, conv, ctr: impressions ? clicks / impressions * 100 : 0, cpc: clicks ? cost / clicks : 0 }));
  const fmtDay = (d) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  const gbp = (v) => '£' + v.toFixed(2);
  const fmt = { clicks: (v) => v.toLocaleString('en-GB'), impressions: (v) => v.toLocaleString('en-GB'), cost: gbp, cpc: gbp, ctr: (v) => v.toFixed(2) + '%', conv: (v) => String(v) };
  const ctr = (r) => (r.impressions ? r.ctr.toFixed(2) + '%' : '–');
  const names = { clicks: 'Clicks', impressions: 'Impressions', ctr: 'CTR', cpc: 'Avg. CPC', cost: 'Cost', conv: 'Conversions' };
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}, parent) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); if (parent) parent.appendChild(n); return n; };
  const tip = document.createElement('div'); tip.className = 'tip'; tip.setAttribute('aria-hidden', 'true');
  let metric = 'clicks';

  const niceStep = (max) => { const raw = max / 5, p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; };

  function draw() {
    const W = host.clientWidth, H = host.clientHeight, m = { t: 10, r: 8, b: 26, l: 44 };
    const iw = W - m.l - m.r, ih = H - m.t - m.b;
    const vals = rows.map((r) => r[metric]);
    const peak = Math.max(...vals) * 1.05, stepV = niceStep(peak), ticks = Math.ceil(peak / stepV), top = stepV * ticks;
    const x = (i) => m.l + (i / (rows.length - 1)) * iw;
    const y = (v) => m.t + ih - (v / top) * ih;
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, 'aria-hidden': 'true' });
    const grid = el('g', { class: 'grid' }, svg), axis = el('g', { class: 'axis' }, svg);
    for (let i = 0; i <= ticks; i++) {
      const v = stepV * i, yy = y(v);
      el('line', { x1: m.l, x2: W - m.r, y1: yy, y2: yy }, grid);
      const t = el('text', { x: m.l - 8, y: yy + 4, 'text-anchor': 'end' }, axis);
      t.textContent = metric === 'cost' || metric === 'cpc' ? '£' + (v % 1 ? v.toFixed(2) : v) : metric === 'ctr' ? (v % 1 ? v.toFixed(1) : v) + '%' : v >= 1000 ? (v / 1000).toLocaleString('en-GB') + 'k' : (v % 1 ? v.toFixed(1) : v);
    }
    const step = W < 520 ? 7 : 4;
    rows.forEach((r, i) => { if (i % step === 0 || (i === rows.length - 1 && i % step >= step / 2)) { const t = el('text', { x: x(i), y: H - 6, 'text-anchor': i === 0 ? 'start' : i === rows.length - 1 ? 'end' : 'middle' }, axis); t.textContent = fmtDay(r.date); } });
    const pts = rows.map((r, i) => `${x(i).toFixed(1)},${y(r[metric]).toFixed(1)}`);
    el('path', { class: 'area', d: `M${x(0)},${y(0)}L${pts.join('L')}L${x(rows.length - 1)},${y(0)}Z` }, svg);
    el('path', { class: 'line', d: 'M' + pts.join('L') }, svg);
    rows.forEach((r, i) => { if (r.conv) el('circle', { class: 'conv', cx: x(i), cy: y(r[metric]), r: 5 }, svg); });
    const hair = el('line', { class: 'hair', y1: m.t, y2: m.t + ih, opacity: 0 }, svg);
    const dot = el('circle', { class: 'focus', r: 4.5, opacity: 0 }, svg);
    const hit = el('rect', { x: m.l - 10, y: 0, width: iw + 20, height: H, fill: 'transparent' }, svg);
    let cur = -1;
    const show = (i) => {
      cur = Math.max(0, Math.min(rows.length - 1, i));
      const r = rows[cur], xx = x(cur);
      hair.setAttribute('x1', xx); hair.setAttribute('x2', xx); hair.setAttribute('opacity', 1);
      dot.setAttribute('cx', xx); dot.setAttribute('cy', y(r[metric])); dot.setAttribute('opacity', 1);
      tip.replaceChildren();
      const h = document.createElement('strong'); h.textContent = r.date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }); tip.appendChild(h);
      [['Clicks', fmt.clicks(r.clicks)], ['Impressions', fmt.impressions(r.impressions)], ['CTR', ctr(r)], ['Avg. CPC', r.clicks ? gbp(r.cpc) : '–'], ['Cost', gbp(r.cost)], ['Conversions', String(r.conv)]].forEach(([k, v]) => {
        const line = document.createElement('div'); const b = document.createElement('b'); b.textContent = v; const s = document.createElement('span'); s.textContent = ' ' + k; line.append(b, s); tip.appendChild(line);
      });
      const right = xx < W / 2; tip.style.left = (right ? xx + 14 : xx - 14) + 'px'; tip.style.transform = right ? 'none' : 'translateX(-100%)'; tip.classList.add('on');
    };
    const hide = () => { hair.setAttribute('opacity', 0); dot.setAttribute('opacity', 0); tip.classList.remove('on'); };
    hit.addEventListener('pointermove', (e) => { const b = svg.getBoundingClientRect(); const px = (e.clientX - b.left) * (W / b.width); show(Math.round((px - m.l) / iw * (rows.length - 1))); });
    hit.addEventListener('pointerleave', hide);
    host.onfocus = () => show(cur < 0 ? rows.length - 1 : cur);
    host.onblur = hide;
    host.onkeydown = (e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); show(cur + (e.key === 'ArrowRight' ? 1 : -1)); } };
    host.replaceChildren(svg, tip);
  }

  const cards = document.querySelectorAll('#dashboard .gads-cards [data-metric]');
  cards.forEach((b) => b.addEventListener('click', () => {
    metric = b.dataset.metric;
    cards.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    document.getElementById('chart-title').textContent = names[metric];
    draw();
  }));
  const tbody = document.querySelector('#daily-table tbody');
  if (tbody) rows.forEach((r) => {
    const tr = document.createElement('tr');
    [r.date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }), fmt.impressions(r.impressions), fmt.clicks(r.clicks), ctr(r), gbp(r.cost), String(r.conv)].forEach((v) => { const td = document.createElement('td'); td.textContent = v; tr.appendChild(td); });
    tbody.appendChild(tr);
  });
  draw();
  let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(draw, 120); });
})();

// v3 interactions: progress bar, word reveals, scroll-linked statement, magnetic buttons, tilt, hero reel
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(pointer: fine)').matches;

  // scroll progress bar
  const bar = document.createElement('div');
  bar.className = 'progress'; bar.setAttribute('aria-hidden', 'true');
  document.body.prepend(bar);

  // split text nodes of an element into word spans, keeping inline elements (em, strong)
  const split = (el) => {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const parts = n.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          parts.forEach((p) => {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            const s = document.createElement('span'); s.className = 'sw'; s.style.setProperty('--i', i++); s.textContent = p; frag.appendChild(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.classList.contains('sw')) walk(n);
      });
    };
    walk(el);
    return el.querySelectorAll('.sw');
  };
  document.querySelectorAll('.section-head h2, .contact-card h2').forEach(split);

  // statement: words light up as it scrolls through the viewport
  const scrub = document.querySelector('.scrub');
  const words = scrub ? split(scrub) : [];
  let ticking = false;
  const update = () => {
    ticking = false;
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    bar.style.setProperty('--p', max > 0 ? (h.scrollTop / max).toFixed(4) : 0);
    if (scrub && !reduce) {
      const r = scrub.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const n = Math.round(p * words.length);
      words.forEach((w, k) => w.classList.toggle('lit', k < n));
    }
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', update);
  update();

  if (!reduce && fine) {
    // magnetic buttons
    document.querySelectorAll('.magnetic, .contact-card .btn.primary').forEach((b) => {
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
    // tilt
    document.querySelectorAll('.tilt').forEach((el) => {
      const host = el.parentElement;
      host.addEventListener('pointermove', (e) => {
        const r = host.getBoundingClientRect();
        el.style.setProperty('--ry', (((e.clientX - r.left) / r.width) - 0.5) * 10 + 'deg');
        el.style.setProperty('--rx', (0.5 - ((e.clientY - r.top) / r.height)) * 8 + 'deg');
      });
      host.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
    });
  }

  // hero reel: start the silent loop after the page has loaded, only while visible
  const vid = document.querySelector('.reel-card video');
  if (vid && !reduce) {
    const start = () => {
      vid.preload = 'auto';
      if ('IntersectionObserver' in window) {
        new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) vid.play().catch(() => {}); else vid.pause(); }), { threshold: 0.25 }).observe(vid);
      } else vid.play().catch(() => {});
    };
    if (document.readyState === 'complete') setTimeout(start, 600); else window.addEventListener('load', () => setTimeout(start, 600));
  }
})();
