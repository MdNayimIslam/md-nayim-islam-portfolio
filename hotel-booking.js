const rooms = [
  { name: 'City Double', capacity: 2, nightly: 65, feature: 'Double bed · City view' },
  { name: 'Garden Twin', capacity: 2, nightly: 74, feature: 'Two single beds · Garden view' },
  { name: 'Family Suite', capacity: 4, nightly: 118, feature: 'Two bedrooms · Separate lounge' }
];

const form = document.querySelector('#room-search');
const list = document.querySelector('#room-list');
const status = document.querySelector('#room-count');
const summary = document.querySelector('#booking-summary');
const money = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 });

function renderRooms() {
  const values = new FormData(form);
  const guests = Number(values.get('guests'));
  const nights = Number(values.get('nights'));
  const matches = rooms.filter((room) => room.capacity >= guests);
  list.replaceChildren();
  summary.hidden = true;
  status.textContent = matches.length + (matches.length === 1 ? ' room fits ' : ' rooms fit ') + guests + (guests === 1 ? ' guest.' : ' guests.');

  matches.forEach((room) => {
    const card = document.createElement('article');
    const heading = document.createElement('h3');
    const info = document.createElement('p');
    const choice = document.createElement('button');
    heading.textContent = room.name;
    info.textContent = room.feature + ' · ' + money.format(room.nightly) + ' per night';
    choice.type = 'button';
    choice.className = 'pill';
    choice.textContent = 'Estimate stay';
    choice.setAttribute('aria-label', 'Estimate stay: ' + room.name);
    choice.addEventListener('click', () => {
      summary.hidden = false;
      summary.textContent = 'Estimated stay: ' + room.name + ', ' + guests + (guests === 1 ? ' guest, ' : ' guests, ') + nights + (nights === 1 ? ' night, ' : ' nights, ') + money.format(room.nightly * nights) + ' total.';
    });
    card.append(heading, info, choice);
    list.append(card);
  });
}

form.addEventListener('change', renderRooms);
form.addEventListener('submit', (event) => {
  event.preventDefault();
  renderRooms();
});
renderRooms();
