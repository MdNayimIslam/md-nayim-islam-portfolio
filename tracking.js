/* Keep tracking totals verified. Website analytics can also show explicitly labelled illustrative reports. */
(() => {
  const params = new URLSearchParams(location.search);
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

  const hbars = (rows, color) => { const max = Math.max(...rows.map(r => num(r[1]))) || 1; return `<ul class="tk-hbars">${rows.map(([l, v]) => `<li><span>${esc(l)}</span><b>${nf(v)}</b><i style="--w:${num(v) / max * 100}%;--c:${color}"></i></li>`).join('')}</ul>`; };

  const P = window.PlatformUI;
  const short = m => mon(m).replace(' 20', " '");

  /* ---------- 1. Lead and booking records (Google Sheets) ---------- */
  const sheet = d => {
    const L = d.leads, k = L.kpis, src = Object.keys(L.sources), months = L.months;
    const tot = key => months.reduce((a, m) => a + num(m[key]), 0);
    const leadsOf = m => src.reduce((a, s) => a + num(m[s]), 0);
    const kc = ['#202124', '#3c4043', '#188038', '#b05a00', '#c5221f', '#5f6368', '#1a73e8', '#188038', '#9334e6'];
    const kHead = ['Report', 'Total records', 'Paid', 'Booked, not paid', 'Failed payments', 'Closed', 'Open leads', 'Paid rate', 'Unworked'];
    const kVal = ['As of ' + day(L.asOf), nf(k.records), nf(k.paid), nf(k.bookedUnpaid), nf(k.paymentFailed), nf(k.closed), nf(k.working), pct(k.conversionRate), nf(k.unworked)];
    const failedCalls = L.outcomes.find(([label]) => label === 'Payment failed')?.[1];
    const paymentNote = Number.isFinite(k.paymentFailed) && Number.isFinite(failedCalls)
      ? `<p class="platform-src">The tracker flags ${nf(k.paymentFailed)} failed payments. The call report lists ${nf(failedCalls)} “Payment failed” outcomes. The totals alone cannot identify which records overlap.</p>`
      : '';
    const kBg = ['', '', '#e6f4ea', '#fef7e0', '#fce8e6', '', '', '#e6f4ea', ''];
    const rows = [
      kHead.map((h, i) => ({ cls: 'k', html: `<span style="display:block;margin:-5px -9px;padding:5px 9px;background:${kc[i]}">${esc(h)}</span>` })),
      kVal.map((v, i) => ({ cls: 'v' + (i === 0 ? ' s' : ''), html: kBg[i] ? `<span style="display:block;margin:-5px -9px;padding:9px;background:${kBg[i]}">${esc(v)}</span>` : esc(v) })),
      Array(9).fill(''),
      ['Month', 'Facebook', 'Instagram', 'Booking form', 'Quiz', 'Chat & other', 'Open leads', 'Booked', 'Closed'].map(h => ({ cls: 'h', v: h })),
      ...months.map((m, i) => [{ cls: 'l', v: i === months.length - 1 && L.asOf.startsWith(m.month) ? mon(m.month, true) + ' (to ' + Number(L.asOf.slice(8)) + 'th)' : mon(m.month, true) }, nf(m.facebook), nf(m.instagram), nf(m.booking), nf(m.quiz), nf(num(m.chat) + num(m.other)), { cls: 'b', v: nf(leadsOf(m)) }, nf(m.booked), nf(m.closed)]),
      [{ cls: 't l', v: 'Total' }, ...[tot('facebook'), tot('instagram'), tot('booking'), tot('quiz'), tot('chat') + tot('other'), months.reduce((a, m) => a + leadsOf(m), 0), tot('booked'), tot('closed')].map(v => ({ cls: 't', v: nf(v) }))]
    ];
    return P.sheets({ aria: 'Lead and booking tracker, styled after Google Sheets', title: L.file, avatar: 'N', ref: 'H2', formula: '=C2/B2',
      caption: `${L.brand} lead report as of ${day(L.asOf)}, and leads by month and source`,
      columns: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'], rows, tabs: L.tabs, activeTab: 'Report' }) + `
    <div class="tk-side">
      <figure class="tk-card"><figcaption>Call outcomes <small>Top eight call outcomes</small></figcaption>${hbars(L.outcomes.slice(0, 8), '#188038')}${paymentNote}</figure>
      <figure class="tk-card"><figcaption>What leads asked for <small>Top categories</small></figcaption>${hbars(L.interest, '#1a73e8')}</figure>
    </div>`;
  };

  /* ---------- 2. Meta Conversions API sync (Events Manager) ---------- */
  const capi = d => {
    const C = d.capi;
    return P.events({ aria: 'Meta Conversions API sync, styled after Meta Events Manager', dataset: C.dataset, datasetSub: 'Dataset · Conversions API',
      dateLabel: `${day(C.from)} – ${day(C.to)}`,
      kpis: [{ label: 'Lead stage updates', value: nf(C.total), sub: 'from the tracker' }, { label: 'Sent to Meta', value: nf(C.sent), sub: pct(C.sent / C.total) + ' of all updates' }, { label: 'Kept local by rule', value: nf(C.localOnly), sub: 'not sent as events' }, { label: 'Held for review', value: nf(C.ambiguous + C.unmatched), sub: `${nf(C.ambiguous)} ambiguous · ${nf(C.unmatched)} unmatched` }],
      chartTitle: 'Events sent by month',
      chart: { kind: 'bar', labels: C.months.map(([m]) => short(m)), fmtL: v => nf(v), series: [{ values: C.months.map(x => x[1]), color: '#0866ff' }] },
      table: { caption: 'Lead stage events sent through the Conversions API', aria: 'Events sent to Meta by lead stage',
        columns: [{ label: 'Events', align: 'l' }, { label: 'Connection method', align: 'l' }, { label: 'Status', align: 'l' }, { label: 'Total events' }],
        rows: C.events.map(([e, v]) => ({ cells: [`<b>${esc(e)}</b><small>CRM lead stage</small>`, 'Conversions API', P.dot('#31a24c', 'Sent'), nf(v)] })),
        foot: ['Total sent', '', '', nf(C.sent)] },
      after: `<div class="tk-map"><p class="px-msh">Lead stage mapping <small>${nf(C.rules)} matching rules turn call notes into stages</small></p>
        ${P.table({ caption: 'Lead stage to Meta event mapping', aria: 'Lead stage to Meta event mapping', columns: [{ label: 'Lead stage in the tracker', align: 'l' }, { label: 'Meta event', align: 'l' }], rows: C.mapping.map(([a, b]) => ({ cells: [`<b>${esc(a)}</b>`, esc(b)] })) })}
        <p class="px-mnote">Sources: ${C.forms.map(([f, v]) => `${esc(f)} <b>${nf(v)}</b>`).join(', ')}.</p></div>` });
  };

  /* ---------- 3. Google Ads conversion actions ---------- */
  const gconv = d => {
    const G = d.googleConversions;
    return P.googleAds({ aria: 'Google Ads conversion tracking', account: G.account, accountSub: 'Conversion tracking', avatar: 'N',
      section: 'goals', subActive: 'Summary ', title: 'Summary', dateKind: 'Custom', dateLabel: G.period,
      table: { title: 'Conversion actions', caption: `Conversion actions in the ${G.account} Google Ads account`, aria: 'Conversion actions',
        columns: [{ label: 'Conversion action', align: 'l' }, { label: 'Action optimisation', align: 'l' }, { label: 'Conversion source', align: 'l' }, { label: 'Category', align: 'l' }, { label: 'Status', align: 'l' }, { label: 'Count', align: 'l' }, { label: 'Attribution', align: 'l' }, { label: 'All conv.' }],
        rows: G.actions.map(a => ({ cells: [esc(a.name), a.primary ? 'Primary action' : 'Secondary action', esc(a.source), esc(a.category), P.dot('#1e8e3e', a.status), esc(a.count), esc(a.attribution), nf(a.conversions)] })),
        foot: ['Total', '', '', '', '', '', '', nf(G.actions.reduce((x, a) => x + num(a.conversions), 0))] } });
  };

  /* ---------- 4. Website analytics: GA4 and Clarity ---------- */
  const ga4 = (b, r) => {
    const ms = r.months, t = k => ms.reduce((a, m) => a + num(m[k]), 0);
    const engRate = t('engagedSessions') / (t('sessions') || 1);
    return P.ga4({ aria: `${b.name} Google Analytics 4 report`, cls: 'rp-window', accountName: b.name, property: r.property, avatar: 'N', dateLabel: range(ms),
      metrics: [{ label: 'Avg. monthly active users', value: compact(t('users') / ms.length) }, { label: 'New users', value: compact(t('newUsers')) }, { label: 'Key events', value: compact(t('keyEvents')) }, { label: 'Engagement rate', value: pct(engRate) }],
      chart: { labels: ms.map(m => short(m.month)), fmtL: v => compact(v), fmtR: v => nf(v), series: [{ name: 'Active users', values: ms.map(m => m.users), color: '#1a73e8' }, { name: 'Key events', values: ms.map(m => m.keyEvents), color: '#007587', axis: 'r', dash: true }] },
      side: { title: 'Sessions by', dim: 'Session primary channel group',
        table: { caption: `Sessions and key events by channel, ${range(ms)}`, aria: `${b.name} sessions by channel`, columns: [{ label: 'Channel', align: 'l' }, { label: 'Sessions' }, { label: 'Key events' }],
          rows: r.channels.map(c => ({ cells: [esc(c.channel), nf(c.sessions), nf(c.keyEvents)] })) } },
      table: { caption: `${b.name} Google Analytics 4 metrics by month`, aria: `${b.name} analytics by month`,
        columns: [{ label: 'Month', align: 'l' }, { label: 'Active users' }, { label: 'New users' }, { label: 'Sessions' }, { label: 'Engagement rate' }, { label: 'Average engagement time' }, { label: 'Key events' }],
        rows: ms.map(m => ({ cells: [esc(mon(m.month, true)), nf(m.users), nf(m.newUsers), nf(m.sessions), pct(num(m.engagedSessions) / (num(m.sessions) || 1)), secs(m.avgEngagementSec), nf(m.keyEvents)] })),
        foot: ['Period total', '—', nf(t('newUsers')), nf(t('sessions')), pct(engRate), '—', nf(t('keyEvents'))] } });
  };

  const clarity = (b, r) => {
    const ms = r.months, first = ms[0], steady = ms.slice(3).length ? ms.slice(3) : ms;
    const avg = k => steady.reduce((a, m) => a + num(m[k]), 0) / steady.length;
    const total = ms.reduce((a, m) => a + num(m.sessions), 0);
    const ins = (k, label, ic) => ({ label, icon: ic, value: nf1(avg(k)) + '%', note: `Months 4–12 average · ${nf1(first[k])}% in ${mon(first.month)}`, spark: P.sparkline(ms.map(m => m[k]), '#5c2e91') });
    return P.clarity({ aria: `${b.name} Microsoft Clarity dashboard`, cls: 'rp-window', project: r.project, avatar: 'N', dateLabel: range(ms),
      cards: [{ label: 'Sessions', value: compact(total), sub: 'Full period' }, { label: 'Pages per session', value: avg('pagesPerSession').toFixed(2), sub: 'Months 4–12 average' }, { label: 'Scroll depth', value: nf1(avg('scrollDepth')) + '%', sub: 'Months 4–12 average' }, { label: 'Active time spent', value: secs(avg('activeTimeSec')), sub: 'Months 4–12 average' }],
      insights: [ins('deadClicks', 'Dead clicks', 'touch'), ins('rageClicks', 'Rage clicks', 'bolt'), ins('quickBacks', 'Quick backs', 'left'), ins('excessiveScroll', 'Excessive scrolling', 'down')],
      devices: Object.entries(r.devices || {}),
      table: { caption: `${b.name} Clarity metrics by month`, aria: `${b.name} Clarity metrics by month`,
        columns: [{ label: 'Month', align: 'l' }, { label: 'Sessions' }, { label: 'Pages / session' }, { label: 'Scroll depth' }, { label: 'Dead clicks' }, { label: 'Rage clicks' }, { label: 'Quick backs' }],
        rows: ms.map(m => ({ cells: [esc(mon(m.month)), nf(m.sessions), num(m.pagesPerSession).toFixed(2), nf1(m.scrollDepth) + '%', nf1(m.deadClicks) + '%', nf1(m.rageClicks) + '%', nf1(m.quickBacks) + '%'] })) } });
  };

  /* ---------- render ---------- */
  const put = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
  load('./assets/data/tracking.json?v=reports12').then(d => {
    if (d.leads?.verified === true) put('tk-sheet', sheet(d));
    if (d.capi?.verified === true) put('tk-capi', capi(d));
    if (d.googleConversions?.verified === true) put('tk-gconv', gconv(d));
  }).catch(() => {
    for (const id of ['tk-sheet', 'tk-capi', 'tk-gconv']) {
      if (!document.getElementById(id)?.textContent.trim()) put(id, '<p class="rp-empty">The tracking data could not be loaded. Please refresh the page.</p>');
    }
  });

  const web = document.getElementById('tk-web-report');
  if (!web) return;
  load('./assets/data/analytics.json?v=reports12').then(d => {
    const TOOLS = [{ id: 'ga4', name: 'Google Analytics 4' }, { id: 'clarity', name: 'Microsoft Clarity' }];
    const ok = r => r && Array.isArray(r.months) && r.months.length && (r.verified === true || r.illustrative === true);
    const brands = (d.brands || []).filter(b => TOOLS.some(t => ok(b[t.id])));
    const section = document.getElementById('analytics');
    if (!brands.length) { if (section) section.hidden = true; return; }
    if (section) section.hidden = false;
    let brand = brands.find(b => b.id === params.get('site')) || brands[0];
    let tool = params.get('tool');
    const bBox = document.getElementById('tk-brands'), tBox = document.getElementById('tk-tools'), out = document.getElementById('tk-web-report'), src = document.getElementById('tk-web-src');
    const pill = (id, label, on, kind) => `<button type="button" data-${kind}="${esc(id)}" aria-pressed="${on}">${esc(label)}</button>`;
    const draw = push => {
      const tools = TOOLS.filter(t => ok(brand[t.id]));
      if (!tools.some(t => t.id === tool)) tool = tools[0].id;
      bBox.innerHTML = brands.map(b => pill(b.id, b.name, b === brand, 'site')).join('');
      tBox.innerHTML = tools.map(t => pill(t.id, t.name, t.id === tool, 'tool')).join('');
      const r = brand[tool], sample = r.verified !== true;
      const toolName = tools.find(t => t.id === tool).name;
      document.getElementById('analytics-view').textContent = brand.name + ' · ' + toolName + (sample ? ' · Sample traffic' : '');
      document.getElementById('analytics-context').hidden = !sample;
      out.innerHTML = tool === 'ga4' ? ga4(brand, r) : clarity(brand, r);
      src.hidden = sample;
      src.textContent = sample ? ''
        : `Styled after ${tool === 'ga4' ? 'Google Analytics 4' : 'Microsoft Clarity'}. Monthly figures from the ${brand.name} ${tool === 'ga4' ? 'property' : 'project'}, ${range(r.months)}. Not affiliated with or endorsed by ${tool === 'ga4' ? 'Google' : 'Microsoft'}.`;
      if (push) { const u = new URL(location.href); u.searchParams.set('site', brand.id); u.searchParams.set('tool', tool); u.hash = 'analytics'; history.replaceState(null, '', u); }
    };
    bBox.addEventListener('click', e => { const x = e.target.closest('button[data-site]'); if (!x) return; brand = brands.find(b => b.id === x.dataset.site) || brand; draw(true); bBox.querySelector(`[data-site="${CSS.escape(brand.id)}"]`)?.focus({preventScroll: true}); });
    tBox.addEventListener('click', e => { const x = e.target.closest('button[data-tool]'); if (!x) return; tool = x.dataset.tool; draw(true); tBox.querySelector(`[data-tool="${CSS.escape(tool)}"]`)?.focus({preventScroll: true}); });
    draw(false);
    if (location.hash === '#analytics') section.scrollIntoView({ behavior: 'instant' });
  }).catch(() => { document.getElementById('analytics-view').textContent = 'Website analytics unavailable'; web.textContent = 'Please refresh the page to try again.'; });
})();
