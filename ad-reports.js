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

  /* ---------- chart helpers ---------- */
  const W = 1200, H = 180;
  const pathFor = (values, max) => values.map((v, i) => {
    const x = values.length > 1 ? (i / (values.length - 1)) * W : W / 2;
    const y = H - 8 - (max ? (num(v) / max) * (H - 24) : 0);
    return (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
  }).join(' ');
  const niceMax = v => {
    if (v <= 0) return 1;
    const p = Math.pow(10, Math.floor(Math.log10(v)));
    for (const s of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (s * p >= v) return s * p;
    return 10 * p;
  };
  const grid = `<g class="ga-grid">${[0, 1, 2, 3].map(i => `<line x1="0" x2="${W}" y1="${8 + i * (H - 24) / 3}" y2="${8 + i * (H - 24) / 3}"/>`).join('')}</g>`;
  const ticks = months => `<div class="ga-ticks">${months.map((m, i) => ((i % 2 === 0 && i !== months.length - 2) || i === months.length - 1)
    ? `<span${i % 4 === 0 || i === months.length - 1 ? ' class="k"' : ''} style="left:${months.length > 1 ? (i / (months.length - 1)) * 100 : 50}%">${esc(monthName(m.month).replace(' 20', " '"))}</span>` : '').join('')}</div>`;
  const axis = (max, fmt, side) => `<div class="ga-axis ga-axis-${side}">${[max, max * 2 / 3, max / 3, 0].map(v => `<span>${esc(fmt(v))}</span>`).join('')}</div>`;

  /* ---------- Google Ads ---------- */
  const google = (brand, r, months, t) => {
    const conv = months.map(m => m.conversions), cpa = months.map(m => derive(m).cpa);
    const cMax = niceMax(Math.max(...conv)), aMax = niceMax(Math.max(...cpa));
    const rows = months.map(m => { const d = derive(m); return `<tr><th scope="row">${esc(monthName(m.month, true))}</th><td>${nf0.format(m.impressions)}</td><td>${nf0.format(m.clicks)}</td><td>${pct(d.ctr)}</td><td>${gbp(d.cpc)}</td><td>${gbp(m.spend)}</td><td>${nf0.format(m.conversions)}</td><td>${gbp(d.cpa)}</td><td>${gbp(m.revenue)}</td></tr>`; }).join('');
    return `
    <section class="ads-window gads rp-window" aria-label="${esc(brand.name)} Google Ads report">
      <div class="ga-top">
        <span class="ga-burger" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="ga-product">Google Ads</span>
        <span class="ga-acct"><b>${esc(r.account || brand.name)}</b><small>${esc(r.objective || 'Search')} campaigns · GBP</small></span>
        <span class="ga-date">${esc(rangeLabel(months))}</span>
      </div>
      <div class="ga-body">
        <div class="ga-rail" aria-hidden="true"><span>Create</span><span class="on">Campaigns</span><span>Goals</span><span>Tools</span><span>Billing</span></div>
        <div class="ga-main">
          <p class="ga-crumb">All campaigns › <b>Overview</b></p>
          <dl class="ga-scorecards">
            <div class="sc-blue"><dt>Conversions</dt><dd>${nf0.format(t.conversions)}</dd></div>
            <div class="sc-red"><dt>Cost / conv.</dt><dd>${gbp(t.cpa)}</dd></div>
            <div class="sc-yellow"><dt>Clicks</dt><dd>${compact(t.clicks)}</dd></div>
            <div class="sc-green"><dt>Cost</dt><dd>£${compact(t.spend)}</dd></div>
            <div><dt>Conv. value</dt><dd>£${compact(t.revenue)}</dd></div>
            <div><dt>Conv. value / cost</dt><dd>${t.roas.toFixed(2)}</dd></div>
          </dl>
          <div class="ga-chart" aria-hidden="true">
            ${axis(cMax, v => nf0.format(v), 'l')}
            <div class="ga-plot"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${grid}
              <path class="ga-line ga-imp" d="${pathFor(cpa, aMax)}"/><path class="ga-line ga-clk" d="${pathFor(conv, cMax)}"/></svg></div>
            ${axis(aMax, v => '£' + nf0.format(v), 'r')}
            ${ticks(months)}
          </div>
          <p class="rp-legend" aria-hidden="true"><span class="k-blue">Conversions</span><span class="k-red">Cost / conv.</span></p>
          <section class="ga-table-wrap" tabindex="0" aria-label="${esc(brand.name)} Google Ads results by month">
            <table class="ga-table rp-months">
              <caption class="visually-hidden">${esc(r.campaign)}, segmented by month</caption>
              <thead><tr><th scope="col">Month</th><th scope="col">Impr.</th><th scope="col">Clicks</th><th scope="col">CTR</th><th scope="col">Avg. CPC</th><th scope="col">Cost</th><th scope="col">Conversions</th><th scope="col">Cost / conv.</th><th scope="col">Conv. value</th></tr></thead>
              <tbody>${rows}</tbody>
              <tfoot><tr><th scope="row">Total: ${esc(r.campaign)}</th><td>${nf0.format(t.impressions)}</td><td>${nf0.format(t.clicks)}</td><td>${pct(t.ctr)}</td><td>${gbp(t.cpc)}</td><td>${gbp(t.spend)}</td><td>${nf0.format(t.conversions)}</td><td>${gbp(t.cpa)}</td><td>${gbp(t.revenue)}</td></tr></tfoot>
            </table>
          </section>
        </div>
      </div>
    </section>`;
  };

  /* ---------- Meta Ads Manager ---------- */
  const meta = (brand, r, months, t) => {
    const max = Math.max(...months.map(m => num(m.conversions))) || 1;
    const sub = months.map(m => { const d = derive(m); return `<tr class="am-sub"><th scope="row">${esc(monthName(m.month))}</th><td>${nf0.format(m.conversions)}<small>${esc(brand.result)}</small></td><td>${gbp(d.cpa)}</td><td>${gbp(m.spend)}</td><td>${nf0.format(m.impressions)}</td><td>${nf0.format(m.clicks)}</td><td>${pct(d.ctr)}</td><td>${d.roas.toFixed(2)}</td></tr>`; }).join('');
    return `
    <section class="ads-window meta-am rp-window" aria-label="${esc(brand.name)} Meta Ads Manager report">
      <div class="am-top">
        <span class="am-product">Ads Manager</span>
        <span class="am-acct"><b>${esc(r.account || brand.name)}</b><small>Facebook &amp; Instagram · GBP</small></span>
        <span class="am-date">${esc(rangeLabel(months))}</span>
      </div>
      <div class="am-tabs" aria-hidden="true"><span class="on">Campaigns</span><span>Ad sets</span><span>Ads</span></div>
      <div class="am-tools" aria-hidden="true"><span class="am-create">+ Create</span><span class="am-chip">Breakdown: Time › Month</span><span class="am-chip">Columns: Performance</span></div>
      <dl class="am-kpis">
        <div><dt>Results</dt><dd>${nf0.format(t.conversions)}<small>${esc(brand.result)}</small></dd></div>
        <div><dt>Cost per result</dt><dd>${gbp(t.cpa)}</dd></div>
        <div><dt>Amount spent</dt><dd>${gbp(t.spend, 0)}</dd></div>
        <div><dt>Purchase ROAS</dt><dd>${t.roas.toFixed(2)}</dd></div>
      </dl>
      <div class="am-split">
        <section class="am-table-wrap" tabindex="0" aria-label="${esc(brand.name)} Meta results by month">
          <table class="am-table">
            <caption class="visually-hidden">${esc(r.campaign)}, broken down by month</caption>
            <thead><tr><th scope="col">Campaign</th><th scope="col">Results</th><th scope="col">Cost per result</th><th scope="col">Amount spent</th><th scope="col">Impressions</th><th scope="col">Link clicks</th><th scope="col">CTR (link)</th><th scope="col">ROAS</th></tr></thead>
            <tbody>
              <tr class="am-camp"><th scope="row"><span class="am-toggle" aria-hidden="true"></span>${esc(r.campaign)}<small>${esc(r.objective || 'Sales')} · Active</small></th><td>${nf0.format(t.conversions)}<small>${esc(brand.result)}</small></td><td>${gbp(t.cpa)}</td><td>${gbp(t.spend)}</td><td>${nf0.format(t.impressions)}</td><td>${nf0.format(t.clicks)}</td><td>${pct(t.ctr)}</td><td>${t.roas.toFixed(2)}</td></tr>
              ${sub}
            </tbody>
            <tfoot><tr><th scope="row">Results from 1 campaign</th><td>${nf0.format(t.conversions)}</td><td>${gbp(t.cpa)}</td><td>${gbp(t.spend)}</td><td>${nf0.format(t.impressions)}</td><td>${nf0.format(t.clicks)}</td><td>${pct(t.ctr)}</td><td>${t.roas.toFixed(2)}</td></tr></tfoot>
          </table>
        </section>
        <figure class="am-chart">
          <figcaption>Results by month</figcaption>
          <div class="am-bars rp-bars" aria-hidden="true">${months.map((m, i) => `<span style="--h:${Math.max(6, num(m.conversions) / max * 100)}%"${i < 3 ? ' class="early"' : ''}><b>${nf0.format(m.conversions)}</b><i>${esc(monthName(m.month).slice(0, 1))}</i></span>`).join('')}</div>
          <p>Cost per result <b>${gbp(derive(months[0]).cpa)}</b> in ${esc(monthName(months[0].month))}, <b>${gbp(derive(months[months.length - 1]).cpa)}</b> in ${esc(monthName(months[months.length - 1].month))}.</p>
        </figure>
      </div>
    </section>`;
  };

  /* ---------- TikTok Ads Manager ---------- */
  const tiktok = (brand, r, months, t) => {
    const conv = months.map(m => m.conversions), cost = months.map(m => m.spend);
    const cMax = niceMax(Math.max(...conv)), sMax = niceMax(Math.max(...cost));
    const area = pathFor(conv, cMax);
    const rows = months.map(m => { const d = derive(m); return `<tr><th scope="row">${esc(monthName(m.month))}</th><td>${gbp(m.spend)}</td><td>${nf0.format(m.impressions)}</td><td>${nf0.format(m.clicks)}</td><td>${pct(d.ctr)}</td><td>${gbp(d.cpc)}</td><td>${nf0.format(m.conversions)}</td><td>${gbp(d.cpa)}</td><td>${d.roas.toFixed(2)}</td></tr>`; }).join('');
    return `
    <section class="ads-window tt rp-window" aria-label="${esc(brand.name)} TikTok Ads Manager report">
      <div class="tt-top">
        <span class="tt-product">TikTok Ads Manager</span>
        <span class="tt-nav" aria-hidden="true"><span>Dashboard</span><span class="on">Campaign</span><span>Tools</span><span>Analytics</span></span>
        <span class="tt-acct"><b>${esc(r.account || brand.name)}</b><small>GBP · Europe/London</small></span>
      </div>
      <div class="tt-bar">
        <span class="tt-tabs" aria-hidden="true"><span class="on">Campaign</span><span>Ad group</span><span>Ad</span></span>
        <span class="tt-date">${esc(rangeLabel(months))}</span>
      </div>
      <div class="tt-main">
        <p class="tt-h">Data overview</p>
        <dl class="tt-cards">
          <div class="on-a"><dt>Conversions</dt><dd>${nf0.format(t.conversions)}</dd></div>
          <div class="on-b"><dt>Cost</dt><dd>${gbp(t.spend, 0)}</dd></div>
          <div><dt>CPA</dt><dd>${gbp(t.cpa)}</dd></div>
          <div><dt>Clicks</dt><dd>${compact(t.clicks)}</dd></div>
          <div><dt>CTR</dt><dd>${pct(t.ctr)}</dd></div>
          <div><dt>ROAS</dt><dd>${t.roas.toFixed(2)}</dd></div>
        </dl>
        <div class="ga-chart tt-chart" aria-hidden="true">
          ${axis(cMax, v => nf0.format(v), 'l')}
          <div class="ga-plot"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${grid}
            <path class="tt-area" d="${area} L${W} ${H - 8} L0 ${H - 8} Z"/>
            <path class="ga-line tt-b" d="${pathFor(cost, sMax)}"/><path class="ga-line tt-a" d="${area}"/></svg></div>
          ${axis(sMax, v => '£' + compact(v), 'r')}
          ${ticks(months)}
        </div>
        <p class="rp-legend" aria-hidden="true"><span class="k-tta">Conversions</span><span class="k-ttb">Cost</span></p>
        <section class="tt-table-wrap" tabindex="0" aria-label="${esc(brand.name)} TikTok results by month">
          <table class="tt-table">
            <caption class="visually-hidden">${esc(r.campaign)}, by month</caption>
            <thead><tr><th scope="col">Month</th><th scope="col">Cost</th><th scope="col">Impressions</th><th scope="col">Clicks</th><th scope="col">CTR</th><th scope="col">CPC</th><th scope="col">Conversions</th><th scope="col">CPA</th><th scope="col">ROAS</th></tr></thead>
            <tbody>${rows}</tbody>
            <tfoot><tr><th scope="row">Total · ${esc(r.campaign)}</th><td>${gbp(t.spend)}</td><td>${nf0.format(t.impressions)}</td><td>${nf0.format(t.clicks)}</td><td>${pct(t.ctr)}</td><td>${gbp(t.cpc)}</td><td>${nf0.format(t.conversions)}</td><td>${gbp(t.cpa)}</td><td>${t.roas.toFixed(2)}</td></tr></tfoot>
          </table>
        </section>
      </div>
    </section>`;
  };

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
