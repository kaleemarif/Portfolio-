const menuButton = document.getElementById('menuButton');
const navLinks = document.getElementById('navLinks');
menuButton.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.about-grid, .skill-group, .project-card, .journey-item, .award-card').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

const galleries = {
  build: {
    title: 'Build with AI — 1st Rank',
    images: [
      ['assets/game-elons-mars-ascent.png', "Elon's Mars Ascent — space-themed obstacle game"],
      ['assets/game-prism-breaker.png', 'Prism Breaker — brick-breaker arcade game'],
      ['assets/game-neon-pacman.png', 'Pac-Man-style neon maze game'],
      ['assets/build-with-ai-prize.jpg', 'Receiving the Build with AI prize'],
      ['assets/build-with-ai-gift.jpg', 'Event prize package, book, stickers and badge']
    ]
  },
  mti: {
    title: 'AI Unlocked: From Curiosity to Creation — 2nd Winner',
    images: [
      ['assets/1000329006.jpg', 'Certificate — AI Unlocked: From Curiosity to Creation'],
      ['assets/mti-trophy-certificate.jpg', 'Trophy, certificate and event keepsakes'],
      ['assets/mti-award.jpg', 'Receiving the award at the workshop'],
      ['assets/mti-group.jpg', 'Workshop participants and organisers']
    ]
  }
};
const lightbox = document.getElementById('lightbox');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxGrid = document.getElementById('lightboxGrid');
function closeGallery() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
document.querySelectorAll('[data-gallery]').forEach(button => button.addEventListener('click', () => {
  const gallery = galleries[button.dataset.gallery];
  lightboxTitle.textContent = gallery.title;
  lightboxGrid.innerHTML = gallery.images.map(([src, caption]) => `<figure><img src="${src}" alt="${caption}" loading="lazy"><figcaption>${caption}</figcaption></figure>`).join('');
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}));
document.getElementById('lightboxClose').addEventListener('click', closeGallery);
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeGallery(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeGallery(); });
