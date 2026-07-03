// ══════════════════════════════════════════════════════════════
// LOADER — F1 RACE START SEQUENCE
// ══════════════════════════════════════════════════════════════
(function () {
  const loaderEl   = document.getElementById('loader');
  const lights     = [0,1,2,3,4].map(i => document.getElementById('ll' + i));
  const lightsSub  = document.getElementById('ld-lights-sub');
  const car        = document.getElementById('ld-car');
  const carBlur    = document.getElementById('ld-car-blur');
  const gapVal     = document.getElementById('ld-gap');
  const lapTime    = document.getElementById('ld-lap-time');
  const s1El       = document.getElementById('ls1');
  const s2El       = document.getElementById('ls2');
  const s3El       = document.getElementById('ls3');
  const streaksEl  = document.getElementById('ld-streaks');

  // ── Generate speed streaks
  for (let i = 0; i < 18; i++) {
    const s = document.createElement('div');
    s.className = 'ld-streak';
    s.style.top     = (Math.random() * 100) + '%';
    s.style.width   = (80 + Math.random() * 200) + 'px';
    s.style.opacity = (0.05 + Math.random() * 0.2).toString();
    s.style.animationDuration  = (1.2 + Math.random() * 2) + 's';
    s.style.animationDelay     = (Math.random() * 3) + 's';
    streaksEl.appendChild(s);
  }

  // ── Fake lap timer
  let ms = 0;
  let timerRunning = false;
  const timerInterval = setInterval(() => {
    if (!timerRunning) return;
    ms += 37;
    const mins  = Math.floor(ms / 60000);
    const secs  = Math.floor((ms % 60000) / 1000);
    const milli = ms % 1000;
    lapTime.textContent =
      mins + ':' +
      String(secs).padStart(2, '0') + '.' +
      String(milli).padStart(3, '0');
  }, 37);

  // ── SEQUENCE
  // t=0    : all 5 lights come on one by one
  // t=2.5s : lights-out (all off) + car launches
  // t=2.8s : sector times start appearing
  // t=4.2s : car exits right, gap shows "P1"
  // t=4.8s : loader fades out

  // Light on sequence
  lights.forEach((light, i) => {
    setTimeout(() => {
      light.classList.add('on');
    }, 300 + i * 400);
  });

  // After all lights on — brief hold
  setTimeout(() => {
    lightsSub.textContent = 'LIGHTS OUT AND AWAY WE GO!';
    lightsSub.style.color = '#e10600';
  }, 300 + 5 * 400 + 200);

  // Lights out — flash green then off
  setTimeout(() => {
    lights.forEach(l => {
      l.classList.remove('on');
      l.classList.add('go');
    });
    lightsSub.textContent = 'LIGHTS OUT AND AWAY WE GO!';
    lightsSub.style.color = '#00d26a';
    timerRunning = true;

    // Remove green after brief flash, then launch car
    setTimeout(() => {
      lights.forEach(l => l.classList.remove('go'));
      if (car) {
        car.style.transition = 'left 1.6s cubic-bezier(0.4,0,0.1,1)';
        car.style.left = '110%';
        carBlur.style.transition = 'left 1.6s cubic-bezier(0.4,0,0.1,1), opacity 0.3s';
        carBlur.style.left    = '110%';
        carBlur.style.opacity = '1';
      }
    }, 350);
  }, 300 + 5 * 400 + 700);

  // Sector 1 time
  setTimeout(() => {
    if (s1El) { s1El.textContent = '0:28.441'; s1El.classList.add('purple'); }
    if (gapVal) gapVal.textContent = 'P1 LEADER';
  }, 300 + 5 * 400 + 700 + 800);

  // Sector 2 time
  setTimeout(() => {
    if (s2El) { s2El.textContent = '0:31.203'; s2El.classList.add('green'); }
  }, 300 + 5 * 400 + 700 + 1300);

  // Sector 3 + finish
  setTimeout(() => {
    if (s3El) { s3El.textContent = '0:29.762'; s3El.classList.add('purple'); }
    timerRunning = false;
    lapTime.style.color = '#e040fb';
  }, 300 + 5 * 400 + 700 + 1800);

  // Fade out
  const TOTAL = 300 + 5 * 400 + 700 + 2400;
  setTimeout(() => {
    clearInterval(timerInterval);
    loaderEl.classList.add('hidden');
  }, TOTAL);

  window.addEventListener('load', () => {
    // If page loads faster than sequence, wait for sequence anyway
  });
})();

// ── CUSTOM CURSOR
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
});

(function animateRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animateRing);
})();

function setCursorLarge() {
  cursor.style.width  = '18px';
  cursor.style.height = '18px';
  ring.style.width    = '50px';
  ring.style.height   = '50px';
  ring.style.opacity  = '0.7';
}
function setCursorNormal() {
  cursor.style.width  = '8px';
  cursor.style.height = '8px';
  ring.style.width    = '32px';
  ring.style.height   = '32px';
  ring.style.opacity  = '1';
}
document.querySelectorAll('a, button, .project-card, .skill-item, .hero-role-card, .hero-stat').forEach(el => {
  el.addEventListener('mouseenter', setCursorLarge);
  el.addEventListener('mouseleave', setCursorNormal);
});

// ── NAVBAR SCROLL
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ── SCROLL REVEAL
const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const siblings = [...entry.target.parentElement.children].filter(c =>
      c.classList.contains('reveal') ||
      c.classList.contains('reveal-left') ||
      c.classList.contains('reveal-right')
    );
    setTimeout(() => entry.target.classList.add('visible'), siblings.indexOf(entry.target) * 80);
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
reveals.forEach(el => revealObserver.observe(el));

// ── PARALLAX HERO GLOW
window.addEventListener('scroll', () => {
  const g = document.querySelector('.hero-glow-red');
  if (g) g.style.transform = `translateY(${window.scrollY * 0.15}px)`;
}, { passive: true });

// ── LANGUAGE BAR ANIMATION
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.querySelectorAll('.lang-bar-fill').forEach((bar, i) => {
      setTimeout(() => { bar.style.width = bar.getAttribute('data-pct') + '%'; }, i * 140);
    });
    barObserver.unobserve(entry.target);
  });
}, { threshold: 0.3 });
document.querySelectorAll('.lang-bars').forEach(el => barObserver.observe(el));

// ── ACTIVE NAV
const sections   = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? '#f0f0f0' : '';
  });
}, { passive: true });

// ══════════════════════════════════════════════════════════════
// LIGHTBOX — data-driven, works for any number of projects
// ══════════════════════════════════════════════════════════════
const lightbox   = document.getElementById('lightbox');
const lbImg      = document.getElementById('lb-img');
const lbCounter  = document.getElementById('lb-counter');
const lbTitle    = document.getElementById('lb-project-title');
const lbThumbsEl = document.getElementById('lb-thumbs');
const lbClose    = document.getElementById('lb-close');
const lbPrev     = document.getElementById('lb-prev');
const lbNext     = document.getElementById('lb-next');

let lbImages = [];
let lbIdx    = 0;

function buildThumbs() {
  lbThumbsEl.innerHTML = '';
  lbImages.forEach((src, i) => {
    const t    = document.createElement('img');
    t.className = 'lb-thumb' + (i === lbIdx ? ' active' : '');
    t.src       = src;
    t.alt       = '';
    t.loading   = 'lazy';
    t.addEventListener('click', () => lbGoTo(i));
    lbThumbsEl.appendChild(t);
  });
}

function scrollThumbIntoView(idx) {
  const thumbs = lbThumbsEl.querySelectorAll('.lb-thumb');
  if (thumbs[idx]) thumbs[idx].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
}

function updateThumbs(idx) {
  lbThumbsEl.querySelectorAll('.lb-thumb').forEach((t, i) => t.classList.toggle('active', i === idx));
  scrollThumbIntoView(idx);
}

function lbGoTo(idx) {
  if (idx < 0)               idx = lbImages.length - 1;
  if (idx >= lbImages.length) idx = 0;
  lbIdx = idx;
  lbImg.classList.add('switching');
  setTimeout(() => {
    lbImg.src = lbImages[lbIdx];
    lbImg.classList.remove('switching');
  }, 120);
  lbCounter.textContent = (lbIdx + 1) + ' / ' + lbImages.length;
  updateThumbs(lbIdx);
}

function openLightbox(card, startIdx = 0) {
  lbImages = JSON.parse(card.getAttribute('data-images') || '[]');
  if (!lbImages.length) return;
  lbTitle.textContent = card.getAttribute('data-title') || 'Project';
  lbIdx = startIdx;
  lbImg.src = lbImages[lbIdx];
  lbCounter.textContent = (lbIdx + 1) + ' / ' + lbImages.length;
  buildThumbs();
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

document.querySelectorAll('.project-card[data-images]').forEach(card => {
  card.addEventListener('click', () => openLightbox(card, 0));
  card.addEventListener('mouseenter', setCursorLarge);
  card.addEventListener('mouseleave', setCursorNormal);
});

if (lbClose) lbClose.addEventListener('click', closeLightbox);
if (lbPrev)  lbPrev.addEventListener('click',  () => lbGoTo(lbIdx - 1));
if (lbNext)  lbNext.addEventListener('click',  () => lbGoTo(lbIdx + 1));

lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape')     closeLightbox();
  if (e.key === 'ArrowLeft')  lbGoTo(lbIdx - 1);
  if (e.key === 'ArrowRight') lbGoTo(lbIdx + 1);
});

let lbTouchX = 0;
lightbox.addEventListener('touchstart', e => { lbTouchX = e.changedTouches[0].clientX; }, { passive: true });
lightbox.addEventListener('touchend',   e => {
  const dx = e.changedTouches[0].clientX - lbTouchX;
  if (Math.abs(dx) > 40) lbGoTo(dx < 0 ? lbIdx + 1 : lbIdx - 1);
});
