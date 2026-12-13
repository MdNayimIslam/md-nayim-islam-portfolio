// Keep video files on demand. The strip loads only small posters.
(() => {
  const tours = [
    {"key": "reel", "title": "Software in motion", "source": "Showreel · 2:12 · Instrumental", "note": "Explore 41 chapters of software, client websites and research. Jump to a chapter or choose a full tour above.", "labels": [], "seconds": 132},
    {"key": "black", "title": "Blackhold", "source": "Local install · Sample project", "note": "Run a security assessment on a sample project, read the findings, reassess with the fix, then see the history, remediation plan and mobile view.", "labels": ["New assessment", "Findings", "Reassess with the fix", "Remediation"], "seconds": 69},
    {"key": "store", "title": "Janmaya Commerce", "source": "Local install · Demo catalogue", "note": "Shop the bilingual storefront and add a saree to the cart, then run the store: dashboard, orders, stock, themes and the AI assistant. No payment was taken.", "labels": ["Storefront", "Product page", "Business dashboard", "AI business assistant"], "seconds": 112},
    {"key": "ledger", "title": "LedgerLens", "source": "Local install · Sample invoices", "note": "Process a batch of fictional invoices, reconcile it, correct a total from 250 to 264 and read text from scanned documents.", "labels": ["Process a batch", "Reconciliation", "Correct the total", "OCR on scans"], "seconds": 103},
    {"key": "crm", "title": "CRM Pro", "source": "Local install · Sample leads", "note": "Sign in, add a lead and move it through the pipeline, then open contacts, conversations, campaigns and analytics.", "labels": ["Overview", "Lead pipeline", "Contacts", "Analytics"], "seconds": 69},
    {"key": "pilot", "title": "TradePilot AI", "source": "Local install · Simulated data", "note": "Run bots, backtest, build a strategy, set risk limits and paper trade, all with simulated market data.", "labels": ["Dashboard", "Backtesting", "Risk control centre", "Paper trading"], "seconds": 66},
    {"key": "portalos", "title": "Portal OS", "source": "Local install · Sample clinic", "note": "Create a clinic, add a service and a patient, then use the calendar, clinical notes, stock, reports and automations.", "labels": ["Clinic overview", "Add a patient", "Calendar", "Clinical notes"], "seconds": 65},
    {"key": "clinic", "title": "ClinicFlow", "source": "Local install · Sample patients", "note": "Add a patient, book an appointment, write treatment notes and raise an invoice in this clinic management system.", "labels": ["Clinic overview", "Patient record", "Calendar", "Invoices and payments"], "seconds": 71},
    {"key": "split", "title": "Split Pay", "source": "Local install · Test mode", "note": "See the public pages, then the admin side: partner clinics, the risk policy, launch checks and the audit log. No payment was taken.", "labels": ["Public website", "How it works", "Admin overview", "Risk policy"], "seconds": 59},
    {"key": "canna", "title": "CannaRelief", "source": "Live public website", "note": "A tour of cannarelief.co.uk: how it works, conditions, pricing, clinic transfer, the eligibility check and FAQs. No form was submitted.", "labels": ["Homepage", "How it works", "Pricing", "Eligibility check"], "seconds": 89},
    {"key": "intake", "title": "CannaRelief Portal", "source": "Local install · Sample patient", "note": "Check suitability, sign in with a code, complete the profile and forms, then see the lead record the team receives. Emails stayed in a local log.", "labels": ["Suitability check", "Patient profile", "Clinical suitability form", "Leads for the team"], "seconds": 81},
    {"key": "adhd", "title": "ADHD Diagnosis", "source": "Live public website", "note": "A tour of adhddiagnosis.co.uk: adult and child assessments, titration, prices and the booking page. Nothing was booked.", "labels": ["Homepage", "Adult assessment", "Pricing", "Booking"], "seconds": 77},
    {"key": "health", "title": "ADHD Health", "source": "Live public website", "note": "A tour of adhdhealth.co.uk: adult and child routes, treatment, how it works, fees and online booking. Nothing was booked.", "labels": ["Homepage", "Adults", "Fees", "Book online"], "seconds": 80},
    {"key": "booking", "title": "ADHD Health Booking", "source": "Local install · Sample bookings", "note": "The ADHD Health booking plugin: a patient books a service, then the team manages the calendar, requests, phone bookings and emails. No payment was taken.", "labels": ["Choose a service", "Date and time", "Team dashboard", "Calendar"], "seconds": 69},
    {"key": "od", "title": "Online Dermatologist", "source": "Local install · WordPress theme", "note": "The theme running on a local WordPress: pricing, how it works, condition pages, FAQs and booking. No form was submitted.", "labels": ["Homepage", "Pricing", "Condition pages", "Book a consultation"], "seconds": 73},
    {"key": "fitness", "title": "Healthy Life", "source": "Local run · Flutter web build", "note": "The Healthy Life workout app built for the web: home, workout levels, featured courses and the workout video.", "labels": ["Launch", "Home", "Featured workouts", "Workout player"], "seconds": 32},
    {"key": "delta", "title": "Delta", "source": "Local run · Web app", "note": "A machine learning course app: the lifecycle map, chapters, live gradient descent and k-means labs, drills and search.", "labels": ["Lifecycle map", "Live lab: gradient descent", "Live lab: k-means", "Search everything"], "seconds": 80},
    {"key": "blue", "title": "Blue Eye", "source": "Archived emulator screens", "note": "Four original screens from the project presentation show the menu, image input, voice control and chatbot.", "labels": ["Home", "Image input", "Voice input", "Chatbot"], "seconds": 17},
    {"key": "hotel", "title": "NHotel", "source": "Local install · Fictional guests", "note": "Search rooms, sign in, book a stay and see it in My bookings, then manage bookings, rooms and guests in the admin panel. No payment was taken.", "labels": ["Homepage", "Room details", "Confirm booking", "Admin dashboard"], "seconds": 69},
    {"key": "plab", "title": "PLAB Academy", "source": "Local run · Front end", "note": "The PLAB 1 and PLAB 2 hubs, SimMan and life support courses, the event calendar and the student dashboard. Sign-in service not connected.", "labels": ["Homepage", "PLAB 1 hub", "SimMan training", "Student dashboard"], "seconds": 91},
    {"key": "grocery", "title": "Groco", "source": "Local install · Sample orders", "note": "A university project: add products to the cart, check out, see the order, then manage orders and messages as admin.", "labels": ["Homepage and categories", "Add to cart", "Checkout", "Admin panel"], "seconds": 79},
    {"key": "market", "title": "Market dashboard", "source": "Local run · Simulated prices", "note": "An RSI and moving-average trading monitor with presets and risk settings. Prices were simulated and no orders were placed.", "labels": ["Live overview", "RSI chart and bot status", "Strategy presets", "Risk settings"], "seconds": 50},
    {"key": "music", "title": "Music player", "source": "Local run · Static site", "note": "Play a song, skip to the next track, pick a song from the playlist, then seek and pause.", "labels": ["Playlist", "Play", "Pick a song", "Seek and pause"], "seconds": 41},
    {"key": "calc", "title": "Calculator", "source": "Original Java app", "note": "See the calculator handle 84 divided by 7, from the first button presses to the result.", "labels": ["Enter 84", "Divide by 7", "Result"], "seconds": 14},
    {"key": "lcs", "title": "Sequences & sorting", "source": "C++ · Terminal output", "note": "The common subsequence has length four. The sorting program then groups ten entries into zeros, ones and twos.", "labels": ["Subsequence", "Three-way sort"], "seconds": 10},
    {"key": "cpu", "title": "CPU scheduling", "source": "C · Terminal output", "note": "Compare the waiting times for two sets of processes under first-come, first-served scheduling.", "labels": ["Four processes", "Three processes"], "seconds": 10},
    {"key": "pattern", "title": "Programming challenges", "source": "C++ · Terminal output", "note": "Three program runs show a butterfly pattern, the Watermelon decision and a sequence sorted before printing its original order.", "labels": ["Butterfly", "Watermelon", "BEE 1042"], "seconds": 14},
    {"key": "roots", "title": "Numerical methods", "source": "C++ · Terminal output", "note": "Read all three Newton iterations, then follow a Fibonacci program through twelve terms.", "labels": ["Newton iterations", "Fibonacci"], "seconds": 10}
  ];
  const chapters = [
    ["black", "Blackhold", 4.5],
    ["ledger", "LedgerLens", 7.5],
    ["crm", "CRM Pro", 10.5],
    ["canna", "CannaRelief", 13.5],
    ["intake", "CannaRelief Portal", 16.5],
    ["adhd", "ADHD Diagnosis", 19.5],
    ["health", "ADHD Health", 22.5],
    ["portalos", "Portal OS", 25.5],
    ["clinic", "ClinicFlow", 28.5],
    ["split", "Split Pay", 31.5],
    ["delta", "Delta", 34.5],
    ["blue", "Blue Eye", 37.5],
    ["hotel", "NHotel", 40.5],
    ["plab", "PLAB Academy", 43.5],
    ["od", "Online Dermatologist", 46.5],
    ["mdc", "Manchester Dermatology Clinic", 49.5],
    ["maleclinic", "Male Clinic", 52.5],
    ["pharma", "Pharma Aesthetics", 55.5],
    ["grocery", "Groco", 58.5],
    ["market", "Market dashboard", 61.5],
    ["pilot", "TradePilot AI", 64.5],
    ["store", "Janmaya Commerce", 67.5],
    ["music", "Music player", 70.5],
    ["calc", "Calculator", 73.5],
    ["lcs", "Sequences & sorting", 76.5],
    ["cpu", "CPU scheduling", 79.5],
    ["pattern", "Programming challenges", 82.5],
    ["roots", "Numerical methods", 85.5],
    ["models", "Six classifiers", 88.5],
    ["mortality", "Global mortality", 91.5],
    ["vocab", "Vocabulary growth", 94.5],
    ["hpc", "Parallel rendering", 97.5],
    ["lang", "Text complexity", 100.5],
    ["query", "Data queries", 103.5],
    ["excel", "Campaign reporting", 106.5],
    ["fitness", "Healthy Life", 109.5],
    ["friend", "Friend AI", 112.5],
    ["game", "2D platformer", 115.5],
    ["pixels", "Line drawing", 118.5],
    ["edu", "UK University Education", 121.5],
    ["site", "This portfolio", 124.5]
  ];
  const root = document.getElementById('software-tours');
  if (!root) return;
  const get = id => root.querySelector('#tour-' + id);
  const menu = get('menu'), strip = get('strip'), player = get('player');
  const frames = root.querySelector('.tour-frames');
  const number = value => String(value).padStart(2, '0');
  const duration = s => Math.floor(s / 60) + ':' + number(Math.floor(s % 60));
  const scene = get('scene'), explore = get('explore');
  const projectFor = key => ({pharma: '#pharma', intake: '#project-portal', booking: '#project-health'})[key] || '#project-' + key;
  let current = -1, activeScene = -1;
  chapters.forEach(([key, title, at]) => scene.add(new Option(duration(Math.ceil(at)) + ' · ' + title, key)));
  function showScene(index) {
    const [key, title] = chapters[index];
    activeScene = scene.selectedIndex = index;
    get('project').href = projectFor(key);
    explore.hidden = !tours.some(tour => tour.key === key);
    explore.textContent = 'Full tour · ' + title;
  }
  player.addEventListener('timeupdate', () => {
    if (current !== 0 || document.activeElement === scene) return;
    const i = Math.max(0, chapters.findLastIndex(row => player.currentTime >= row[2]));
    if (i !== activeScene) showScene(i);
  });
  scene.addEventListener('change', () => {
    showScene(scene.selectedIndex);
    player.currentTime = chapters[activeScene][2] + 0.5;
    player.play().catch(() => {});
    player.focus({preventScroll:true});
  });
  explore.addEventListener('click', () => {
    select(tours.findIndex(tour => tour.key === scene.value));
    player.play().catch(() => {});
    player.focus({preventScroll:true});
  });
  player.addEventListener('play', () => document.getElementById('film')?.pause());
  document.getElementById('film')?.addEventListener('play', () => player.pause());
  document.addEventListener('click', event => {
    if (event.target.closest('a[data-media]')) player.pause();
  });
  const mediaVersion = "?v=a8d0a43";
  const buttons = tours.map(({key, title, seconds}, index) => {
    menu.add(new Option(number(index + 1) + ' · ' + title, key));
    const button = document.createElement('button');
    const image = new Image(240, 150);
    image.alt = '';
    image.loading = 'lazy';
    image.src = './assets/tours/' + key + '/cover.webp' + mediaVersion;
    const caption = document.createElement('span');
    caption.textContent = title + ' · ' + duration(seconds);
    button.type = 'button';
    button.append(image, caption);
    strip.append(button);
    button.addEventListener('click', () => select(index));
    return button;
  });

  function select(index, update = true) {
    current = (index + tours.length) % tours.length;
    const {key, title, source, note, labels} = tours[current];
    const path = './assets/tours/' + key + '/';
    player.pause();
    player.poster = path + 'cover.webp' + mediaVersion;
    const silent = ['blue','calc','lcs','cpu','pattern','roots'].includes(key);
    const compact = matchMedia('(max-width: 700px)').matches && !silent;
    player.src = path + (compact ? 'mobile.mp4' : 'tour.mp4') + mediaVersion;
    player.setAttribute('aria-label', title + (silent ? ' · Silent tour' : ' · Tour with music'));
    player.querySelector('a').href = player.src;
    player.querySelector('a').textContent = 'Open ' + title;
    menu.selectedIndex = current;
    get('position').textContent = number(current + 1) + ' / ' + tours.length;
    get('kind').textContent = source;
    get('title').textContent = title;
    get('summary').textContent = note;
    get('file').href = path + 'tour.mp4' + mediaVersion;
    const isReel = key === 'reel';
    frames.hidden = isReel;
    get('seek').hidden = !isReel;
    if (isReel) showScene(0);
    else get('project').href = projectFor(key);
    Array.from(frames.children).forEach((link, i) => {
      link.hidden = !labels[i];
      if (link.hidden) return;
      link.href = path + (i + 1) + '.webp' + mediaVersion;
      link.querySelector('img').src = link.href;
      link.querySelector('span').textContent = labels[i] + ' ↗';
      link.dataset.title = title + ' · ' + labels[i];
      link.dataset.brand = source;
      link.dataset.desc = note;
      link.setAttribute('aria-label', 'Enlarge ' + link.dataset.title);
    });
    buttons.forEach((button, i) => button.setAttribute('aria-current', String(i === current)));
    const active = buttons[current];
    strip.scrollLeft = active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2;
    if (update) {
      const url = new URL(location.href);
      url.searchParams.set('tour', key);
      url.hash = root.id;
      history.replaceState(null, '', url);
    }
  }

  get('prev').addEventListener('click', () => select(current - 1));
  get('next').addEventListener('click', () => select(current + 1));
  menu.addEventListener('change', () => select(menu.selectedIndex));
  strip.addEventListener('keydown', event => {
    const dir = {ArrowLeft:-1, ArrowRight:1}[event.key];
    if (!dir) return;
    event.preventDefault();
    select(buttons.indexOf(event.target.closest('button')) + dir);
    buttons[current].focus({preventScroll:true});
  });
  frames.addEventListener('click', () => player.pause());
  get('project').addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    player.pause();
    const target = document.querySelector(get('project').hash);
    if (target?.hidden) document.querySelector('.project-filters [data-filter="all"]').click();
  });
  document.querySelectorAll('[data-view-tour]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      document.getElementById('film')?.pause();
      select(tours.findIndex(tour => tour.key === link.dataset.viewTour));
      root.scrollIntoView({block:'start',behavior:'instant'});
      menu.focus({preventScroll:true});
      if (link.dataset.viewTour === 'reel') {
        player.scrollIntoView({block:'center', behavior:'instant'});
        player.play().catch(() => {});
      }
    });
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && !document.fullscreenElement) player.pause();
    }).observe(player);
  }
  menu.hidden = strip.hidden = frames.hidden = root.querySelector('.cinema-controls').hidden = false;
  const key = new URLSearchParams(location.search).get('tour');
  select(Math.max(0, tours.findIndex(t => t.key === key)), false);
})();
