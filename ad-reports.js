/* 12-month ad reports: Google Ads, Meta Ads Manager and TikTok Ads Manager styled views.
   All figures come from assets/data/ad-reports.json. A report only shows publicly once its
   "verified" flag is true; add ?preview to the address to see every report with a Sample data label. */
(() => {
  const root = document.getElementById('rp-app');
  if (!root) return;
  const params = new URLSearchParams(location.search);
  const preview = params.has('preview');
  const PLATFORMS = [
    { id: 'google', name: 'Google Ads' },
    { id: 'meta', name: 'Meta Ads' },
    { id: 'tiktok', name: 'TikTok Ads' }
  ];

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = v => Number(v) || 0;
  const nf0 = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 0 });
  const gbp = (v, d = 2) => '£' + num(v).toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d });
  const compact = v => {
    v = num(v);
    if (v >= 1e6) return (v / 1e6).toFixed(2).replace(/\.?0+$/, '') + 'M';
    if (v >= 1e4) return (v / 1e3).toFixed(1).replace(/\.0$/, '') + 'K';
    return nf0.format(v);
  };
  const pct = v => (num(v) * 100).toFixed(2) + '%';
  const monthName = (m, long) => {
    const [y, mo] = String(m).split('-').map(Number);
    return new Date(Date.UTC(y, (mo || 1) - 1, 1)).toLocaleDateString('en-GB', { month: long ? 'long' : 'short', year: 'numeric', timeZone: 'UTC' }).replace(/\bSept\b/, 'Sep');
  };
  const lastDay = m => { const [y, mo] = String(m).split('-').map(Number); return new Date(Date.UTC(y, mo, 0)).getUTCDate(); };
  const rangeLabel = months => months.length
    ? `1 ${monthName(months[0].month)} – ${lastDay(months[months.length - 1].month)} ${monthName(months[months.length - 1].month)}`
    : '';

  const totals = months => {
    const t = months.reduce((a, m) => {
      a.spend += num(m.spend); a.impressions += num(m.impressions); a.clicks += num(m.clicks);
      a.conversions += num(m.conversions); a.revenue += num(m.revenue); return a;
    }, { spend: 0, impressions: 0, clicks: 0, conversions: 0, revenue: 0 });
    return derive(t);
  };
  const derive = m => ({
    ...m,
    ctr: num(m.impressions) ? num(m.clicks) / num(m.impressions) : 0,
    cpc: num(m.clicks) ? num(m.spend) / num(m.clicks) : 0,
    cpm: num(m.impressions) ? num(m.spend) / num(m.impressions) * 1000 : 0,
    cpa: num(m.conversions) ? num(m.spend) / num(m.conversions) : 0,
    roas: num(m.spend) ? num(m.revenue) / num(m.spend) : 0
  });

  /* ---------- platform screens (drawn by platform-ui.js) ---------- */
  const P = window.PlatformUI;
  const short = m => monthName(m).replace(' 20', " '");

  const google = (brand, r, months, t) => P.googleAds({
    aria: `${brand.name} Google Ads report`,  cls: 'rp-window',
    account: r.account || brand.name, accountSub: 'Customer ID •••-•••-••••', avatar: 'N',
    section: 'campaigns', subActive: 'Overview', title: 'Overview',
    dateKind: 'Custom', dateLabel: rangeLabel(months),
    filters: ['Campaign status: All enabled', 'Segment: Month'],
    metrics: [
      { label: 'Conversions', value: nf0.format(t.conversions), color: 'blue' },
      { label: 'Cost / conv.', value: gbp(t.cpa), color: 'red' },
      { label: 'Clicks', value: compact(t.clicks), color: 'yellow' },
      { label: 'Cost', value: '£' + compact(t.spend), color: 'green' },
      { label: 'Conv. value', value: '£' + compact(t.revenue) },
      { label: 'Conv. value / cost', value: t.roas.toFixed(2) }
    ],
    chart: { labels: months.map(m => short(m.month)), fmtL: v => nf0.format(v), fmtR: v => '£' + nf0.format(v),
      series: [{ name: 'Conversions', values: months.map(m => m.conversions), color: '#1a73e8' }, { name: 'Cost / conv.', values: months.map(m => derive(m).cpa), color: '#d93025', axis: 'r' }] },
    table: {
      title: 'Campaigns', caption: `${r.campaign}, segmented by month`, aria: `${brand.name} Google Ads results by month`,
      columns: [{ label: 'Campaign', align: 'l' }, { label: 'Status', align: 'l' }, { label: 'Impr.' }, { label: 'Clicks' }, { label: 'CTR' }, { label: 'Avg. CPC' }, { label: 'Cost' }, { label: 'Conversions' }, { label: 'Cost / conv.' }, { label: 'Conv. value' }],
      rows: [{ cls: 'camp', cells: [esc(r.campaign), P.dot('#1e8e3e', 'Eligible'), nf0.format(t.impressions), nf0.format(t.clicks), pct(t.ctr), gbp(t.cpc), gbp(t.spend), nf0.format(t.conversions), gbp(t.cpa), gbp(t.revenue)] }]
        .concat(months.map(m => { const d = derive(m); return { cls: 'sub', cells: [esc(monthName(m.month, true)), '', nf0.format(m.impressions), nf0.format(m.clicks), pct(d.ctr), gbp(d.cpc), gbp(m.spend), nf0.format(m.conversions), gbp(d.cpa), gbp(m.revenue)] }; })),
      foot: ['Total: Account', '', nf0.format(t.impressions), nf0.format(t.clicks), pct(t.ctr), gbp(t.cpc), gbp(t.spend), nf0.format(t.conversions), gbp(t.cpa), gbp(t.revenue)]
    }
  });

  const meta = (brand, r, months, t) => P.meta({
    aria: `${brand.name} Meta Ads Manager report`,  cls: 'rp-window',
    account: r.account || brand.name, accountSub: 'Ad account · GBP', dateLabel: rangeLabel(months), breakdown: 'Month',
    table: {
      caption: `${r.campaign}, broken down by month`, aria: `${brand.name} Meta results by month`,
      columns: [{ label: 'Campaign', align: 'l' }, { label: 'Delivery', align: 'l' }, { label: 'Results' }, { label: 'Cost per result' }, { label: 'Amount spent' }, { label: 'Impressions' }, { label: 'Link clicks' }, { label: 'CTR (link)' }, { label: 'ROAS' }, { label: 'Attribution setting', align: 'l' }],
      rows: [{ cls: 'camp', cells: [P.toggle(true) + esc(r.campaign), P.dot('#31a24c', 'Active'), nf0.format(t.conversions) + `<small>${esc(brand.result)}</small>`, gbp(t.cpa) + `<small>Per result</small>`, gbp(t.spend), nf0.format(t.impressions), nf0.format(t.clicks), pct(t.ctr), t.roas.toFixed(2), '7-day click or 1-day view'] }]
        .concat(months.map(m => { const d = derive(m); return { cls: 'sub', cells: [esc(monthName(m.month)), '', nf0.format(m.conversions), gbp(d.cpa), gbp(m.spend), nf0.format(m.impressions), nf0.format(m.clicks), pct(d.ctr), d.roas.toFixed(2), ''] }; })),
      foot: ['Results from 1 campaign<small>Excludes deleted items</small>', '', nf0.format(t.conversions) + `<small>${esc(brand.result)}</small>`, gbp(t.cpa) + '<small>Per result</small>', gbp(t.spend) + '<small>Total spent</small>', nf0.format(t.impressions), nf0.format(t.clicks), pct(t.ctr), t.roas.toFixed(2), '']
    },
    side: { title: 'Performance', sub: `Results · ${esc(brand.result)}`,
      chart: { kind: 'bar', labels: months.map(m => monthName(m.month).slice(0, 1)), fmtL: v => nf0.format(v), series: [{ values: months.map(m => m.conversions), color: '#0866ff' }] },
      note: `Cost per result <b>${gbp(derive(months[0]).cpa)}</b> in ${esc(monthName(months[0].month))}, <b>${gbp(derive(months[months.length - 1]).cpa)}</b> in ${esc(monthName(months[months.length - 1].month))}.` }
  });

  const tiktok = (brand, r, months, t) => P.tiktok({
    aria: `${brand.name} TikTok Ads Manager report`,  cls: 'rp-window',
    account: r.account || brand.name, accountSub: 'GBP · Europe/London', avatar: 'N', dateLabel: rangeLabel(months),
    metrics: [{ label: 'Conversions', value: nf0.format(t.conversions) }, { label: 'Cost', value: gbp(t.spend, 0) }, { label: 'CPA', value: gbp(t.cpa) }, { label: 'Clicks (destination)', value: compact(t.clicks) }, { label: 'CTR (destination)', value: pct(t.ctr) }, { label: 'ROAS (website)', value: t.roas.toFixed(2) }],
    chart: { labels: months.map(m => short(m.month)), fmtL: v => nf0.format(v), fmtR: v => '£' + compact(v),
      series: [{ name: 'Conversions', values: months.map(m => m.conversions), color: '#00a3b4', area: true }, { name: 'Cost', values: months.map(m => m.spend), color: '#fe2c55', axis: 'r' }] },
    table: {
      caption: `${r.campaign}, by month`, aria: `${brand.name} TikTok results by month`,
      columns: [{ label: 'Campaign name', align: 'l' }, { label: 'Status', align: 'l' }, { label: 'Cost' }, { label: 'Impressions' }, { label: 'Clicks (destination)' }, { label: 'CTR (destination)' }, { label: 'CPC (destination)' }, { label: 'Conversions' }, { label: 'CPA' }, { label: 'ROAS' }],
      rows: [{ cls: 'camp', cells: [P.toggle(true) + esc(r.campaign) + `<small>${esc(r.objective || 'Website conversions')}</small>`, P.dot('#25b864', 'Delivering'), gbp(t.spend), nf0.format(t.impressions), nf0.format(t.clicks), pct(t.ctr), gbp(t.cpc), nf0.format(t.conversions), gbp(t.cpa), t.roas.toFixed(2)] }]
        .concat(months.map(m => { const d = derive(m); return { cls: 'sub', cells: [esc(monthName(m.month)), '', gbp(m.spend), nf0.format(m.impressions), nf0.format(m.clicks), pct(d.ctr), gbp(d.cpc), nf0.format(m.conversions), gbp(d.cpa), d.roas.toFixed(2)] }; })),
      foot: ['Total of 1 campaign', '', gbp(t.spend), nf0.format(t.impressions), nf0.format(t.clicks), pct(t.ctr), gbp(t.cpc), nf0.format(t.conversions), gbp(t.cpa), t.roas.toFixed(2)]
    }
  });

  const RENDER = { google, meta, tiktok };

  /* ---------- page ---------- */
  const brandBox = document.getElementById('rp-brands');
  const platBox = document.getElementById('rp-platforms');
  const summary = document.getElementById('rp-summary');
  const report = document.getElementById('rp-report');
  const src = document.getElementById('rp-src');
  const note = document.getElementById('rp-preview-note');

  fetch('./assets/data/ad-reports.json', { cache: 'no-cache' })
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(data => {
      const visible = rep => rep && Array.isArray(rep.months) && rep.months.length && (preview || rep.verified === true);
      const brands = (data.brands || []).filter(b => PLATFORMS.some(p => visible(b.reports?.[p.id])));
      if (preview) note.hidden = false;
      if (!brands.length) {
        root.innerHTML = '<p class="rp-empty">These reports are being finalised. <a class="link internal" href="./index.html#results">See verified campaign results</a></p>';
        return;
      }
      let brand = brands.find(b => b.id === params.get('brand')) || brands[0];
      let platform = params.get('platform');

      const pill = (id, label, on, kind) => `<button type="button" data-${kind}="${esc(id)}" aria-pressed="${on}">${esc(label)}</button>`;
      const draw = (push) => {
        const plats = PLATFORMS.filter(p => visible(brand.reports?.[p.id]));
        if (!plats.some(p => p.id === platform)) platform = plats[0].id;
        brandBox.innerHTML = brands.map(b => pill(b.id, b.name, b === brand, 'brand')).join('');
        platBox.innerHTML = plats.map(p => pill(p.id, p.name, p.id === platform, 'platform')).join('');

        const rep = brand.reports[platform];
        const months = rep.months.map(m => ({ ...m }));
        const t = totals(months);
        const first = derive(months[0]);
        const rest = months.slice(3);
        const steady = rest.length ? totals(rest) : t;
        const drop = first.cpa ? Math.round((1 - steady.cpa / first.cpa) * 100) : 0;
        const avgSteady = rest.length ? Math.round(steady.conversions / rest.length) : Math.round(t.conversions / months.length);
        const sample = !rep.verified;

        summary.innerHTML = `
          <div><b>${nf0.format(t.conversions)}</b><span>${esc(brand.result)} in 12 months</span></div>
          <div><b>${nf0.format(first.conversions)} → ${nf0.format(avgSteady)}</b><span>Monthly ${esc(brand.result.toLowerCase())}: month 1 vs months 4–12 average</span></div>
          <div><b>${drop > 0 ? '−' + drop + '%' : gbp(steady.cpa)}</b><span>${drop > 0 ? `Cost per result, ${gbp(first.cpa)} in month 1 to ${gbp(steady.cpa)} from month 4` : 'Average cost per result from month 4'}</span></div>
          <div><b>${t.roas.toFixed(2)}×</b><span>Return on ad spend (${gbp(t.revenue, 0)} from ${gbp(t.spend, 0)})</span></div>`;
        report.classList.toggle('rp-sample', sample);
        report.innerHTML = (sample ? '<p class="rp-flag"><b>Sample data</b> Replace these figures with the real monthly report, then set "verified": true.</p>' : '')
          + RENDER[platform](brand, rep, months, t);
        const pname = PLATFORMS.find(p => p.id === platform).name;
        src.innerHTML = sample
          ? 'Sample figures for layout only. Not real campaign results.'
          : `Styled after ${platform === 'meta' ? 'Meta Ads Manager' : platform === 'tiktok' ? 'TikTok Ads Manager' : 'the Google Ads interface'}. Monthly figures from the ${esc(brand.name)} ${esc(pname)} account, ${esc(rangeLabel(months))}. Not affiliated with or endorsed by ${platform === 'meta' ? 'Meta' : platform === 'tiktok' ? 'TikTok' : 'Google'}.`;

        if (push) {
          const url = new URL(location.href);
          url.searchParams.set('brand', brand.id); url.searchParams.set('platform', platform);
          history.replaceState(null, '', url);
        }
      };
      brandBox.addEventListener('click', e => {
        const b = e.target.closest('button[data-brand]'); if (!b) return;
        brand = brands.find(x => x.id === b.dataset.brand) || brand; draw(true);
        brandBox.querySelector(`[data-brand="${CSS.escape(brand.id)}"]`)?.focus();
      });
      platBox.addEventListener('click', e => {
        const b = e.target.closest('button[data-platform]'); if (!b) return;
        platform = b.dataset.platform; draw(true);
        platBox.querySelector(`[data-platform="${CSS.escape(platform)}"]`)?.focus();
      });
      draw(false);
    })
    .catch(() => { root.innerHTML = '<p class="rp-empty">The reports could not be loaded. Please refresh the page.</p>'; });
})();
