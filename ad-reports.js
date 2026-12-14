// Both Results and Ad reports use the same public, aggregate-only dataset.
(() => {
  const root = document.querySelector('#rp-app');
  if (!root) return;
  const P = window.PlatformUI;
  const names = { google: 'Google Ads', meta: 'Meta Ads', tiktok: 'TikTok Ads' };
  const fmt = n => n.toLocaleString('en-GB', {maximumFractionDigits: 2});
  const money = (n, currency = 'GBP') => (currency === 'USD' ? 'US$' : '£') +
    n.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const sum = (rows, key) => rows.reduce((s, row) => s + row[key], 0);
  const cpa = r => r.conversions ? money(r.cost / r.conversions) : '—';
  const columns = (...labels) => labels.map((label, i) => ({ label, align: i ? 'r' : 'l' }));
  const metrics = entries => entries.map(([label, value], i) =>
    ({ label, value, color: ['blue', 'red', 'yellow', 'green'][i] }));
  const bars = (labels, values, name, color) => ({
    kind: 'bar', labels, series: [{ values, name, color }],
    fmtL: n => n >= 1000 ? fmt(n / 1000) + 'k' : fmt(n)
  });
  const base = r => ({
    aria: r.name + ' · ' + names[r.platform] + ' · ' + r.period,
    account: r.account || r.name, accountSub: r.currency, dateLabel: r.period,
    title: r.campaign, subActive: 'Campaigns'
  });

  function search(r) {
    const ms = r.months, first = ms[0];
    const cash = v => money(v, r.currency);
    const account = sum(ms, 'account'), campaign = sum(ms, 'conversions');
    const cost = cash(sum(ms, 'cost') / campaign);
    const chart = bars(ms.flatMap(m => [m.month.slice(0,3) + ' total', 'Campaign']),
      ms.flatMap(m => [m.account, m.conversions]), 'Conversions', '#1a73e8');
    chart.series[0].colors = ms.flatMap(() => ['#1a73e8', '#d93025']);
    return {
      cards: [['Account conversions', account], [r.campaign + ' conversions', campaign],
        ['Campaign cost / conversion', cost], first.decline ? ['Lower cost / conversion vs August', first.decline + '%'] : ['Campaign clicks', fmt(sum(ms, 'clicks'))]],
      note: 'Blue bars show account totals. Red bars show conversions from ' + r.campaign + ', already included in those totals.',
      view: P.googleAds({ ...base(r),
        metrics: metrics([['Account total', account], ['Campaign', campaign],
          ['Clicks', fmt(sum(ms, 'clicks'))], ['Campaign cost', cash(sum(ms, 'cost'))]]),
        chart,
        table: {
          title: 'Account and campaign conversions', caption: r.campaign + ' compared with its account',
          columns: columns('Month and scope', 'Conversions', 'Cost / conv.', 'Clicks', 'CTR', 'Spend'),
          rows: ms.flatMap(m => [
            {cls:'camp', cells:[P.esc(m.month) + ' · Account', m.account, cash(m.accountCPA), '—', '—', '—']},
            {cls:'sub', cells:[P.esc(m.month + ' · ' + r.campaign), m.conversions, cash(m.cpa), fmt(m.clicks), m.ctr.toFixed(2) + '%', cash(m.cost)]}
          ])
        }
      })
    };
  }

  function dermatologist(r) {
    const ds = r.days, conv = sum(ds,'conversions'), spend = sum(ds,'cost');
    const clicks = sum(ds,'clicks'), impressions = sum(ds,'impressions');
    const date = d => new Date(d.date + 'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'});
    const daily = P.table({caption:'Daily Google Ads activity',columns:columns('Day','Conversions','Clicks','Impressions','Cost'),
      rows:ds.map(d => ({cells:[date(d),d.conversions,d.clicks,fmt(d.impressions),money(d.cost)]}))});
    return {
      cards: [['Tracked conversions', conv], ['Cost / conversion', money(spend/conv)], ['Clicks',fmt(clicks)], ['Spend',money(spend)]],
      note: 'Two calls from ads and one website purchase. The daily table lists days with impressions. Totals use unrounded costs.',
      view: P.googleAds({ ...base(r), title:'Daily clicks and impressions',
        metrics: metrics([['Clicks',fmt(clicks)],['Impressions',fmt(impressions)],['CTR',(100*clicks/impressions).toFixed(2)+'%'],['Avg. CPC',money(spend/clicks)]]),
        chart: { labels:ds.map(date), tickEvery:7, fmtL:fmt, fmtR:fmt, series:[
          {values:ds.map(d => d.clicks),color:'#1a73e8'},
          {values:ds.map(d => d.impressions),color:'#d93025',axis:'r'}]},
        table: { title:'Search campaign', caption:r.campaign,
          columns:columns('Campaign','Conversions','Cost / conv.','Impressions','Clicks','Cost'),
          rows:[{cls:'camp',cells:[P.esc(r.campaign),conv,money(spend/conv),fmt(impressions),fmt(clicks),money(spend)]}] },
        after:'<details class="ga-daily"><summary>View daily data</summary>'+daily+'</details>'
      })
    };
  }

  function facebook(r) {
    const leads = sum(r.months,'leads'), all = leads + r.instagram + r.audienceNetwork;
    const lowest = r.months.reduce((a,b) => a.cpl < b.cpl ? a : b);
    return {
      cards: [['Facebook form leads',fmt(leads)], ['Cost per lead',money(r.cost/leads)], ['Facebook spend',money(r.cost)], ['Form leads across all placements',fmt(all)]],
      note: 'The ' + r.account + ' account promoted ADHD Diagnosis. In addition to Facebook, Instagram generated ' +
        r.instagram + ' form leads and Audience Network generated ' + r.audienceNetwork + '.',
      view: P.meta({ ...base(r), accountSub:'Facebook placements · GBP', breakdown:'Month',
        table: { caption:r.campaign + ' · Facebook placements',
          columns:columns('Facebook campaign','Results','Cost per result'),
          rows:[{cls:'camp',cells:[P.esc(r.campaign),fmt(leads)+'<small>Form leads</small>',money(r.cost/leads)]},
            ...r.months.map(m => ({cls:'sub',cells:[P.esc(m.month),fmt(m.leads),money(m.cpl)]}))] },
        side: { title:'Facebook form leads', chart:bars(r.months.map(m=>m.month.slice(0,3)),r.months.map(m=>m.leads),'Leads','#0866ff'),
          note:'Lowest cost per lead · ' + money(lowest.cpl) + ' in ' + P.esc(lowest.month) }
      })
    };
  }

  function tiktok(r) {
    const rows = r.campaigns;
    const total = Object.fromEntries(['impressions','clicks','cost','conversions'].map(k => [k,sum(rows,k)]));
    const cells = d => [d.conversions,cpa(d),fmt(d.impressions),fmt(d.clicks),money(d.cost)];
    return {
      cards: [['TikTok conversions',total.conversions],['Cost / conversion',cpa(total)],['Clicks',fmt(total.clicks)],['Spend',money(total.cost)]],
      note:'The chart shows impressions by campaign number. A dash means there were no conversions to calculate a cost per conversion.',
      view:P.tiktok({ ...base(r), campaignCount:rows.length,
        metrics: metrics([['Impressions',fmt(total.impressions)],['Clicks',fmt(total.clicks)],['Cost',money(total.cost)],
          ['Conversions',total.conversions],['CPA',cpa(total)],['CTR',(100*total.clicks/total.impressions).toFixed(2)+'%']]),
        chart:bars(rows.map((_,i)=>'#'+(i+1)),rows.map(d=>d.impressions),'Impressions by campaign','#007680'),
        table: { caption:'TikTok campaigns · '+r.period, columns:columns('Campaign','Conversions','CPA','Impressions','Clicks','Cost'),
          rows:rows.map((d,i)=>({cells:[(i+1)+' · '+P.esc(d.name),...cells(d)]})),
          foot:rows.length>1 ? ['Total',...cells(total)] : null }
      })
    };
  }

  function start(data) {
    const reports = data.filter(r => r.verified === true && !r.illustrative && Object.hasOwn(names, r.platform));
    if (!reports.length) throw Error('No published campaigns');
    const aliases = {'#facebook-results':['meta','adhd-diagnosis'], '#google-results':['google','od'], '#hydro-results':['google','mdc']};
    const home = !!document.getElementById('results');
    const controls = document.getElementById('rp-controls');
    const pills = (type, items, value) => items.map(([id,label]) =>
      '<button type="button" data-'+type+'="'+P.esc(id)+'" aria-pressed="'+(id===value)+'">'+P.esc(label)+'</button>').join('');
    let active, notice;
    function draw(platform, brand, update=false) {
      const available = reports.filter(r => r.platform === platform);
      const r = available.find(r => r.id === brand) || available[0] || reports[0];
      notice?.remove();
      active = r;
      const view = r.platform === 'google' ? (r.days ? dermatologist(r) : search(r)) :
        r.platform === 'meta' ? facebook(r) : tiktok(r);
      const platforms = Object.entries(names).filter(([id]) => reports.some(x=>x.platform===id));
      document.getElementById('rp-platforms').innerHTML = pills('platform',platforms,r.platform);
      const brands = reports.filter(x => x.platform === r.platform).map(x=>[x.id,x.name]);
      const picker = document.getElementById('rp-brands');
      picker.hidden = brands.length < 2;
      picker.innerHTML = pills('brand',brands,r.id);
      document.getElementById('campaign-view').textContent = r.name + ' · ' + names[r.platform] + ' · ' + r.period;
      document.getElementById('rp-summary').innerHTML = view.cards.map(([label,value]) =>
        '<div><b>'+P.esc(value)+'</b><span>'+P.esc(label)+'</span></div>').join('');
      document.getElementById('rp-note').textContent = view.note;
      document.getElementById('rp-report').innerHTML = view.view;
      document.getElementById('rp-src').textContent = 'Source · '+r.source;
      const url = new URL(location.href);
      url.searchParams.set('brand',r.id);
      url.searchParams.set('platform',r.platform);
      const target = new URL(home ? './ad-reports.html' : './index.html#results', location.href);
      target.searchParams.set('brand',r.id);
      target.searchParams.set('platform',r.platform);
      document.querySelectorAll(home ? 'a[href*="ad-reports.html"]' : 'a[href$="#results"]').forEach(link => {
        link.href = target.href;
      });
      if (update) {
        if (home || aliases[url.hash]) url.hash = 'rp-app';
        history.replaceState(null,'',url);
      }
    }
    controls.addEventListener('click',e=>{
      const b = e.target.closest('button');
      if (!b) return;
      const key = b.dataset.platform ? 'platform' : 'brand';
      draw(b.dataset.platform || active.platform,b.dataset.brand || active.id,true);
      controls.querySelector('[data-'+key+'][aria-pressed="true"]').focus({preventScroll:true});
    });
    // Legacy campaign anchors take precedence over any previous filter.
    function restore() {
      const url = new URL(location.href);
      const alias = aliases[url.hash];
      const platform = alias?.[0] || url.searchParams.get('platform') || 'google';
      const brand = alias?.[1] || url.searchParams.get('brand');
      const requested = reports.find(r => r.platform === platform && (!brand || r.id === brand));
      if (!requested || active !== requested) draw(platform, brand);
      if (alias || !requested) {
        url.searchParams.set('brand', active.id);
        url.searchParams.set('platform', active.platform);
        history.replaceState(history.state, '', url);
      }
      if (!requested) {
        notice = document.createElement('p');
        notice.className = 'platform-src';
        notice.setAttribute('role', 'status');
        notice.textContent = 'The requested report is unavailable. Showing ' + active.name + ' · ' + names[active.platform] + ' instead.';
        controls.before(notice);
      }
      if (alias) root.scrollIntoView({block:'start'});
    }
    window.addEventListener('popstate', restore);
    window.addEventListener('hashchange', restore);
    restore();
  }
  fetch('./assets/data/ad-reports.json?v=campaigns15')
    .then(res => { if (!res.ok) throw Error(res.status); return res.json(); })
    .then(start)
    .catch(() => {
      root.innerHTML='<p class="rp-empty">Reports unavailable. <a class="link" href="./assets/campaign-highlights.pdf">Read the Google Ads and Facebook highlights</a></p>';
    });
})();
