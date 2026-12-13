// Keep video files on demand. The strip loads only small posters.
(() => {
  const tours = [
    {"key": "reel", "title": "Software in motion", "source": "Showreel · 2:12 · Instrumental", "note": "Explore 41 chapters of software, client websites and research. Jump to a chapter or choose a full tour above.", "labels": [], "seconds": 132},
    {"key": "black", "title": "Blackhold", "source": "Vercel · Public interface", "note": "See how the same workspace adapts from a wide desktop to a tablet and a phone. The views show the empty console.", "labels": ["Desktop", "Tablet", "Mobile", "Mobile layout"], "seconds": 24},
    {"key": "ledger", "title": "LedgerLens", "source": "Local app · Sample invoices", "note": "Load three documents, then compare invoice INV-1048 with its extracted fields.", "labels": ["Upload", "Document status", "Invoice review"], "seconds": 17},
    {"key": "crm", "title": "CRM Pro", "source": "React interface · Sample data", "note": "Follow an enquiry from the overview to the lead pipeline and contact list.", "labels": ["Overview", "Activity", "Pipeline", "Contacts"], "seconds": 17},
    {"key": "canna", "title": "CannaRelief", "source": "Public site · Desktop and mobile", "note": "Explore the clinic homepage, compare fees and follow the four steps to the eligibility form.", "labels": ["Homepage", "Pricing", "Care pathway", "Eligibility"], "seconds": 24},
    {"key": "intake", "title": "CannaRelief Portal", "source": "Local front end · Sample profile", "note": "See the profile checklist and inspect the document and address forms in two separate sample states. No records were submitted.", "labels": ["Checklist", "Document form", "Address form"], "seconds": 13},
    {"key": "adhd", "title": "ADHD Diagnosis", "source": "Public site · Desktop and mobile", "note": "See how the site presents the assessment journey, compares fees and explains the adult service.", "labels": ["Homepage", "Three steps", "Fees", "Adult assessment"], "seconds": 24},
    {"key": "health", "title": "ADHD Health", "source": "Public site · Desktop and mobile", "note": "Follow the two routes for adults and children, then see the steps and follow-up options.", "labels": ["Homepage", "Booking options", "How it works", "Follow-up"], "seconds": 24},
    {"key": "portalos", "title": "Portal OS", "source": "React dashboard · Sample data", "note": "Review the appointment list and open the controls for rearranging the dashboard.", "labels": ["Appointments", "Layout settings", "Widget controls"], "seconds": 14},
    {"key": "clinic", "title": "ClinicFlow", "source": "Local front end · Sample records", "note": "Open the patient directory from the team overview and start a new record. No patient information was used.", "labels": ["Overview", "Directory", "New entry"], "seconds": 12},
    {"key": "split", "title": "Split Pay", "source": "Local pages · Example schedule", "note": "Compare the instalments for a £600 purchase and see how the payment process works.", "labels": ["Calculator", "Eligibility", "Instalments", "Payment steps"], "seconds": 17},
    {"key": "delta", "title": "Delta", "source": "Local web app", "note": "Start at the learning map, explore the lab catalogue and open the model reference.", "labels": ["Learning map", "Live labs", "Model settings"], "seconds": 12},
    {"key": "blue", "title": "Blue Eye", "source": "Archived emulator screens", "note": "Four original screens from the project presentation show the menu, image input, voice control and chatbot.", "labels": ["Home", "Image input", "Voice input", "Chatbot"], "seconds": 17},
    {"key": "hotel", "title": "NHotel", "source": "PHP home page · Sample rooms", "note": "Select arrival and departure dates and browse the room cards on the hotel homepage.", "labels": ["Home", "Stay dates", "Room cards"], "seconds": 14},
    {"key": "plab", "title": "PLAB Academy", "source": "Local web page", "note": "Browse the homepage and compare the course options for PLAB preparation and practical training.", "labels": ["Homepage", "Courses", "Workshops"], "seconds": 16},
    {"key": "od", "title": "Online Dermatologist", "source": "Local PHP template", "note": "Explore the consultation pricing template, from package comparison to the billing support links.", "labels": ["Introduction", "Fee comparison", "Support"], "seconds": 15},
    {"key": "grocery", "title": "Groco", "source": "PHP pages · Sample basket", "note": "Browse the product grid, inspect a three-item basket and open the checkout form.", "labels": ["Catalogue", "Basket", "Checkout"], "seconds": 11},
    {"key": "market", "title": "Market dashboard", "source": "Streamlit views · Simulated data", "note": "Read three local views of the dashboard using simulated records. The trading service was disconnected.", "labels": ["Overview", "History", "RSI chart"], "seconds": 14},
    {"key": "pilot", "title": "TradePilot AI", "source": "React module · Simulated data", "note": "Inspect the compounding settings, allocation controls and growth projection in an offline scenario.", "labels": ["Settings", "Allocation", "Projection"], "seconds": 15},
    {"key": "store", "title": "Janmaya Desktop", "source": "Local desktop pages", "note": "Inspect the store address form and the offline recovery screen as separate desktop views.", "labels": ["Store address", "Offline screen"], "seconds": 11},
    {"key": "music", "title": "Music player", "source": "Local UI · Silent recording", "note": "Watch the selected title change twice with the next-track control. This interface study uses the original project artwork.", "labels": ["Playlist", "Next track", "Title change"], "seconds": 15},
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
    ["store", "Janmaya Desktop", 67.5],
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
  const projectFor = key => key === 'pharma' ? '#pharma' : '#project-' + (key === 'intake' ? 'portal' : key);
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
  const buttons = tours.map(({key, title, seconds}, index) => {
    menu.add(new Option(number(index + 1) + ' · ' + title, key));
    const button = document.createElement('button');
    const image = new Image(240, 150);
    image.alt = '';
    image.loading = 'lazy';
    image.src = './assets/tours/' + key + '/cover.webp';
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
    player.poster = path + 'cover.webp';
    const compact = matchMedia('(max-width: 700px)').matches &&
      ['reel','black','canna','adhd','health'].includes(key);
    player.src = path + (compact ? 'mobile.mp4' : 'tour.mp4');
    player.setAttribute('aria-label', title + (key === 'reel' ? ' · Instrumental music' : ' · Silent tour'));
    player.querySelector('a').href = player.src;
    player.querySelector('a').textContent = 'Open ' + title;
    menu.selectedIndex = current;
    get('position').textContent = number(current + 1) + ' / ' + tours.length;
    get('kind').textContent = source;
    get('title').textContent = title;
    get('summary').textContent = note;
    get('file').href = path + 'tour.mp4';
    const isReel = key === 'reel';
    frames.hidden = isReel;
    get('seek').hidden = !isReel;
    if (isReel) showScene(0);
    else get('project').href = projectFor(key);
    Array.from(frames.children).forEach((link, i) => {
      link.hidden = !labels[i];
      if (link.hidden) return;
      link.href = path + (i + 1) + '.webp';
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
