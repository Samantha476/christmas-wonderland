/* =============================================================
   CHRISTMAS WONDERLAND 2026 — script.js
   Features:
   1.  Animated snowfall
   2.  Live countdown to 25 December 2026
   3.  Random Christmas wishes + Web Share API
   4.  Responsive navigation (hamburger menu)
   5.  Smooth scrolling & active nav highlighting
   6.  Gallery lightbox
   7.  Back-to-top button, scroll reveal, navbar state
   ============================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. Animated Snowfall ----------
     Lightweight DOM snowflakes with random size, speed and position.
     Kept small so it never slows the page down.                */
  function createSnowfall(container, count) {
    if (!container) return;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i++) {
      const flake = document.createElement('span');
      flake.className = 'snowflake';

      const size = Math.random() * 5 + 3;               // 3 – 8 px
      flake.style.width = `${size}px`;
      flake.style.height = `${size}px`;
      flake.style.left = `${Math.random() * 100}%`;      // horizontal position
      flake.style.animationDuration =
        `${Math.random() * 8 + 7}s, ${Math.random() * 4 + 4}s`; // fall, sway
      flake.style.animationDelay =
        `${Math.random() * -12}s`;                       // staggered start
      fragment.appendChild(flake);
    }
    container.appendChild(fragment);
  }

  createSnowfall(document.getElementById('snowfall'), 45);
  createSnowfall(document.getElementById('snowfallCountdown'), 25);

  /* ---------- 2. Christmas Countdown ----------
     Target: 25 December 2026, 00:00 local time.                */
  const targetDate = new Date(2026, 11, 25, 0, 0, 0).getTime();
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  const greetingEl = document.getElementById('christmasGreeting');

  const pad = (n) => String(n).padStart(2, '0');
  let countdownTimer = null;

  function updateCountdown() {
    const now = Date.now();
    const distance = targetDate - now;

    if (distance <= 0) {
      // Christmas has arrived — show the greeting instead of the timer
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      if (greetingEl) greetingEl.hidden = false;
      if (countdownTimer !== null) {
        clearInterval(countdownTimer);
        countdownTimer = null;
      }
      return;
    }

    daysEl.textContent = pad(Math.floor(distance / 86400000));
    hoursEl.textContent = pad(Math.floor((distance % 86400000) / 3600000));
    minutesEl.textContent = pad(Math.floor((distance % 3600000) / 60000));
    secondsEl.textContent = pad(Math.floor((distance % 60000) / 1000));
  }

  updateCountdown();
  if (targetDate > Date.now()) {
    countdownTimer = setInterval(updateCountdown, 1000);
  }

  /* ---------- 3. Random Christmas Wishes + Share ---------- */
  const wishes = [
    "May your Christmas sparkle with moments of love, laughter and goodwill.",
    "Wishing you a season filled with warm smiles, cozy nights and endless joy.",
    "May the magic of Christmas fill your home with peace and your heart with hope.",
    "Let kindness be your gift, generosity your habit and love your language this Christmas.",
    "May every snowflake bring a wish, every light a dream and every day a blessing.",
    "Wishing you good health, great happiness and a wonderful New Year ahead!",
    "May your Christmas be bright with laughter and your New Year bright with promise.",
    "Sharing is caring — may your table, your joy and your blessings always be full.",
    "May the spirit of Christmas wrap you in warmth and carry you through the year.",
    "Here's to love, peace and togetherness — Merry Christmas and happy holidays!"
  ];

  const wishTextEl = document.getElementById('wishText');
  const wishBtn = document.getElementById('wishBtn');
  const shareBtn = document.getElementById('shareBtn');
  let currentWish = wishes[0];

  function showRandomWish() {
    if (!wishTextEl) return;
    let next;
    do {
      next = wishes[Math.floor(Math.random() * wishes.length)];
    } while (next === currentWish && wishes.length > 1); // avoid repeats

    currentWish = next;
    wishTextEl.classList.add('changing');               // fade out
    setTimeout(() => {
      wishTextEl.textContent = currentWish;
      wishTextEl.classList.remove('changing');          // fade in
    }, 300);
  }

  if (wishBtn) wishBtn.addEventListener('click', showRandomWish);

  /* ---------- Toast helper ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimer;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3000);
  }

  /* ---------- Share (Web Share API with clipboard fallback) ---------- */
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const shareData = {
        title: 'Christmas Wonderland 2026',
        text: `"${currentWish}" — Merry Christmas from Christmas Wonderland 2026!`,
        url: window.location.href
      };

      if (navigator.share) {
        try {
          await navigator.share(shareData);
          showToast('Thank you for sharing the joy! 🎄');
        } catch (err) {
          if (err.name !== 'AbortError') copyFallback(shareData);
        }
      } else {
        copyFallback(shareData);
      }
    });
  }

  function copyFallback(data) {
    const message = `${data.text} ${data.url}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(message)
        .then(() => showToast('Wish copied to clipboard — paste and share! 📋'))
        .catch(() => showToast('Sharing is not supported in this browser.'));
    } else {
      showToast('Sharing is not supported in this browser.');
    }
  }

  /* ---------- 4. Responsive Navigation ---------- */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  function closeMenu() {
    navMenu.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close the menu after choosing a link
    navMenu.querySelectorAll('.nav-link').forEach(link =>
      link.addEventListener('click', closeMenu)
    );
  }

  /* ---------- 5. Navbar scroll state + active link ---------- */
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function onScroll() {
    // Solid navbar after scrolling past the hero top
    navbar.classList.toggle('scrolled', window.scrollY > 60);

    // Highlight the section currently in view
    let current = 'home';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 140) current = section.id;
    });
    navLinks.forEach(link =>
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`)
    );
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 6. Gallery Lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  function openLightbox(item) {
    const img = item.querySelector('img');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = item.dataset.title || img.alt;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => openLightbox(item));
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(item);
      }
    });
  });

  if (lightbox) {
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', e => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
    });
  }

  /* ---------- 7. Back-to-top button ---------- */
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- 8. Scroll reveal (respects reduced motion) ---------- */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  } else {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }

});
