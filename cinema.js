(() => {
  // IDs also link film chapters to portfolio cards and case studies.
  const chapters = [
    ["ledger", "LedgerLens", "Local app", "LedgerLens read INV-1048 from the sample PDF, extracted USD 506.00 and marked it validated."],
    ["delta", "Delta", "Local app", "I opened the learning map and switched to the eight interactive labs. The atlas covers 42 chapters across six modules."],
    ["blue", "Blue Eye", "Project report", "The original emulator screens show the menu and chat. A separate local check with a blank input returned three image model outputs. It only checks that inference runs."],
    ["split", "Split Pay", "Local calculation", "I split £100 across three months. February ends on the 28th and the schedule returns to the 31st in March."],
    ["canna", "CannaRelief", "Local site", "I opened the standalone clinic site and checked how the portal converts a UK phone number to local format using a fictional number."],
    ["models", "Six classifiers", "Local reanalysis", "I found 82 row IDs in both sets. I kept identical feature rows together and oversampled only within training. Balanced accuracy ranged from 46.6% to 50.9% on one holdout."],
    ["store", "Janmaya", "Project film + local calculation", "These are frames from the ordering film. I ran the mobile formatting code with 12,345,675 poisha and checked both English and Bangla digits."],
    ["hotel", "Room booking", "Archive + local PHP", "The original screens show the booking flow. I ran the validation branch with arrival and departure both on 10 February 2027. It rejected the dates before querying availability."],
    ["mortality", "Global mortality", "Report figures", "My maps and trend charts show how deaths from venomous animal contact vary between countries and regions over time."],
    ["clinic", "ClinicFlow", "Local interface + PHP", "I loaded the sign-in page offline and ran the CSV reader separately with two sample service rows. It parsed Intake and Review with their respective counts of 8 and 5."],
    ["portal", "Clinic portal", "Workflow diagram", "I rendered the portal design system locally and checked how the clinic theme builds its dashboard URL. This diagram shows the three main roles."],
    ["portalos", "Portal OS", "Local calculation", "With 15 of 30 days left, the original billing function returned a 1,000-unit credit and a 2,500-unit charge. All figures are in minor currency units."],
    ["crm", "CRM Pro", "Local calculation", "I checked the business-hours function at four points. With a 09:00 to 17:00 shift it includes opening time and excludes closing time."],
    ["edu", "UK University Education", "Work process", "I handled intake messages on email, WhatsApp and Facebook, checked CRM records, investigated communication issues and documented next steps."],
    ["adhd", "ADHD Diagnosis", "Local PHP template", "I rendered the pricing component with local URL helpers. Separate cards organise services and route visitors to the relevant booking pages."],
    ["health", "ADHD Health", "Local PHP function", "I read the two question sets from the WordPress component. The adult and child versions each returned 11 core items."],
    ["od", "Online Dermatologist", "Local PHP functions", "I ran three inputs through the theme’s invoice rule and inspected appointment labels in the companion plugin. Paid and refunded both returned true."],
    ["plab", "PLAB Academy", "Interface overview", "I opened the course front end locally and traced the main navigation. This is a map of the learning flow."],
    ["grocery", "Grocery storefront", "Template detail", "I rendered the category section with its original product imagery. The diagram groups the four browsing options without connecting to a customer database."],
    ["vocab", "Vocabulary growth", "Report figure", "I tracked how the number of distinct words grows as more words are read. This is the original plot from my analysis."],
    ["hpc", "Parallel rendering", "Reported benchmark", "In the four-node run, increasing from 40 to 160 threads reduced runtime by 26.60 seconds. The chart uses the two measured endpoints."],
    ["lang", "Text complexity", "Research method", "I compared translations of the same material and examined how language features affect readability estimates."],
    ["query", "Data queries", "Research method", "I examined how a population or GDP question becomes a filter or a sort, then reviewed the generated Python operations."],
    ["excel", "Campaign reporting", "Workbook structure", "I built an Excel reporting exercise using synthetic data. The diagram shows the measures I used across Google, Meta and TikTok."],
    ["market", "Market dashboards", "Local calculation", "I passed the same five synthetic values through both Python versions. Both measured a fall from 105 to 98 and a final value of 101."],
    ["pilot", "TradePilot AI", "Local calculation", "I passed a three-loss streak to the risk module with its limit set to three. It paused compounding and reserved the five sample units. No order was placed."],
    ["black", "Blackhold", "Architecture overview", "My design separates local input, read-only review and the resulting report. This is a workflow diagram of the defensive workspace."],
    ["fitness", "Healthy Life", "Code walkthrough", "The Flutter source lists three difficulty levels. Each leads into the workout flow with an embedded video player."],
    ["friend", "Friend AI", "Local function", "I captured the afternoon branch of the Python greeting function with a text output in place of the speech engine. No microphone was used."],
    ["calc", "Desktop calculator", "Local Java method", "I compiled the Swing project and ran its arithmetic method with 17 and 5. Integer division returns 3 and the remainder is 2."],
    ["game", "2D platformer", "Code walkthrough", "This motion study follows the Unity code. Horizontal input moves the player, the jump adds 1.5 units and the camera keeps a fixed offset."],
    ["music", "Music player", "Local interface", "I triggered the next-track control in the local browser. The selected track changed to Cielo by Huma-Huma. Audio files were excluded."],
    ["pixels", "Line drawing", "Local coordinate trace", "I ran the DDA and Bresenham loops without a graphics window. The animation plots their coordinate traces up to the chosen endpoint of (16, 7)."],
    ["lcs", "Sequences and sorting", "Local C++ run", "The program reconstructed BDAB from ABCBDAB and BDCABA. I also ran the three-way sort on ten values, which grouped three zeros, three ones and four twos."],
    ["roots", "Numerical methods", "Local C++ run", "I ran three Newton–Raphson iterations for x sin(x) + cos(x), starting at 3.1416. My separate Fibonacci exercise printed 12 terms ending at 89."],
    ["cpu", "CPU scheduling", "Local C and 8086 runs", "With four processes and no idle gap, first-come, first-served returned waits of 0, 3, 4 and 3. I also ran an assembly loop that prints the alphabet five letters per line."],
    ["pattern", "Programming challenges", "Local C++ runs", "This grid follows my butterfly program at size 8. I also checked that 8 splits into two positive even parts and that the sorting exercise returned −2, 3, 9."],
    ["site", "This portfolio", "Local site", "I built a filterable project library and linked each chapter to its project. The screen shows the homepage before I added this film."]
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
    image.src = './assets/cinema/' + key + '.webp';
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
    detail.href = '#project-' + key;
    const tour = root.querySelector('#film-tour');
    const entry = document.querySelector('#project-' + key + ' [data-view-tour]');
    const tourKey = key === 'canna' ? 'canna' : entry?.dataset.viewTour;
    tour.hidden = !tourKey;
    if (tourKey) {
      tour.dataset.viewTour = tourKey;
      tour.href = '?tour=' + tourKey + '#software-tours';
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
    event.preventDefault();
    video.pause();
    const target = document.getElementById(detail.hash.slice(1));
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
