/* 
========================================================================
PREMIUM PORTFOLIO INTERACTIVITY SCRIPTS
Client: Vedha Sri Reddy
========================================================================
*/

document.addEventListener('DOMContentLoaded', () => {
  initPageLoader();
  initFloatingElements();
  initSPARouting();
  initMobileMenu();
  initScrollEffects();
  initCardTilts();
  initCertLightbox();
  initStatsCounter();
});

/* --- SPA Hash-Based Router --- */
function initSPARouting() {
  const navLinks = document.querySelectorAll('.nav-link[href^="#"], .nav-contact-btn[href^="#"]');
  const pages = document.querySelectorAll('.page-view');
  
  // Set default view on load
  let currentHash = window.location.hash || '#home';
  navigate(currentHash);

  window.addEventListener('hashchange', () => {
    navigate(window.location.hash);
  });

  function navigate(hash) {
    // Standardize default hash
    if (!hash || hash === '#') hash = '#home';
    
    // Check if target page exists, else default to home
    const targetPage = document.querySelector(hash);
    if (!targetPage) {
      window.location.hash = '#home';
      return;
    }

    // Hide all pages, remove active classes from nav links
    pages.forEach(page => {
      page.classList.remove('active-view');
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === hash) {
        link.classList.add('active');
      }
    });

    // Show target page
    targetPage.classList.add('active-view');

    // Scroll to top of viewport
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });

    // Close mobile menu if active
    const navMenu = document.querySelector('.nav-menu');
    const menuToggle = document.querySelector('.menu-toggle');
    if (navMenu && navMenu.classList.contains('mobile-active')) {
      navMenu.classList.remove('mobile-active');
      menuToggle.classList.remove('active');
    }

    // Trigger skills animations if navigating to home/skills page
    if (hash === '#home') {
      resetSkillsAnimation();
    }
  }
}

/* --- Mobile Menu Toggle --- */
function initMobileMenu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navMenu.classList.toggle('mobile-active');
    });

    // Close menu when clicking any nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('mobile-active');
      });
    });
  }
}

/* --- Scroll Animation Reveals & Header Scaling --- */
function initScrollEffects() {
  const header = document.querySelector('.header-nav');
  
  // Header scale & background change on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Reveal observer
  const reveals = document.querySelectorAll('.reveal');
  const observerOptions = {
    root: null,
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-visible');
        
        // Trigger skill progress bars inside this card
        if (entry.target.classList.contains('skill-card')) {
          animateSkillCard(entry.target);
        }
        
        // Unobserve to keep page high-performance after load animation
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  reveals.forEach(element => {
    revealObserver.observe(element);
  });
}

// Animate specific skill card progress indicators
function animateSkillCard(card) {
  const fills = card.querySelectorAll('.progress-bar-fill');
  fills.forEach(fill => {
    const targetPercent = fill.getAttribute('data-percent');
    fill.style.width = targetPercent;
  });
}

// Reset skill progress bars to enable animation again on navigation back
function resetSkillsAnimation() {
  const fills = document.querySelectorAll('.progress-bar-fill');
  fills.forEach(fill => {
    fill.style.width = '0%';
  });
}

/* --- 3D Parallax Card Tilt Effect --- */
function initCardTilts() {
  const tiltCards = document.querySelectorAll('.tilt-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x coordinate inside the element
      const y = e.clientY - rect.top;  // y coordinate inside the element
      
      const width = rect.width;
      const height = rect.height;
      
      const centerX = width / 2;
      const centerY = height / 2;
      
      // Calculate rotation intensities (max 8 degrees tilt)
      const rotateX = ((centerY - y) / centerY) * 8;
      const rotateY = ((x - centerX) / centerX) * 8;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });
}

/* --- Certification Lightbox Modal --- */
function initCertLightbox() {
  const certCards = document.querySelectorAll('.cert-card');
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxClose = document.querySelector('.lightbox-close');
  
  if (!lightbox) return;

  const lbTitle = lightbox.querySelector('.lightbox-title');
  const lbProvider = lightbox.querySelector('.lightbox-provider');
  const lbDesc = lightbox.querySelector('.lightbox-desc');
  const lbBadge = lightbox.querySelector('.lightbox-badge-icon-slot');

  certCards.forEach(card => {
    card.addEventListener('click', () => {
      const title = card.getAttribute('data-title') || '';
      const provider = card.getAttribute('data-provider') || '';
      const desc = card.getAttribute('data-desc') || '';
      const icon = card.getAttribute('data-icon') || '🎓';
      
      lbTitle.textContent = title;
      lbProvider.textContent = provider;
      lbDesc.textContent = desc;
      lbBadge.textContent = icon;
      
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden'; // Lock background scroll
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Close lightbox on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto'; // Restore scroll
  }
}

/* --- Stats Count Up Animation --- */
function initStatsCounter() {
  const statsGrid = document.querySelector('.stats-grid');
  if (!statsGrid) return;

  const statNumbers = document.querySelectorAll('.stat-number');
  let animated = false;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        statNumbers.forEach(stat => {
          animateValue(stat);
        });
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  observer.observe(statsGrid);

  function animateValue(obj) {
    const target = parseInt(obj.getAttribute('data-target'), 10);
    const suffix = obj.getAttribute('data-suffix') || '';
    const duration = 2000; // 2 seconds count-up time
    let startTimestamp = null;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing out quadratic function
      const easeProgress = progress * (2 - progress);
      const currentValue = Math.floor(easeProgress * target);
      
      obj.textContent = currentValue + suffix;
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        obj.textContent = target + suffix;
      }
    };
    
    window.requestAnimationFrame(step);
  }
}

/* --- Page Loading Dismissal --- */
function initPageLoader() {
  const loader = document.getElementById('page-loader');
  if (loader) {
    // Dismiss after short delay to allow elements to transition
    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('loaded');
      }, 600);
    });
    // Fallback if window load event already fired or delayed
    setTimeout(() => {
      if (!loader.classList.contains('loaded')) {
        loader.classList.add('loaded');
      }
    }, 2500);
  }
}

/* --- Floating Background Shapes Generator --- */
function initFloatingElements() {
  const container = document.getElementById('floating-elements');
  if (!container) return;

  const shapeTypes = ['shape-circle', 'shape-dot', 'shape-ring', 'shape-diamond'];
  const maxShapes = 12;

  for (let i = 0; i < maxShapes; i++) {
    createRandomShape();
  }

  function createRandomShape() {
    const shape = document.createElement('div');
    const shapeClass = shapeTypes[Math.floor(Math.random() * shapeTypes.length)];
    shape.className = `floating-shape ${shapeClass}`;

    // Randomize styling
    const size = Math.floor(Math.random() * 60) + 20; // 20px to 80px
    shape.style.width = `${size}px`;
    shape.style.height = `${size}px`;

    // Diamond rotation offset
    if (shapeClass === 'shape-diamond') {
      shape.style.transform = `rotate(45deg)`;
    }

    shape.style.left = `${Math.random() * 100}vw`;
    
    // Vary anim timings to distribute them across the screen
    const delay = Math.random() * 20;
    const duration = Math.random() * 20 + 15; // 15s to 35s
    shape.style.animationDelay = `${delay}s`;
    shape.style.animationDuration = `${duration}s`;

    container.appendChild(shape);

    // Re-generate shape once animation finishes to keep background alive
    setTimeout(() => {
      if (shape.parentNode) {
        shape.parentNode.removeChild(shape);
      }
      createRandomShape();
    }, (delay + duration) * 1000);
  }
}

