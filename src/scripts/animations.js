import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

// ---- Loader ----
export function initLoader() {
  const loader = document.getElementById('loader');
  const counter = document.querySelector('.loader-counter');
  const bar = document.querySelector('.loader-bar');

  if (!loader || !counter || !bar) return;

  const isReturn = sessionStorage.getItem('visited');
  const duration = isReturn ? 0.8 : 2.2;

  let count = 0;
  const target = 100;
  const startTime = performance.now();

  function updateCounter(timestamp) {
    const elapsed = (timestamp - startTime) / 1000;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    count = Math.round(eased * target);

    counter.textContent = count;
    bar.style.width = count + '%';

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    } else {
      counter.textContent = '100';
      bar.style.width = '100%';
      setTimeout(hideLoader, 200);
    }
  }

  requestAnimationFrame(updateCounter);

  function hideLoader() {
    gsap.to(loader, {
      opacity: 0,
      duration: 0.7,
      ease: 'power2.inOut',
      onComplete: () => {
        loader.style.display = 'none';
        document.body.style.overflow = '';
        sessionStorage.setItem('visited', 'true');
        initHeroAnimation();
      }
    });
  }
}

// ---- Hero animation ----
export function initHeroAnimation() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  hero.classList.add('loaded');

  const titleEl = document.querySelector('.hero-title');
  if (titleEl) {
    const split = new SplitType(titleEl, { types: 'lines' });

    gsap.from(split.lines, {
      y: '110%',
      opacity: 0,
      duration: 1.1,
      stagger: 0.1,
      ease: 'power4.out',
      delay: 0.1,
    });
  }

  gsap.from('.hero-tag', {
    opacity: 0,
    y: 20,
    duration: 0.8,
    ease: 'power3.out',
    delay: 0.3,
  });

  gsap.from('.hero-service', {
    opacity: 0,
    y: 20,
    duration: 0.8,
    ease: 'power3.out',
    delay: 0.55,
  });

  gsap.from('.hero-cta', {
    opacity: 0,
    y: 20,
    duration: 0.8,
    ease: 'power3.out',
    delay: 0.7,
  });

  // Parallax on hero bg
  gsap.to('.hero-bg img', {
    yPercent: 25,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    }
  });
}

// ---- Scroll Animations ----
export function initScrollAnimations() {
  // Programs cards
  gsap.from('.program-card', {
    opacity: 0,
    y: 60,
    duration: 0.9,
    stagger: 0.15,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.programs-grid',
      start: 'top 80%',
    }
  });

  // Programs header
  animateHeading('.programs-header .section-title');

  // About section
  gsap.from('.about-img-wrap', {
    opacity: 0,
    x: -50,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.about-inner',
      start: 'top 75%',
    }
  });

  gsap.from('.about-text', {
    opacity: 0,
    x: 50,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.about-inner',
      start: 'top 75%',
    }
  });

  // Pastor
  gsap.from('.pastor-img-wrap', {
    opacity: 0,
    x: -60,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.pastor-inner',
      start: 'top 75%',
    }
  });

  gsap.from('.pastor-text', {
    opacity: 0,
    x: 60,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.pastor-inner',
      start: 'top 75%',
    }
  });

  // Service strip items
  gsap.from('.service-item', {
    opacity: 0,
    y: 30,
    duration: 0.7,
    stagger: 0.12,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.service-strip-inner',
      start: 'top 80%',
    }
  });

  // Connect banner
  animateHeading('.connect-banner-title');

  // Footer
  gsap.from('.footer-brand, .footer-col', {
    opacity: 0,
    y: 30,
    duration: 0.8,
    stagger: 0.1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.footer-top',
      start: 'top 85%',
    }
  });

  // Instagram grid
  gsap.from('.ig-item', {
    opacity: 0,
    scale: 0.95,
    duration: 0.6,
    stagger: 0.04,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.instagram-grid',
      start: 'top 85%',
    }
  });

  // Generic reveal elements
  document.querySelectorAll('.reveal').forEach(el => {
    gsap.from(el, {
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
      }
    });
  });
}

function animateHeading(selector) {
  const el = document.querySelector(selector);
  if (!el) return;
  const split = new SplitType(el, { types: 'lines' });
  gsap.from(split.lines, {
    y: '110%',
    opacity: 0,
    duration: 0.9,
    stagger: 0.1,
    ease: 'power4.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 85%',
    }
  });
}

// ---- Navbar ----
export function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  ScrollTrigger.create({
    start: 'top -80',
    onUpdate: (self) => {
      if (self.progress > 0) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  });
}

// ---- Mobile Menu ----
export function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-menu a');

  if (!hamburger || !mobileMenu) return;

  let isOpen = false;

  hamburger.addEventListener('click', () => {
    isOpen = !isOpen;
    mobileMenu.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';

    // Animate hamburger to X
    const spans = hamburger.querySelectorAll('span');
    if (isOpen) {
      gsap.to(spans[0], { rotation: 45, y: 6.5, duration: 0.3 });
      gsap.to(spans[1], { opacity: 0, duration: 0.2 });
      gsap.to(spans[2], { rotation: -45, y: -6.5, duration: 0.3 });
    } else {
      gsap.to(spans[0], { rotation: 0, y: 0, duration: 0.3 });
      gsap.to(spans[1], { opacity: 1, duration: 0.2 });
      gsap.to(spans[2], { rotation: 0, y: 0, duration: 0.3 });
    }
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      isOpen = false;
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// ---- Live Stream Detection ----
// Lê status do Sanity via /api/livestream — atualizado em tempo real pelo Studio
export async function initLiveStream() {
  try {
    const res = await fetch('/api/livestream');
    const { isLive, videoId } = await res.json();

    const liveBtn    = document.getElementById('liveBtn');
    const heroLive   = document.getElementById('heroLive');
    const heroContent = document.getElementById('heroContent');

    if (liveBtn) {
      if (isLive) {
        liveBtn.style.display = 'flex';
        liveBtn.classList.add('is-live');
        // also show in mobile menu
        document.querySelectorAll('#mobileMenu .btn-live').forEach(el => {
          el.style.display = 'flex';
          el.classList.add('is-live');
        });
      }
    }

    if (isLive && heroLive && heroContent) {
      const embedUrl = videoId
        ? `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=0&rel=0`
        : `https://www.youtube.com/embed/live_stream?channel=${
            document.querySelector('meta[name="yt-channel-id"]')?.getAttribute('content') ?? ''
          }&autoplay=1`;

      const iframe = document.getElementById('liveIframe');
      if (iframe) {
        iframe.src = embedUrl;
        heroLive.classList.add('active');
        heroContent.style.display = 'none';
      }
    }

    // Recheck a cada 60s nos domingos de manhã
    const now = new Date();
    const isSundayMorning = now.getDay() === 0 && now.getHours() >= 9 && now.getHours() <= 13;
    if (isSundayMorning) {
      setTimeout(initLiveStream, 60_000);
    }
  } catch (e) {
    console.warn('[livestream] Could not reach /api/livestream');
  }
}

// ---- Init all ----
export function init() {
  document.body.style.overflow = 'hidden'; // lock during loader
  initLoader();
  initNavbar();
  initMobileMenu();
  initLiveStream();

  // Scroll animations run after loader
  window.addEventListener('loaderDone', () => {
    initScrollAnimations();
  });

  // Also init scroll animations after a safe fallback
  setTimeout(() => {
    initScrollAnimations();
    ScrollTrigger.refresh();
  }, 3000);
}
