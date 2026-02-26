/* ============================================================
   ADD TO CART — Main Site JavaScript
   ============================================================
   Sections:
     0. Shared header injection
     1. Header scroll effect
     2. Hero parallax on mouse move
     3. Scroll reveal animations
     4. Bar chart animation (Data section)
     5. Essay nav active state highlighting
   ============================================================ */

/* ============================================================
   0. SHARED HEADER INJECTION
   Fetches includes/header.html and injects it into the
   #site-header placeholder present on every page.
   ============================================================ */

fetch('includes/header.html')
  .then(r => r.text())
  .then(html => {
    const ph = document.getElementById('site-header');
    if (ph) ph.outerHTML = html;
  });

/* ============================================================
   1. HEADER SCROLL EFFECT
   Adds .scrolled class to header after 80px scroll,
   which darkens the background and adds an orange border.
   ============================================================ */

window.addEventListener('scroll', () => {
  const header = document.getElementById('mainHeader');
  if (header) header.classList.toggle('scrolled', window.scrollY > 80);
});

/* ============================================================
   2. HERO PARALLAX ON MOUSE MOVE
   Creates interactive parallax effect on the hero grid pattern.
   Mouse position moves the grid subtly for depth perception.
   ============================================================ */

const heroGrid = document.querySelector('.hero-grid');
if (heroGrid) {
  const hero = document.querySelector('.hero');
  
  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    
    // Move grid slightly based on mouse position (max 8px movement)
    const moveX = (x - 0.5) * 16;
    const moveY = (y - 0.5) * 16;
    
    heroGrid.style.transform = `translate(${moveX}px, ${moveY}px)`;
  });
  
  // Reset on mouse leave
  hero.addEventListener('mouseleave', () => {
    heroGrid.style.transform = 'translate(0, 0)';
  });
}

/* ============================================================
   2b. HERO TEXT HOVER EFFECTS
   Makes hero headings slightly interactive and adds glow on hover
   ============================================================ */

const heroH1 = document.querySelector('.hero h1');
if (heroH1) {
  heroH1.addEventListener('mouseenter', () => {
    heroH1.style.textShadow = '0 0 20px rgba(255, 153, 0, 0.3)';
  });
  
  heroH1.addEventListener('mouseleave', () => {
    heroH1.style.textShadow = 'none';
  });
}


/* ============================================================
   3. SCROLL REVEAL
   All elements with class .reveal start invisible.
   IntersectionObserver adds .visible when they enter viewport.
   Enhanced with staggered animations and more dynamic transitions.
   ============================================================ */

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll('.reveal').forEach((el) => {
  revealObserver.observe(el);
});

/* ============================================================
   4. BAR CHART ANIMATION
   Bars start at width: 0% (set in CSS).
   When the #data section enters the viewport, each .bar-fill
   animates to its target width stored in data-w attribute.
   Runs only once with staggered delays for visual interest.
   ============================================================ */

let barsAnimated = false;

function animateBars() {
  if (barsAnimated) return;
  barsAnimated = true;

  document.querySelectorAll('.bar-fill').forEach((bar, index) => {
    // Staggered delay so bars animate in sequence
    setTimeout(() => {
      bar.style.width = bar.dataset.w + '%';
    }, 150 + index * 80);
  });
}

const dataSection = document.getElementById('data');
if (dataSection) {
  const barObserver = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) animateBars();
    },
    { threshold: 0.2 }
  );
  barObserver.observe(dataSection);
}


/* ============================================================
   4. ESSAY NAV — ACTIVE STATE
   Watches each essay section with IntersectionObserver.
   When a section is roughly centered in the viewport,
   the matching link in the sticky TOC gets .active class.

   To add a new section:
   - Give it an id like id="s-newsection"
   - Add a link: <a href="#s-newsection" class="elink">Label</a>
   ============================================================ */

const essaySectionIds = [
  's-surface',
  's-brands',
  's-ads',
  's-sellers',
  's-badges',
  's-conclusion',
];

const essayLinks = document.querySelectorAll('.elink');

function setActiveEssayLink(id) {
  essayLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
  });
}

essaySectionIds.forEach((id) => {
  const el = document.getElementById(id);
  if (!el) return;

  new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveEssayLink(id);
      });
    },
    { rootMargin: '-30% 0px -60% 0px' }
  ).observe(el);
});
