const menuButton = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', isOpen);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const gallery = document.querySelector('.gallery');
document.querySelector('.gallery-next').addEventListener('click', () => {
  gallery.scrollBy({ left: gallery.clientWidth * 0.75, behavior: 'smooth' });
});
document.querySelector('.gallery-prev').addEventListener('click', () => {
  gallery.scrollBy({ left: gallery.clientWidth * -0.75, behavior: 'smooth' });
});

const revealItems = document.querySelectorAll('.timeline-item, .photo, .letter-card');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.animate(
        [{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 700, easing: 'ease-out', fill: 'both' }
      );
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealItems.forEach(item => observer.observe(item));

const music = document.querySelector('#backgroundMusic');
const musicToggle = document.querySelector('#musicToggle');
const musicStatus = document.querySelector('#musicStatus');
let musicStarted = false;

function updateMusicButton(isPlaying) {
  musicToggle.setAttribute('aria-pressed', String(isPlaying));
  musicToggle.setAttribute('aria-label', isPlaying ? 'Hentikan muzik latar' : 'Mainkan muzik latar');
  musicStatus.textContent = isPlaying ? 'Sedang dimainkan' : 'Tekan untuk bermain';
  musicToggle.classList.toggle('is-playing', isPlaying);
}

async function playMusic() {
  try {
    await music.play();
    musicStarted = true;
    updateMusicButton(true);
  } catch {
    updateMusicButton(false);
  }
}

musicToggle.addEventListener('click', () => {
  if (music.paused) {
    playMusic();
  } else {
    music.pause();
    updateMusicButton(false);
  }
});

document.addEventListener('pointerdown', () => {
  if (!musicStarted) playMusic();
}, { once: true });
