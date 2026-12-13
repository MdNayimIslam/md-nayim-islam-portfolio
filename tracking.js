/* Measurement & tracking page.
   Lead records, Meta Conversions API sync and Google Ads conversion actions come from
   assets/data/tracking.json (real, anonymised counts). Website analytics (GA4 and Clarity)
   come from assets/data/analytics.json and show publicly only once marked "verified". */
(() => {
  const params = new URLSearchParams(location.search);
  const preview = params.has('preview');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = v => Number(v) || 0;
  const nf = v => num(v).toLocaleString('en-GB', { maximumFractionDigits: 0 });
  const nf1 = v => num(v).toLocaleString('en-GB', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const pct = (v, d = 1) => (num(v) * 100).toFixed(d) + '%';
  const compact = v => { v = num(v); return v >= 1e4 ? (v / 1e3).toFixed(1).replace(/\.0$/, '') + 'K' : nf(v); };
  const mon = (m, long) => { const [y, mo] = String(m).split('-').map(Number); return new Date(Date.UTC(y, mo - 1, 1)).toLocaleDateString('en-GB', { month: long ? 'long' : 'short', year: 'numeric', timeZone: 'UTC' }).replace(/\bSept\b/, 'Sep'); };
  const day = d => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  const secs = s => { s = Math.round(num(s)); return Math.floor(s / 60) + 'm ' + String(s % 60).padStart(2, '0') + 's'; };
  const lastDay = m => { const [y, mo] = String(m).split('-').map(Number); return new Date(Date.UTC(y, mo, 0)).getUTCDate(); };
  const range = ms => ms.length ? `1 ${mon(ms[0].month)} – ${lastDay(ms[ms.length - 1].month)} ${mon(ms[ms.length - 1].month)}` : '';
  const load = f => fetch(f, { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });

  /* chart helpers (same drawing style as the ad reports) */
  const W = 1200, H = 180;
  const niceMax = v => { if (v <= 0) return 1; const p = Math.pow(10, Math.floor(Math.log10(v))); for (const s of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (s * p >= v) return s * p; return 10 * p; };
  const path = (vals, max) => vals.map((v, i) => (i ? 'L' : 'M') + (vals.length > 1 ? i / (vals.length - 1) * W : W / 2).toFixed(1) + ' ' + (H - 8 - (max ? num(v) / max * (H - 24) : 0)).toFixed(1)).join(' ');
  const grid = `<g class="ga-grid">${[0, 1, 2, 3].map(i => `<line x1="0" x2="${W}" y1="${8 + i * (H - 24) / 3}" y2="${8 + i * (H - 24) / 3}"/>`).join('')}</g>`;
  const ticks = ms => `<div class="ga-ticks">${ms.map((m, i) => ((i % 2 === 0 && i !== ms.length - 2) || i === ms.length - 1) ? `<span${i % 4 === 0 || i === ms.length - 1 ? ' class="k"' : ''} style="left:${ms.length > 1 ? i / (ms.length - 1) * 100 : 50}%">${esc(mon(m.month).replace(' 20', " '"))}</span>` : '').join('')}</div>`;
  const axis = (max, fmt, side) => `<div class="ga-axis ga-axis-${side}">${[max, max * 2 / 3, max / 3, 0].map(v => `<span>${esc(fmt(v))}</span>`).join('')}</div>`;
  const bars = (items, cls = '') => `<div class="tk-bars ${cls}" aria-hidden="true">${items.map(([label, v, max]) => `<span style="--h:${Math.max(4, v / max * 100)}%"><b>${nf(v)}</b><i>${esc(label)}</i></span>`).join('')}</div>`;
  const hbars = (rows, color) => { const max = Math.max(...rows.map(r => num(r[1]))) || 1; return `<ul class="tk-hbars">${rows.map(([l, v]) => `<li><span>${esc(l)}</span><b>${nf(v)}</b><i style="--w:${num(v) / max * 100}%;--c:${color}"></i></li>`).join('')}</ul>`; };

  /* ---------- 1. Lead and booking records (spreadsheet look) ---------- */
  const sheet = d => {
    const L = d.leads, k = L.kpis, src = Object.keys(L.sources);
    const cols = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];
    let r = 0; const row = cells => `<tr><th scope="row" class="gs-rn">${++r}</th>${cells}</tr>`;
    const months = L.months;
    const tot = key => months.reduce((a, m) => a + num(m[key]), 0);
    const leadsOf = m => src.reduce((a, s) => a + num(m[s]), 0);
    const kHead = ['Report', 'Total records', 'Paid', 'Booked, not paid', 'Payment failed', 'Closed', 'Still working', 'Conversion rate', 'Unworked'];
    const kVal = ['As of ' + day(L.asOf), nf(k.records), nf(k.paid), nf(k.bookedUnpaid), nf(k.paymentFailed), nf(k.closed), nf(k.working), pct(k.conversionRate), nf(k.unworked)];
    const body =
      row(kHead.map((h, i) => `<td class="gs-k gs-k${i}">${esc(h)}</td>`).join('')) +
      row(kVal.map((v, i) => `<td class="gs-v gs-v${i}">${esc(v)}</td>`).join('')) +
      row(cols.map(() => '<td></td>').join('')) +
      row(['Month', 'Facebook', 'Instagram', 'Booking form', 'Quiz', 'Chat & other', 'Still working', 'Booked', 'Closed'].map(h => `<td class="gs-h">${esc(h)}</td>`).join('')) +
      months.map((m, i) => row(`<td class="gs-l">${esc(i === months.length - 1 && L.asOf.startsWith(m.month) ? mon(m.month, true) + ' (to ' + Number(L.asOf.slice(8)) + 'th)' : mon(m.month, true))}</td><td>${nf(m.facebook)}</td><td>${nf(m.instagram)}</td><td>${nf(m.booking)}</td><td>${nf(m.quiz)}</td><td>${nf(num(m.chat) + num(m.other))}</td><td class="gs-b">${nf(leadsOf(m))}</td><td>${nf(m.booked)}</td><td>${nf(m.closed)}</td>`)).join('') +
      row(`<td class="gs-t">Total</td><td class="gs-t">${nf(tot('facebook'))}</td><td class="gs-t">${nf(tot('instagram'))}</td><td class="gs-t">${nf(tot('booking'))}</td><td class="gs-t">${nf(tot('quiz'))}</td><td class="gs-t">${nf(tot('chat') + tot('other'))}</td><td class="gs-t">${nf(months.reduce((a, m) => a + leadsOf(m), 0))}</td><td class="gs-t">${nf(tot('booked'))}</td><td class="gs-t">${nf(tot('closed'))}</td>`);
    return `
    <section class="ads-window gs" aria-label="Lead and booking tracker, styled after Google Sheets">
      <div class="gs-top">
        <span class="gs-doc" aria-hidden="true"></span>
        <div class="gs-title"><b>${esc(L.file)}</b><span class="gs-menu" aria-hidden="true"><span>File</span><span>Edit</span><span>View</span><span>Insert</span><span>Format</span><span>Data</span><span>Tools</span><span>Extensions</span><span>Help</span></span></div>
        <span class="gs-share" aria-hidden="true">Share</span>
      </div>
      <div class="gs-formula" aria-hidden="true"><span class="gs-ref">H2</span><span class="gs-fx">fx</span><span class="gs-ftext">=C2/B2</span></div>
      <section class="gs-wrap" tabindex="0" aria-label="Lead tracker report and monthly leads">
        <table class="gs-grid">
          <caption class="visually-hidden">${esc(L.brand)} lead report as of ${esc(day(L.asOf))}, and leads by month and source</caption>
          <thead><tr><td class="gs-corner"></td>${cols.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead>
          <tbody>${body}</tbody>
        </table>
      </section>
      <div class="gs-tabs" aria-hidden="true"><span class="gs-plus">+</span>${L.tabs.map(t => `<span${t === 'Report' ? ' class="on"' : ''}>${esc(t)}</span>`).join('')}</div>
    </section>
    <div class="tk-side">
      <figure class="tk-card"><figcaption>Call outcomes <small>from the Report tab</small></figcaption>${hbars(L.outcomes.slice(0, 8), '#188038')}</figure>
      <figure class="tk-card"><figcaption>What leads asked for <small>Top categories</small></figcaption>${hbars(L.interest, '#1a73e8')}</figure>
    </div>`;
  };

  /* ---------- 2. Meta Conversions API sync (Events Manager look) ---------- */
  const capi = d => {
    const C = d.capi, max = Math.max(...C.months.map(m => m[1]));
    const sentPct = C.sent / C.total, emax = C.events[0][1];
    return `
    <section class="ads-window em" aria-label="Meta Conversions API sync, styled after Meta Events Manager">
      <div class="am-top">
        <span class="am-product">Events Manager</span>
        <span class="am-acct"><b>${esc(C.dataset)}</b><small>Dataset · Conversions API</small></span>
        <span class="am-date">${esc(day(C.from))} – ${esc(day(C.to))}</span>
      </div>
      <div class="am-tabs" aria-hidden="true"><span class="on">Overview</span><span>Test events</span><span>Diagnostics</span><span>Settings</span></div>
      <dl class="am-kpis em-kpis">
        <div><dt>Lead stage updates</dt><dd>${nf(C.total)}<small>from the tracker</small></dd></div>
        <div><dt>Sent to Meta</dt><dd>${nf(C.sent)}<small>${pct(sentPct)} of all updates</small></dd></div>
        <div><dt>Kept local by rule</dt><dd>${nf(C.localOnly)}<small>not sent as events</small></dd></div>
        <div><dt>Held for review</dt><dd>${nf(C.ambiguous + C.unmatched)}<small>${nf(C.ambiguous)} ambiguous · ${nf(C.unmatched)} unmatched</small></dd></div>
      </dl>
      <div class="am-split em-split">
        <section class="am-table-wrap" tabindex="0" aria-label="Events sent to Meta by lead stage">
          <table class="am-table em-table">
            <caption class="visually-hidden">Lead stage events sent through the Conversions API</caption>
            <thead><tr><th scope="col">Event (lead stage)</th><th scope="col">Events received</th><th scope="col">Integration</th><th scope="col">Status</th></tr></thead>
            <tbody>${C.events.map(([e, v]) => `<tr><th scope="row">${esc(e)}<i class="em-bar" style="--w:${v / emax * 100}%" aria-hidden="true"></i></th><td>${nf(v)}</td><td>Conversions API</td><td><span class="em-dot" aria-hidden="true"></span>Active</td></tr>`).join('')}</tbody>
            <tfoot><tr><th scope="row">Total sent</th><td>${nf(C.sent)}</td><td></td><td></td></tr></tfoot>
          </table>
        </section>
        <figure class="am-chart">
          <figcaption>Events received by month</figcaption>
          ${bars(C.months.map(([m, v]) => [mon(m).slice(0, 3), v, max]), 'em-bars')}
          <p>Sources: ${C.forms.map(([f, v]) => `${esc(f)} <b>${nf(v)}</b>`).join(', ')}.</p>
        </figure>
      </div>
      <div class="em-map">
        <p class="em-map-h">Lead stage mapping <small>${nf(C.rules)} matching rules turn call notes into stages</small></p>
        <section class="table-scroll" tabindex="0" aria-label="Lead stage to Meta event mapping">
          <table class="am-table em-maptable"><thead><tr><th scope="col">Lead stage in the tracker</th><th scope="col">Meta event</th></tr></thead>
          <tbody>${C.mapping.map(([a, b]) => `<tr><th scope="row">${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')}</tbody></table>
        </section>
      </div>
    </section>`;
  };

  /* ---------- 3. Google Ads conversion actions ---------- */
  const gconv = d => {
    const G = d.googleConversions;
    return `
    <section class="ads-window gads" aria-label="Google Ads conversion tracking">
      <div class="ga-top">
        <span class="ga-burger" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="ga-product">Google Ads</span>
        <span class="ga-acct"><b>${esc(G.account)}</b><small>Goals · Conversions</small></span>
        <span class="ga-date">${esc(G.period)}</span>
      </div>
      <div class="ga-body">
        <div class="ga-rail" aria-hidden="true"><span>Campaigns</span><span class="on">Goals</span><span>Tools</span><span>Billing</span></div>
        <div class="ga-main">
          <p class="ga-crumb">Conversions › <b>Summary</b></p>
          <section class="ga-table-wrap" tabindex="0" aria-label="Conversion actions">
            <table class="ga-table gc-table">
              <caption class="visually-hidden">Conversion actions in the ${esc(G.account)} Google Ads account</caption>
              <thead><tr><th scope="col">Conversion action</th><th scope="col">Action optimisation</th><th scope="col">Conversion source</th><th scope="col">Category</th><th scope="col">Status</th><th scope="col">Count</th><th scope="col">Attribution</th><th scope="col">All conv.</th></tr></thead>
              <tbody>${G.actions.map(a => `<tr><th scope="row">${esc(a.name)}</th><td>${a.primary ? 'Primary action' : 'Secondary action'}</td><td>${esc(a.source)}</td><td>${esc(a.category)}</td><td><span class="ga-dot" aria-hidden="true"></span>${esc(a.status)}</td><td>${esc(a.count)}</td><td>${esc(a.attribution)}</td><td>${nf(a.conversions)}</td></tr>`).join('')}</tbody>
              <tfoot><tr><th scope="row">Total</th><td></td><td></td><td></td><td></td><td></td><td></td><td>${nf(G.actions.reduce((x, a) => x + num(a.conversions), 0))}</td></tr></tfoot>
            </table>
          </section>
        </div>
      </div>
    </section>`;
  };

  /* ---------- 4. Website analytics: GA4 and Clarity ---------- */
  const ga4 = (b, r) => {
    const ms = r.months, t = k => ms.reduce((a, m) => a + num(m[k]), 0);
    const users = ms.map(m => m.users), kev = ms.map(m => m.keyEvents);
    const uMax = niceMax(Math.max(...users)), kMax = niceMax(Math.max(...kev));
    const engRate = t('engagedSessions') / (t('sessions') || 1);
    const chMax = Math.max(...r.channels.map(c => num(c.sessions))) || 1;
    return `
    <section class="ads-window ga4 rp-window" aria-label="${esc(b.name)} Google Analytics 4 report">
      <div class="g4-top"><span class="ga-burger" aria-hidden="true"><i></i><i></i><i></i></span><span class="g4-product">Analytics</span><span class="ga-acct"><b>${esc(r.property)}</b><small>All accounts › ${esc(b.name)}</small></span><span class="ga-date">${esc(range(ms))}</span></div>
      <div class="ga-body">
        <div class="ga-rail" aria-hidden="true"><span>Home</span><span class="on">Reports</span><span>Explore</span><span>Advertising</span></div>
        <div class="ga-main">
          <p class="g4-h">Reports snapshot</p>
          <div class="g4-grid">
            <div class="g4-card">
              <dl class="g4-tabs">
                <div class="on"><dt>Active users</dt><dd>${compact(t('users'))}</dd></div>
                <div><dt>New users</dt><dd>${compact(t('newUsers'))}</dd></div>
                <div class="on2"><dt>Key events</dt><dd>${compact(t('keyEvents'))}</dd></div>
                <div><dt>Engagement rate</dt><dd>${pct(engRate)}</dd></div>
              </dl>
              <div class="ga-chart" aria-hidden="true">
                ${axis(uMax, v => compact(v), 'l')}
                <div class="ga-plot"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${grid}<path class="ga-line g4-k" d="${path(kev, kMax)}"/><path class="ga-line ga-clk" d="${path(users, uMax)}"/></svg></div>
                ${axis(kMax, v => nf(v), 'r')}
                ${ticks(ms)}
              </div>
              <p class="rp-legend" aria-hidden="true"><span class="k-blue">Active users</span><span class="k-g4">Key events</span></p>
            </div>
            <div class="g4-card g4-chan">
              <p class="g4-ch">Sessions by <b>Session primary channel group</b></p>
              <section class="ga-table-wrap" tabindex="0" aria-label="${esc(b.name)} sessions by channel">
                <table class="ga-table g4-table"><caption class="visually-hidden">Sessions and key events by channel, ${esc(range(ms))}</caption>
                  <thead><tr><th scope="col">Channel</th><th scope="col">Sessions</th><th scope="col">Key events</th></tr></thead>
                  <tbody>${r.channels.map(c => `<tr><th scope="row">${esc(c.channel)}<i class="g4-bar" style="--w:${num(c.sessions) / chMax * 100}%" aria-hidden="true"></i></th><td>${nf(c.sessions)}</td><td>${nf(c.keyEvents)}</td></tr>`).join('')}</tbody>
                </table>
              </section>
            </div>
          </div>
          <section class="ga-table-wrap" tabindex="0" aria-label="${esc(b.name)} analytics by month">
            <table class="ga-table rp-months"><caption class="visually-hidden">${esc(b.name)} Google Analytics 4 metrics by month</caption>
              <thead><tr><th scope="col">Month</th><th scope="col">Active users</th><th scope="col">New users</th><th scope="col">Sessions</th><th scope="col">Engagement rate</th><th scope="col">Avg. engagement time</th><th scope="col">Key events</th></tr></thead>
              <tbody>${ms.map(m => `<tr><th scope="row">${esc(mon(m.month, true))}</th><td>${nf(m.users)}</td><td>${nf(m.newUsers)}</td><td>${nf(m.sessions)}</td><td>${pct(num(m.engagedSessions) / (num(m.sessions) || 1))}</td><td>${secs(m.avgEngagementSec)}</td><td>${nf(m.keyEvents)}</td></tr>`).join('')}</tbody>
              <tfoot><tr><th scope="row">Total</th><td>${nf(t('users'))}</td><td>${nf(t('newUsers'))}</td><td>${nf(t('sessions'))}</td><td>${pct(engRate)}</td><td>${secs(t('avgEngagementSec') / ms.length)}</td><td>${nf(t('keyEvents'))}</td></tr></tfoot>
            </table>
          </section>
        </div>
      </div>
    </section>`;
  };

  const clarity = (b, r) => {
    const ms = r.months, first = ms[0], last = ms[ms.length - 1], steady = ms.slice(3);
    const avg = k => (steady.length ? steady : ms).reduce((a, m) => a + num(m[k]), 0) / (steady.length || ms.length);
    const total = ms.reduce((a, m) => a + num(m.sessions), 0);
    const spark = k => { const v = ms.map(m => num(m[k])), mx = Math.max(...v) * 1.1 || 1; return `<svg viewBox="0 0 ${W} 60" preserveAspectRatio="none" aria-hidden="true"><path d="${v.map((x, i) => (i ? 'L' : 'M') + (i / (v.length - 1) * W).toFixed(1) + ' ' + (56 - x / mx * 50).toFixed(1)).join(' ')}"/></svg>`; };
    const insight = (k, label, good) => `<div class="cl-ins"><dt>${esc(label)}</dt><dd>${nf1(avg(k))}%<small>of sessions, months 4–12</small></dd><p class="cl-chg ${good ? 'up' : ''}">${nf1(first[k])}% in ${esc(mon(first.month))}</p>${spark(k)}</div>`;
    return `
    <section class="ads-window cl rp-window" aria-label="${esc(b.name)} Microsoft Clarity dashboard">
      <div class="cl-top"><span class="cl-product">Clarity</span><span class="cl-proj"><b>${esc(r.project)}</b><small>Project</small></span><span class="cl-nav" aria-hidden="true"><span class="on">Dashboard</span><span>Recordings</span><span>Heatmaps</span><span>Copilot</span></span><span class="ga-date cl-date">${esc(range(ms))}</span></div>
      <div class="cl-main">
        <dl class="cl-cards">
          <div><dt>Sessions</dt><dd>${compact(total)}</dd></div>
          <div><dt>Pages per session</dt><dd>${avg('pagesPerSession').toFixed(2)}</dd></div>
          <div><dt>Scroll depth</dt><dd>${nf1(avg('scrollDepth'))}%</dd></div>
          <div><dt>Active time</dt><dd>${secs(avg('activeTimeSec'))}</dd></div>
        </dl>
        <p class="cl-h">User behaviour insights</p>
        <dl class="cl-insights">
          ${insight('deadClicks', 'Dead clicks')}${insight('rageClicks', 'Rage clicks')}${insight('quickBacks', 'Quick backs')}${insight('excessiveScroll', 'Excessive scrolling')}
        </dl>
        <div class="cl-row">
          <figure class="cl-dev"><figcaption>Devices</figcaption>${Object.entries(r.devices || {}).map(([k, v]) => `<p><span>${esc(k)}</span><b>${nf(v)}%</b><i style="--w:${num(v)}%"></i></p>`).join('')}</figure>
          <section class="ga-table-wrap cl-tablewrap" tabindex="0" aria-label="${esc(b.name)} Clarity metrics by month">
            <table class="ga-table rp-months cl-table"><caption class="visually-hidden">${esc(b.name)} Clarity metrics by month</caption>
              <thead><tr><th scope="col">Month</th><th scope="col">Sessions</th><th scope="col">Pages / session</th><th scope="col">Scroll depth</th><th scope="col">Dead clicks</th><th scope="col">Rage clicks</th><th scope="col">Quick backs</th></tr></thead>
              <tbody>${ms.map(m => `<tr><th scope="row">${esc(mon(m.month))}</th><td>${nf(m.sessions)}</td><td>${num(m.pagesPerSession).toFixed(2)}</td><td>${nf1(m.scrollDepth)}%</td><td>${nf1(m.deadClicks)}%</td><td>${nf1(m.rageClicks)}%</td><td>${nf1(m.quickBacks)}%</td></tr>`).join('')}</tbody>
            </table>
          </section>
        </div>
      </div>
    </section>`;
  };

  /* ---------- render ---------- */
  const put = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
  load('./assets/data/tracking.json').then(d => {
    if (d.leads?.verified || preview) put('tk-sheet', sheet(d));
    if (d.capi?.verified || preview) put('tk-capi', capi(d));
    if (d.googleConversions?.verified || preview) put('tk-gconv', gconv(d));
  }).catch(() => put('tk-sheet', '<p class="rp-empty">The tracking data could not be loaded. Please refresh the page.</p>'));

  const web = document.getElementById('tk-web-report');
  if (!web) return;
  load('./assets/data/analytics.json').then(d => {
    const TOOLS = [{ id: 'ga4', name: 'Google Analytics 4' }, { id: 'clarity', name: 'Microsoft Clarity' }];
    const ok = r => r && Array.isArray(r.months) && r.months.length && (preview || r.verified === true);
    const brands = (d.brands || []).filter(b => TOOLS.some(t => ok(b[t.id])));
    const section = document.getElementById('analytics');
    if (!brands.length) { if (section) section.hidden = true; return; }
    if (section) section.hidden = false;
    document.querySelectorAll('[data-analytics-tool]').forEach(tag => {
      tag.hidden = !brands.some(b => ok(b[tag.dataset.analyticsTool]));
    });
    if (preview) { const n = document.getElementById('tk-preview-note'); if (n) n.hidden = false; }
    let brand = brands.find(b => b.id === params.get('site')) || brands[0];
    let tool = params.get('tool');
    const bBox = document.getElementById('tk-brands'), tBox = document.getElementById('tk-tools'), out = document.getElementById('tk-web-report'), src = document.getElementById('tk-web-src');
    const pill = (id, label, on, kind) => `<button type="button" data-${kind}="${esc(id)}" aria-pressed="${on}">${esc(label)}</button>`;
    const draw = push => {
      const tools = TOOLS.filter(t => ok(brand[t.id]));
      if (!tools.some(t => t.id === tool)) tool = tools[0].id;
      bBox.innerHTML = brands.map(b => pill(b.id, b.name, b === brand, 'site')).join('');
      tBox.innerHTML = tools.map(t => pill(t.id, t.name, t.id === tool, 'tool')).join('');
      const r = brand[tool], sample = !r.verified;
      out.classList.toggle('rp-sample', sample);
      out.innerHTML = (sample ? '<p class="rp-flag"><b>Sample data</b> Replace these figures with the real monthly numbers, then set "verified": true.</p>' : '') + (tool === 'ga4' ? ga4(brand, r) : clarity(brand, r));
      src.textContent = sample ? 'Sample figures for layout only. Not real analytics data.'
        : `Styled after ${tool === 'ga4' ? 'Google Analytics 4' : 'Microsoft Clarity'}. Monthly figures from the ${brand.name} ${tool === 'ga4' ? 'property' : 'project'}, ${range(r.months)}. Not affiliated with or endorsed by ${tool === 'ga4' ? 'Google' : 'Microsoft'}.`;
      if (push) { const u = new URL(location.href); u.searchParams.set('site', brand.id); u.searchParams.set('tool', tool); u.hash = 'analytics'; history.replaceState(null, '', u); }
    };
    bBox.addEventListener('click', e => { const x = e.target.closest('button[data-site]'); if (!x) return; brand = brands.find(b => b.id === x.dataset.site) || brand; draw(true); bBox.querySelector(`[data-site="${CSS.escape(brand.id)}"]`)?.focus(); });
    tBox.addEventListener('click', e => { const x = e.target.closest('button[data-tool]'); if (!x) return; tool = x.dataset.tool; draw(true); tBox.querySelector(`[data-tool="${CSS.escape(tool)}"]`)?.focus(); });
    draw(false);
  }).catch(() => {});
})();
