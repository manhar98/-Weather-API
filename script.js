/* Scroll shadow */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });

  /* Desktop dropdowns */
  const dropItems = document.querySelectorAll('.nav-item[id]');

  function toggleDrop(id) {
    const el   = document.getElementById(id);
    const open = el.classList.contains('is-open');
    dropItems.forEach(i => {
      i.classList.remove('is-open');
      const b = i.querySelector('button.nav-link');
      if (b) b.setAttribute('aria-expanded','false');
    });
    if (!open) {
      el.classList.add('is-open');
      const b = el.querySelector('button.nav-link');
      if (b) b.setAttribute('aria-expanded','true');
    }
  }

  document.addEventListener('click', e => {
    if (!e.target.closest('.nav-item')) {
      dropItems.forEach(i => {
        i.classList.remove('is-open');
        const b = i.querySelector('button.nav-link');
        if (b) b.setAttribute('aria-expanded','false');
      });
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      dropItems.forEach(i => {
        i.classList.remove('is-open');
        const b = i.querySelector('button.nav-link');
        if (b) b.setAttribute('aria-expanded','false');
      });
    }
  });

  /* Hamburger */
  const hbg    = document.getElementById('hbg');
  const mobNav = document.getElementById('mobNav');
  hbg.addEventListener('click', () => {
    const open = hbg.classList.toggle('is-open');
    mobNav.classList.toggle('is-open', open);
    hbg.setAttribute('aria-expanded', String(open));
  });

  /* Mobile sub-menus */
  function toggleMSub(id, trigger) {
    const sub  = document.getElementById(id);
    const open = sub.classList.toggle('is-open');
    const chev = trigger.querySelector('.chev');
    if (chev) chev.style.transform = open
      ? 'rotate(-135deg) translateY(-1px)'
      : 'rotate(45deg) translateY(-1px)';
  }
  
  
  
  




    /* Scroll-triggered fade-up */
  const cols = document.querySelectorAll('.feature-col');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });

  cols.forEach(c => io.observe(c));










  
  
  
  
  /* Intersection Observer — fade in on scroll */
  const items = document.querySelectorAll('.feature-item');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach(item => observer.observe(item));






let idx = 0;
  const track = document.getElementById('fpTrack');

  function getVisible() {
    return window.innerWidth <= 480 ? 1 : window.innerWidth <= 768 ? 2 : 4;
  }

  function slide(dir) {
    const total = track.children.length;
    const vis = getVisible();
    const max = total - vis;
    idx = Math.max(0, Math.min(idx + dir, max));
    const cardW = track.children[0].getBoundingClientRect().width + 20;
    track.style.transform = `translateX(-${idx * cardW}px)`;
  }

  window.addEventListener('resize', () => {
    idx = 0;
    track.style.transform = 'translateX(0)';
  });







  function toggleTip(n) {
    [1, 2, 3].forEach(i => {
      const tip = document.getElementById('tip' + i);
      if (i === n) tip.style.display = tip.style.display === 'none' ? 'block' : 'none';
      else tip.style.display = 'none';
    });
  }




    function setTab(el) {
    document.querySelectorAll('.tc-tab').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
  }






   // Set countdown target: 206 days from now
  const target = new Date();
  target.setDate(target.getDate() + 206);
  target.setHours(target.getHours() + 23);
  target.setMinutes(target.getMinutes() + 32);
  target.setSeconds(target.getSeconds() + 52);

  function updateCountdown() {
    const now = new Date();
    let diff = Math.max(0, target - now);

    const days  = Math.floor(diff / (1000 * 60 * 60 * 24));
    diff -= days * 1000 * 60 * 60 * 24;
    const hrs   = Math.floor(diff / (1000 * 60 * 60));
    diff -= hrs * 1000 * 60 * 60;
    const mins  = Math.floor(diff / (1000 * 60));
    diff -= mins * 1000 * 60;
    const secs  = Math.floor(diff / 1000);

    document.getElementById('cd-days').textContent = String(days).padStart(3, '0');
    document.getElementById('cd-hrs').textContent  = String(hrs).padStart(2, '0');
    document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
    document.getElementById('cd-secs').textContent = String(secs).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);








(() => {
  const track = document.getElementById('cardsTrack');
  const outer = document.getElementById('cardsOuter');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (!track || !outer || !prevBtn || !nextBtn) return;

  let currentIndex = 0;

  function getVisible() {
    const w = outer.offsetWidth;
    if (w < 576) return 1;
    if (w < 992) return 2;
    return 3;
  }

  function totalCards() { return track.children.length; }

  function maxIndex() {
    return Math.max(0, totalCards() - getVisible());
  }

  function getCardWidth() {
    const gap = 24;
    const visible = getVisible();
    return (outer.offsetWidth - gap * (visible - 1)) / visible;
  }

  function slide() {
    const cardW = getCardWidth();
    const gap = 24;
    const offset = currentIndex * (cardW + gap);
    track.style.transform = `translateX(-${offset}px)`;
  }

  prevBtn.addEventListener('click', () => {
    currentIndex = Math.max(0, currentIndex - 1);
    slide();
  });

  nextBtn.addEventListener('click', () => {
    currentIndex = Math.min(maxIndex(), currentIndex + 1);
    slide();
  });

  window.addEventListener('resize', () => {
    currentIndex = Math.min(currentIndex, maxIndex());
    slide();
  });

  slide();
})();








 // Star rating interaction
  document.querySelectorAll('.stars').forEach(starsEl => {
    const stars = starsEl.querySelectorAll('.star');

    stars.forEach((star, i) => {
      star.style.cursor = 'pointer';

      star.addEventListener('mouseenter', () => {
        stars.forEach((s, j) => {
          s.textContent = j <= i ? '★' : '☆';
          s.classList.toggle('empty', j > i);
        });
      });

      star.addEventListener('mouseleave', () => {
        const rated = starsEl.dataset.rating;
        stars.forEach((s, j) => {
          const filled = rated ? j < rated : false;
          s.textContent = filled ? '★' : '☆';
          s.classList.toggle('empty', !filled);
        });
      });

      star.addEventListener('click', () => {
        starsEl.dataset.rating = i + 1;
        stars.forEach((s, j) => {
          s.textContent = j <= i ? '★' : '☆';
          s.classList.toggle('empty', j > i);
        });
      });
    });
  });

  // Wishlist toggle
  document.querySelectorAll('.action-btn').forEach(btn => {
    if (btn.title === 'Add to Wishlist') {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const active = btn.dataset.active === '1';
        btn.dataset.active = active ? '0' : '1';
        btn.textContent = active ? '♡' : '♥';
        btn.style.background = active ? '' : '#e74c3c';
        btn.style.color = active ? '' : '#fff';
        btn.style.borderColor = active ? '' : '#e74c3c';
      });
    }
  });





  // Ripple effect on CTA buttons
  document.querySelectorAll('.btn-cta, .badge-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        position:absolute; border-radius:50%;
        width:${size}px; height:${size}px;
        left:${e.clientX - rect.left - size/2}px;
        top:${e.clientY - rect.top - size/2}px;
        background:rgba(255,255,255,0.3);
        transform:scale(0); animation:ripple 0.5s ease-out forwards;
        pointer-events:none;
      `;
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 500);
    });
  });

  // inject ripple keyframe
  const style = document.createElement('style');
  style.textContent = `@keyframes ripple { to { transform: scale(2.5); opacity: 0; } }`;
  document.head.appendChild(style);











  document.addEventListener("DOMContentLoaded", () => {
    const logos = document.querySelectorAll(".award-item img");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    });

    logos.forEach(logo => {
        logo.style.opacity = "0";
        logo.style.transform = "translateY(30px)";
        logo.style.transition = "all 0.6s ease";
        observer.observe(logo);
    });
});










const observerOptions = { threshold: 0.15 };

const footerObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const el = entry.target;
    el.classList.add('visible');

    // Stagger list items inside
    const listItems = el.querySelectorAll('.footer-links li');
    listItems.forEach((li, i) => {
      setTimeout(() => {
        li.style.transition = `opacity .5s ${i * 0.08}s ease, transform .5s ${i * 0.08}s ease`;
        li.classList.add('visible');
      }, i * 80);
    });

    footerObserver.unobserve(el);
  });
}, observerOptions);

// Observe all animated elements
const animatedEls = [
  '#footerLogo','#footerDesc','#socialIcons',
  '.col-reveal',
  '#contactAddr','#contactCard1','#contactCard2',
  '#footerBottom'
];
animatedEls.forEach(sel => {
  document.querySelectorAll(sel).forEach(el => footerObserver.observe(el));
});

// ── 2. HEADING UNDERLINE ANIMATE ──
const headingObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('line-animate'), 400);
      headingObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.footer-heading').forEach(h => headingObserver.observe(h));

// ── 3. LIVE CLOCK ──
function updateClock() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  const clockEl = document.getElementById('live-clock');
  if (clockEl) clockEl.textContent = `${hh}:${mm}:${ss}`;
}
updateClock();
setInterval(updateClock, 1000);

// ── 4. YEAR ──
const yearEl = document.getElementById('currentYear');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ── 5. RIPPLE EFFECT on buttons ──
function createRipple(e, btn) {
  const ripple = document.createElement('span');
  ripple.classList.add('ripple-effect');
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  ripple.style.width  = ripple.style.height = size + 'px';
  ripple.style.left   = (e.clientX - rect.left - size / 2) + 'px';
  ripple.style.top    = (e.clientY - rect.top  - size / 2) + 'px';
  btn.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());
}

document.querySelectorAll('.social-btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    createRipple(e, this);
    const platform = this.dataset.platform;
    showToast(`📲 Opening ${platform}...`, `Redirecting you to our ${platform} page.`);
  });
});

// ── 6. TOAST NOTIFICATION ──
function showToast(title, message, duration = 3000) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'custom-toast';
  toast.innerHTML = `<strong>${title}</strong>${message}`;
  container.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('show'));
  });

  // Animate out
  setTimeout(() => {
    toast.classList.remove('show');
    toast.addEventListener('transitionend', () => toast.remove(), { once: true });
  }, duration);
}

// ── 7. SCROLL-TO-TOP ──
const scrollBtn = document.getElementById('scrollTopBtn');
if (scrollBtn) {
  scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Show/hide based on scroll
  window.addEventListener('scroll', () => {
    scrollBtn.style.opacity = window.scrollY > 200 ? '1' : '0.4';
  });
}

// ── 8. CONTACT ICON INTERACTIONS ──
const cc1 = document.getElementById('contactCard1');
if (cc1) {
  const iconWrap1 = cc1.querySelector('.contact-icon-wrap');
  if (iconWrap1) {
    iconWrap1.addEventListener('click', () => {
      showToast('📍 Location', '711-2880 Nulla St. — Opening maps...', 2500);
    });
  }
}

const cc2 = document.getElementById('contactCard2');
if (cc2) {
  const iconWrap2 = cc2.querySelector('.contact-icon-wrap');
  if (iconWrap2) {
    iconWrap2.addEventListener('click', () => {
      showToast('📞 Calling', '+964 742 44 763 — Initiating call...', 2500);
      // If on mobile: window.location.href = 'tel:+96474244763';
    });
  }
}

// ── 9. DYNAMIC HERO SECTION ──
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderHeroSection);
} else {
  renderHeroSection();
}

function renderHeroSection() {
  const heroContainer = document.getElementById('hero-container');
  if (!heroContainer) return;

  // Create main section
  const section = document.createElement('section');
  section.className = 'hero-section';
  section.style.cssText = 'background: #f4f0e8; min-height: calc(100vh - 74px); display: flex; align-items: center; position: relative; overflow: hidden; background-image: radial-gradient(circle at 18% 55%, rgba(160,120,64,.07) 0%, transparent 50%), radial-gradient(circle at 82% 18%, rgba(160,120,64,.05) 0%, transparent 45%); padding: 60px 0;';

  // Create container
  const container = document.createElement('div');
  container.className = 'container';

  // Create row
  const row = document.createElement('div');
  row.className = 'row align-items-center';

  // --- Left Content ---
  const leftCol = document.createElement('div');
  leftCol.className = 'col-lg-6 order-2 order-lg-1 mt-5 mt-lg-0';
  leftCol.style.paddingRight = '5%';

  const badge = document.createElement('span');
  badge.textContent = 'NEW ARRIVAL..';
  badge.style.cssText = 'display: inline-block; background: #e5ddd0; color: #a07840; font-size: 11px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; padding: 6px 14px; border-radius: 4px; margin-bottom: 20px;';

  const heading = document.createElement('h1');
  heading.innerHTML = 'Elevate<br>Your Home<br>Aesthetics';
  heading.style.cssText = 'font-family: "Jost", sans-serif; font-size: clamp(3rem, 5vw, 4.5rem); font-weight: 700; color: #1a1a1a; line-height: 1.1; margin-bottom: 20px;';

  const paragraph = document.createElement('p');
  paragraph.textContent = 'A furniture e-commerce company operates in the digital space, offering a wide range of furniture products for sale through an online platform.';
  paragraph.style.cssText = 'color: #666; font-size: 1rem; line-height: 1.6; max-width: 450px; margin-bottom: 35px;';

  const btnGroup = document.createElement('div');
  btnGroup.style.cssText = 'display: flex; gap: 15px; flex-wrap: wrap;';

  const buyBtn = document.createElement('a');
  buyBtn.href = '#';
  buyBtn.innerHTML = 'BUY NOW &nbsp;&rsaquo;';
  buyBtn.style.cssText = 'background: #a07840; color: #fff; text-decoration: none; font-size: 13px; font-weight: 700; padding: 14px 28px; border-radius: 4px; letter-spacing: 1px; transition: background 0.3s; display: inline-flex; align-items: center; justify-content: center;';

  const detailsBtn = document.createElement('a');
  detailsBtn.href = '#';
  detailsBtn.innerHTML = 'VIEW DETAILS &nbsp;&rsaquo;';
  detailsBtn.style.cssText = 'background: transparent; color: #a07840; border: 1px solid #a07840; text-decoration: none; font-size: 13px; font-weight: 700; padding: 14px 28px; border-radius: 4px; letter-spacing: 1px; transition: all 0.3s; display: inline-flex; align-items: center; justify-content: center;';

  btnGroup.appendChild(buyBtn);
  btnGroup.appendChild(detailsBtn);

  leftCol.appendChild(badge);
  leftCol.appendChild(heading);
  leftCol.appendChild(paragraph);
  leftCol.appendChild(btnGroup);

  // --- Right Content (Image) ---
  const rightCol = document.createElement('div');
  rightCol.className = 'col-lg-6 order-1 order-lg-2 position-relative text-center';

  const circleBg = document.createElement('div');
  circleBg.style.cssText = 'position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: clamp(300px, 40vw, 480px); height: clamp(300px, 40vw, 480px); background: #dec9ad; border-radius: 50%; z-index: 0;';

  const image = document.createElement('img');
  image.src = 'img/chair1.png';
  image.alt = 'Blue Armchair';
  image.style.cssText = 'max-width: 100%; height: auto; position: relative; z-index: 1;';

  rightCol.appendChild(circleBg);
  rightCol.appendChild(image);

  // --- Assemble ---
  row.appendChild(leftCol);
  row.appendChild(rightCol);
  container.appendChild(row);
  section.appendChild(container);

  heroContainer.appendChild(section);
}