const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');

if (menu && navigation) {
  menu.hidden = false;
  const setMenuOpen = (open) => {
    menu.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('open', open);
  };
  menu.addEventListener('click', () => setMenuOpen(menu.getAttribute('aria-expanded') === 'false'));
  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      menu.focus();
    }
  });
}

const videos = document.querySelectorAll('video');
videos.forEach((video) => {
  video.addEventListener('play', () => {
    videos.forEach((other) => {
      if (other !== video) other.pause();
    });
  });
});
