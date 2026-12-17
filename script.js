// Royal Wedding Music Controller (from assets/musique.mp4)
const royalAudio = new Audio('assets/musique.mp4');
royalAudio.loop = true;
royalAudio.preload = 'auto';
let musicDesired = false;

(function initMusicControls() {
  const toggleBtn = document.getElementById('music-toggle');
  const label = toggleBtn ? toggleBtn.querySelector('.music-label') : null;

  function syncUI() {
    if (!toggleBtn) return;
    const playing = !royalAudio.paused;
    toggleBtn.classList.toggle('is-playing', playing);
    if (label) {
      label.textContent = playing ? 'Musique : On' : 'Musique : Off';
    }
  }

  window.startRoyalMusic = function () {
    musicDesired = true;
    if (toggleBtn) toggleBtn.hidden = false;
    royalAudio.play().then(syncUI).catch(syncUI);
  };

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      if (royalAudio.paused) {
        musicDesired = true;
        royalAudio.play().then(syncUI).catch(syncUI);
      } else {
        musicDesired = false;
        royalAudio.pause();
        syncUI();
      }
    });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      royalAudio.pause();
      syncUI();
    } else if (musicDesired) {
      royalAudio.play().then(syncUI).catch(syncUI);
    }
  });
})();

// Royal Envelope Unfold & Open Interaction
(function initRoyalEnvelope() {
  const gate = document.getElementById('envelope-gate');
  const envelope = document.getElementById('royal-envelope');
  const openBtn = document.getElementById('open-letter-btn');

  if (!gate || !envelope) return;

  let opened = false;

  function openInvitation() {
    if (opened) return;
    opened = true;

    if (typeof window.startRoyalMusic === 'function') {
      window.startRoyalMusic();
    }
    envelope.classList.add('is-opening');
    if (typeof window.triggerRoyalBurst === 'function') {
      window.triggerRoyalBurst();
    }

    setTimeout(() => {
      gate.classList.add('is-dismissed');
      document.body.classList.remove('envelope-locked');
      document.body.classList.add('hero-animate');
    }, 1150);
  }

  envelope.addEventListener('click', openInvitation);
  if (openBtn) {
    openBtn.addEventListener('click', openInvitation);
  }
  envelope.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openInvitation();
    }
  });
})();

// Countdown to December 19, 2026 at 19:00
(function initCountdown() {
  const targetDate = new Date('2026-12-19T19:00:00').getTime();
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-mins');
  const secsEl = document.getElementById('cd-secs');

  function pad(n) {
    return String(Math.max(0, n)).padStart(2, '0');
  }

  function update() {
    const now = Date.now();
    const diff = targetDate - now;

    if (diff <= 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minsEl.textContent = '00';
      secsEl.textContent = '00';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    daysEl.textContent = pad(days);
    hoursEl.textContent = pad(hours);
    minsEl.textContent = pad(mins);
    secsEl.textContent = pad(secs);
  }

  update();
  setInterval(update, 1000);
})();

// Scroll Reveal Observer with Stagger
(function initReveal() {
  const items = document.querySelectorAll('.reveal');
  items.forEach((el, idx) => {
    el.style.transitionDelay = `${(idx % 3) * 0.12}s`;
  });

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
})();

// Subtle 3D Royal Tilt on Portraits & Cards
(function initRoyalTilt() {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  const targets = document.querySelectorAll('.royal-portrait, .detail-card');

  targets.forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
})();

// Lightbox for Couple Portraits with Prev/Next Navigation
(function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeBtn = document.querySelector('.lightbox-close');
  const prevBtn = document.querySelector('.lightbox-prev');
  const nextBtn = document.querySelector('.lightbox-next');
  const cards = Array.from(document.querySelectorAll('[data-lightbox]'));
  let currentIndex = 0;

  function showAt(index) {
    if (!cards.length) return;
    currentIndex = (index + cards.length) % cards.length;
    lightboxImg.src = cards[currentIndex].getAttribute('data-lightbox');
    lightbox.hidden = false;
  }

  cards.forEach((card, idx) => {
    card.addEventListener('click', () => showAt(idx));
  });

  function close() {
    lightbox.hidden = true;
    lightboxImg.src = '';
  }

  closeBtn.addEventListener('click', close);
  if (prevBtn) prevBtn.addEventListener('click', () => showAt(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showAt(currentIndex + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });
  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') showAt(currentIndex - 1);
    if (e.key === 'ArrowRight') showAt(currentIndex + 1);
  });
})();

// Add to Calendar (.ics download)
(function initCalendar() {
  const btn = document.getElementById('add-calendar-btn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Henne Time Royal//Invitation//FR',
      'BEGIN:VEVENT',
      'UID:henne-time-20261219@kaolack',
      'DTSTAMP:20261212T120000Z',
      'DTSTART:20261219T190000',
      'DTEND:20261220T010000',
      'SUMMARY:Faty & Youssou (M. & Mme Lô) — Henné Time',
      'DESCRIPTION:Invitation Royale à la réception et cérémonie de Henné de Faty & Youssou (M. & Mme Lô). Contact : 78 956 57 78',
      'LOCATION:Buvette Khadim, Kaolack',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'invitation-henne-time-19-dec-2026.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  });
})();

// Twinkling Gold Dust & Royal Burst Particles
(function initParticles() {
  const canvas = document.getElementById('gold-particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const particles = Array.from({ length: 82 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.2 + 0.7,
    vy: Math.random() * 0.45 + 0.14,
    vx: (Math.random() - 0.5) * 0.28,
    alpha: Math.random() * 0.65 + 0.22,
    phase: Math.random() * Math.PI * 2,
    isPetal: Math.random() > 0.72,
  }));

  const burst = [];

  window.triggerRoyalBurst = function () {
    const cx = width / 2;
    const cy = height / 2;
    for (let i = 0; i < 45; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 4.5 + 1.5;
      burst.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        r: Math.random() * 2.5 + 1.2,
        life: 1,
      });
    }
  };

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.y -= p.vy;
      p.x += p.vx;
      p.phase += 0.03;
      if (p.y < -5) {
        p.y = height + 5;
        p.x = Math.random() * width;
      }
      const twinkle = p.alpha * (0.65 + 0.35 * Math.sin(p.phase));
      ctx.save();
      ctx.fillStyle = `rgba(247, 230, 162, ${twinkle.toFixed(3)})`;
      if (p.isPetal) {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.phase * 0.6);
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 1.9, p.r * 0.85, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    for (let i = burst.length - 1; i >= 0; i--) {
      const b = burst[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vy += 0.05;
      b.life -= 0.018;
      if (b.life <= 0) {
        burst.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(247, 230, 162, ${b.life.toFixed(3)})`;
      ctx.fill();
    }

    requestAnimationFrame(draw);
  }

  draw();
})();
