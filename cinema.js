(() => {
  // IDs also link film chapters to portfolio cards and case studies.
  const chapters = [
    ["canna", "CannaRelief", "Client website · Live", "The public clinic site: how it works, pricing and the four steps that lead to the eligibility check. Recorded without submitting a form."],
    ["portal", "CannaRelief Portal", "WordPress plugin · Local install", "Version 1.54 of the patient portal: eligibility check, code sign-in, registration and signature, then approval, pharmacy and finance on the clinic side. Sample patients only."],
    ["adhd", "ADHD Diagnosis", "Client website · Live", "Adult and child assessments, titration, prices and the booking page on the live site. Nothing was booked."],
    ["health", "ADHD Health", "Client website + booking plugin", "The adult and child routes on the live site, and the booking plugin the team uses to manage requests and the calendar."],
    ["od", "Online Dermatologist", "WordPress theme · Local install", "The theme running on a local WordPress: pricing, condition pages and booking. No form was submitted."],
    ["edu", "UK University Education", "Work process", "I handled student enquiries on email, WhatsApp and Facebook, recorded them in HubSpot and followed up through RingCentral."],
    ["black", "Blackhold", "Security tool · Local install", "A security assessment of a sample project: findings, a reassessment with the fix and the remediation plan."],
    ["store", "Janmaya Commerce", "Online store · Local install", "A bilingual storefront and the store's back office: dashboard, orders, stock and the AI assistant. No payment was taken."],
    ["crm", "CRM Pro", "CRM · Local install", "Leads move through the pipeline, with contacts, conversations, campaigns and analytics. Sample leads only."],
    ["portalos", "Portal OS", "Clinic platform · Local install", "A sample clinic with patients, a calendar, clinical notes, stock and reports."],
    ["clinic", "ClinicFlow", "Clinic management · Local install", "Patient records, appointments, treatment notes and invoices for a sample clinic."],
    ["split", "Split Pay", "Payments · Payment sandbox", "Pay-in-instalments pages and the admin side: partner clinics, risk policy and audit log. No payment was taken."],
    ["pilot", "TradePilot AI", "Trading tools · Paper trading", "Backtesting, risk limits and paper trading on synthetic market data. No order was placed."],
    ["ledger", "LedgerLens", "Document AI · Local install", "Fictional invoices are processed, reconciled and corrected, and text is read from scanned documents."],
    ["market", "Market dashboard", "Monitoring · Synthetic prices", "An RSI and moving-average monitor with strategy presets and risk settings."],
    ["delta", "Delta", "Learning app · Local run", "A machine learning course app with a lifecycle map, live gradient descent and k-means labs, and search."],
    ["plab", "PLAB Academy", "Course site · Local run", "Course hubs for PLAB 1 and PLAB 2, SimMan training and the student dashboard."],
    ["hotel", "NHotel", "Booking website · Local install", "Search rooms, book a stay and manage bookings, rooms and guests in the admin panel. Fictional guests only."],
    ["grocery", "Groco", "University project · Local install", "Browse categories, check out and manage orders in the admin panel. Sample orders only."],
    ["fitness", "Healthy Life", "Flutter app · Web build", "A Flutter workout app with difficulty levels, featured workouts and a workout player."],
    ["blue", "Blue Eye", "Flutter app · Archived screens", "Original emulator screens from the project presentation: image input, voice input and the chatbot."],
    ["excel", "Campaign reporting", "Workbook · Synthetic data", "An Excel reporting exercise comparing Google, Meta and TikTok on click rate, cost per acquisition and return on ad spend."],
    ["models", "Six classifiers", "Local reanalysis", "I kept identical feature rows together and oversampled only within training. Balanced accuracy ranged from 46.6% to 50.9% on one holdout."],
    ["mortality", "Global mortality", "Report figure", "My maps and trend charts show how deaths from venomous animal contact vary between countries and regions over time."],
    ["vocab", "Vocabulary growth", "Report figure", "How the number of distinct words grows as more words are read. This is the original plot from my analysis."],
    ["lang", "Text complexity", "Research method", "I compared translations of the same material and examined how language features affect readability estimates."],
    ["query", "Data queries", "Research method", "How a population or GDP question becomes a filter or a sort, and a review of the generated Python operations."],
    ["hpc", "Parallel rendering", "Reported benchmark", "In the four-node run, increasing from 40 to 160 threads cut runtime from 111.12 to 84.52 seconds."],
    ["friend", "Friend AI", "Local function", "The afternoon branch of a Python greeting function, with text output in place of the speech engine."],
    ["game", "2D platformer", "Code walkthrough", "Horizontal input moves the player, the jump adds 1.5 units and the camera keeps a fixed offset."],
    ["pixels", "Line drawing", "Local coordinate trace", "The DDA and Bresenham loops plotted step by step up to the endpoint (16, 7)."],
    ["site", "This portfolio", "Live site", "This site: client work, software tours, creative work and a filterable project library."]
  ];

  const root = document.querySelector('#project-film .cinema');
  const video = root.querySelector('#film');
  const menu = root.querySelector('#film-menu');
  const strip = root.querySelector('#film-strip');
  const detail = root.querySelector('.film-detail');
  const duration = 6;
  let current = -1;
  let pending = null;
  const pad = n => String(n).padStart(2, '0');
  const indexOf = key => chapters.findIndex(([id]) => key === id);

  const buttons = chapters.map(([key, title], i) => {
    const label = pad(i + 1) + ' · ' + title;
    menu.add(new Option(label, key));
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', 'Play ' + label);
    const image = new Image(416, 234);
    image.alt = '';
    image.loading = 'lazy';
    image.src = './assets/cinema/' + key + '.webp?v=' + (key === 'site' ? '2' : 'c63d80b');
    const caption = document.createElement('span');
    caption.textContent = title;
    button.append(image, caption);
    button.addEventListener('click', () => select(i));
    strip.append(button);
    return button;
  });

  function describe(index) {
    if (index === current) return;
    const [key, name, kind, text] = chapters[index];
    current = index;
    root.querySelector('#film-position').textContent = pad(index + 1) + ' / ' + chapters.length;
    root.querySelector('#film-kind').textContent = kind;
    root.querySelector('#film-current').textContent = name;
    root.querySelector('#film-note').textContent = text;
    detail.href = (document.getElementById('project-' + key) ? '' : './index.html') + '#project-' + key;
    const tour = root.querySelector('#film-tour');
    const entry = document.querySelector('#project-' + key + ' [data-view-tour]');
    const tourKey = ['canna', 'health', 'adhd'].includes(key) ? key : entry?.dataset.viewTour;
    tour.hidden = !tourKey;
    if (tourKey) {
      tour.dataset.viewTour = tourKey;
      tour.href = (document.getElementById('software-tours') ? '' : './index.html') + '?tour=' + tourKey + '#software-tours';
    }
    menu.value = key;
    buttons.forEach((b, i) => {
      b.setAttribute('aria-current', String(i === index));
      b.tabIndex = i === index ? 0 : -1;
    });
    const item = buttons[index];
    const left = item.offsetLeft - (strip.clientWidth - item.offsetWidth) / 2;
    strip.scrollTo({left, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  }

  function select(i) {
    if (i < 0 || i >= chapters.length) return;
    describe(i);
    if (video.readyState === 0) {
      pending = i;
      video.removeAttribute('poster');
    } else {
      video.currentTime = i * duration;
    }
    video.play().catch(() => { /* Native controls remain available. */ });
  }

  video.addEventListener('loadedmetadata', () => {
    if (pending !== null) {
      video.currentTime = pending * duration;
      pending = null;
    }
  });
  video.addEventListener('timeupdate', () => {
    if (pending === null && !video.seeking) describe(Math.min(chapters.length - 1, Math.floor(video.currentTime / duration)));
  });
  const step = delta => select((current + delta + chapters.length) % chapters.length);
  root.querySelector('#film-prev').addEventListener('click', () => step(-1));
  root.querySelector('#film-next').addEventListener('click', () => step(1));
  menu.addEventListener('change', () => select(menu.selectedIndex));
  strip.addEventListener('keydown', event => {
    const next = {ArrowLeft: -1, ArrowRight: 1}[event.key];
    if (!next) return;
    event.preventDefault();
    step(next);
    buttons[current].focus({preventScroll:true});
  });

  document.querySelectorAll('[data-watch]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      select(indexOf(link.dataset.watch));
      event.preventDefault();
      history.replaceState(null, '', '#film');
      video.focus({preventScroll:true});
      video.scrollIntoView({ block: 'start', behavior: 'instant' });
    });
  });
  detail.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    video.pause();
    const target = document.getElementById(detail.hash.slice(1));
    if (!target || detail.pathname !== location.pathname) return;
    event.preventDefault();
    if (target.hidden) document.querySelector('.project-filters [data-filter="all"]').click();
    history.replaceState(null, '', detail.hash);
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start', behavior: 'instant' });
  });
  // Avoid silently advancing the film while the reader explores the rest of the page.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && !video.paused && !document.fullscreenElement) video.pause();
    }).observe(video);
  }
  root.querySelectorAll('[hidden]').forEach(node => { node.hidden = false; });
  describe(0);
})();
