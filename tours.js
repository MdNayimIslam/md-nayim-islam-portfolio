// Keep video files on demand. The strip loads only small posters.
(() => {
  const tours = [
    {"key": "crm", "title": "CRM Pro", "source": "React interface · Sample data", "note": "Follow an enquiry from the overview to the lead pipeline and contact list.", "labels": ["Overview", "Activity", "Pipeline", "Contacts"], "seconds": 16},
    {"key": "ledger", "title": "LedgerLens", "source": "Local app · Sample invoices", "note": "Load three documents, then compare invoice INV-1048 with its extracted fields.", "labels": ["Upload", "Document status", "Invoice review"], "seconds": 16},
    {"key": "intake", "title": "CannaRelief Portal", "source": "Local front end · Sample profile", "note": "See the profile checklist and inspect the document and address forms in two separate sample states. No records were submitted.", "labels": ["Checklist", "Document form", "Address form"], "seconds": 12},
    {"key": "portalos", "title": "Portal OS", "source": "React dashboard · Sample data", "note": "Review the appointment list and open the controls for rearranging the dashboard.", "labels": ["Appointments", "Layout settings", "Widget controls"], "seconds": 13},
    {"key": "split", "title": "Split Pay", "source": "Local pages · Example schedule", "note": "Compare the instalments for a £600 purchase and see how the payment process works.", "labels": ["Calculator", "Eligibility", "Instalments", "Payment steps"], "seconds": 16},
    {"key": "clinic", "title": "ClinicFlow", "source": "Local front end · Sample records", "note": "Open the patient directory from the team overview and start a new record. No patient information was used.", "labels": ["Overview", "Directory", "New entry"], "seconds": 11},
    {"key": "blue", "title": "Blue Eye", "source": "Archived emulator screens", "note": "Four original screens from the project presentation show the menu, image input, voice control and chatbot.", "labels": ["Home", "Image input", "Voice input", "Chatbot"], "seconds": 16},
    {"key": "delta", "title": "Delta", "source": "Local web app", "note": "Start at the learning map, explore the lab catalogue and open the model reference.", "labels": ["Learning map", "Live labs", "Model settings"], "seconds": 11},
    {"key": "hotel", "title": "NHotel", "source": "PHP home page · Sample rooms", "note": "Select arrival and departure dates and browse the room cards on the hotel homepage.", "labels": ["Home", "Stay dates", "Room cards"], "seconds": 13},
    {"key": "pilot", "title": "TradePilot AI", "source": "React module · Simulated data", "note": "Inspect the compounding settings, allocation controls and growth projection in an offline scenario.", "labels": ["Settings", "Allocation", "Projection"], "seconds": 15},
    {"key": "grocery", "title": "Groco", "source": "PHP pages · Sample basket", "note": "Browse the product grid, inspect a three-item basket and open the checkout form.", "labels": ["Catalogue", "Basket", "Checkout"], "seconds": 10},
    {"key": "plab", "title": "PLAB Academy", "source": "Local web page", "note": "Browse the homepage and compare the course options for PLAB preparation and practical training.", "labels": ["Homepage", "Courses", "Workshops"], "seconds": 15},
    {"key": "od", "title": "Online Dermatologist", "source": "Local PHP template", "note": "Explore the consultation pricing template, from package comparison to the billing support links.", "labels": ["Introduction", "Fee comparison", "Support"], "seconds": 14},
    {"key": "canna", "title": "CannaRelief", "source": "Standalone site", "note": "Move from the homepage and eligibility link to the booking and patient support sections.", "labels": ["Homepage", "Booking", "Support"], "seconds": 15},
    {"key": "market", "title": "Market dashboard", "source": "Streamlit views · Simulated data", "note": "Read three local views of the dashboard using simulated records. The trading service was disconnected.", "labels": ["Overview", "History", "RSI chart"], "seconds": 13},
    {"key": "calc", "title": "Calculator", "source": "Original Java app", "note": "See the calculator handle 84 divided by 7, from the first button presses to the result.", "labels": ["Enter 84", "Divide by 7", "Result"], "seconds": 13},
    {"key": "music", "title": "Music player", "source": "Local UI · Silent recording", "note": "Watch the selected title change twice with the next-track control. This interface study uses the original project artwork.", "labels": ["Playlist", "Next track", "Title change"], "seconds": 14},
    {"key": "store", "title": "Janmaya Desktop", "source": "Local desktop pages", "note": "Inspect the store address form and the offline recovery screen as separate desktop views.", "labels": ["Store address", "Offline screen"], "seconds": 10},
    {"key": "lcs", "title": "Sequences & sorting", "source": "C++ · Terminal output", "note": "The common subsequence has length four. The sorting program then groups ten entries into zeros, ones and twos.", "labels": ["Subsequence", "Three-way sort"], "seconds": 9},
    {"key": "cpu", "title": "CPU scheduling", "source": "C · Terminal output", "note": "Compare the waiting times for two sets of processes under first-come, first-served scheduling.", "labels": ["Four processes", "Three processes"], "seconds": 9},
    {"key": "pattern", "title": "Programming challenges", "source": "C++ · Terminal output", "note": "Three program runs show a butterfly pattern, the Watermelon decision and a sequence sorted before printing its original order.", "labels": ["Butterfly", "Watermelon", "BEE 1042"], "seconds": 13},
    {"key": "roots", "title": "Numerical methods", "source": "C++ · Terminal output", "note": "Read all three Newton iterations, then follow a Fibonacci program through twelve terms.", "labels": ["Newton iterations", "Fibonacci"], "seconds": 9}
  ];
  const root = document.getElementById('software-tours');
  if (!root) return;
  const get = id => root.querySelector('#tour-' + id);
  const menu = get('menu'), strip = get('strip'), player = get('player');
  const frames = root.querySelector('.tour-frames');
  const number = value => String(value).padStart(2, '0');
  let current = -1;
  const buttons = tours.map(({key, title, seconds}, index) => {
    menu.add(new Option(number(index + 1) + ' · ' + title, key));
    const button = document.createElement('button');
    const image = new Image(240, 150);
    image.alt = '';
    image.loading = 'lazy';
    image.src = './assets/tours/' + key + '/cover.webp';
    const caption = document.createElement('span');
    caption.textContent = title + ' · 0:' + number(seconds);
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
    player.src = path + 'tour.mp4';
    player.setAttribute('aria-label', title + ' · silent tour');
    player.querySelector('a').href = player.src;
    player.querySelector('a').textContent = 'Open ' + title;
    menu.selectedIndex = current;
    get('position').textContent = number(current + 1) + ' / ' + tours.length;
    get('kind').textContent = source;
    get('title').textContent = title;
    get('summary').textContent = note;
    get('file').href = player.src;
    get('project').href = '#project-' + (key === 'intake' ? 'portal' : key);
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
