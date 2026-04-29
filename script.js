/**
 * RASA ANANDA CATERING — MAIN JAVASCRIPT
 * Handles: Sticky nav, Mobile menu, Smooth scroll, Menu tabs,
 *          Testimonials carousel, Contact form validation, Scroll animations
 */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ================================================
     1. STICKY NAVIGATION & SCROLL SPY
  ================================================ */
  const navbar   = document.getElementById('navbar');
  const progress  = document.getElementById('scrollProgress');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    if (navbar && window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else if (navbar) {
      navbar.classList.remove('scrolled');
    }

    if (progress) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
      progress.style.width = `${Math.min(100, Math.max(0, amount))}%`;
    }

    let currentSection = sections[0]?.getAttribute('id') || '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      const isActive = href && href === `#${currentSection}`;
      link.classList.toggle('active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Run once on load


  /* ================================================
     2. MOBILE MENU TOGGLE
  ================================================ */
  const navToggle  = document.getElementById('navToggle');
  const navLinksEl = document.getElementById('navLinks');
  const toggleBars = navToggle ? navToggle.querySelectorAll('span') : [];

  function openMenu() {
    navLinksEl.classList.add('open');
    document.body.classList.add('nav-open');
    navToggle.setAttribute('aria-expanded', 'true');
    toggleBars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    toggleBars[1].style.opacity   = '0';
    toggleBars[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  }

  function closeMenu() {
    navLinksEl.classList.remove('open');
    document.body.classList.remove('nav-open');
    navToggle.setAttribute('aria-expanded', 'false');
    toggleBars[0].style.transform = '';
    toggleBars[1].style.opacity   = '';
    toggleBars[2].style.transform = '';
  }

  if (navToggle && navLinksEl) {
    navToggle.addEventListener('click', () => {
      navLinksEl.classList.contains('open') ? closeMenu() : openMenu();
    });

    navLinksEl.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (e) => {
      if (navbar && !navbar.contains(e.target)) closeMenu();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinksEl.classList.contains('open')) closeMenu();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && navLinksEl.classList.contains('open')) closeMenu();
    });
  }


  /* ================================================
     3. MENU TABS
  ================================================ */
  const tabs   = document.querySelectorAll('.menu-tab');
  const panels = document.querySelectorAll('.menu-panel');

  function activateMenuTab(tab, focusTab = false) {
    const target = tab.dataset.tab;

    tabs.forEach(t => {
      const active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
      t.setAttribute('tabindex', active ? '0' : '-1');
    });

    panels.forEach(panel => {
      const active = panel.id === `tab-${target}`;
      panel.classList.toggle('active', active);
      panel.hidden = !active;
    });

    if (focusTab) tab.focus();
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      activateMenuTab(tab);
    });

    tab.addEventListener('keydown', (e) => {
      const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
      if (!keys.includes(e.key)) return;

      e.preventDefault();
      const tabList = Array.from(tabs);
      const currentIndex = tabList.indexOf(tab);
      let nextIndex = currentIndex;

      if (e.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabList.length;
      if (e.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabList.length) % tabList.length;
      if (e.key === 'Home') nextIndex = 0;
      if (e.key === 'End') nextIndex = tabList.length - 1;

      activateMenuTab(tabList[nextIndex], true);
    });
  });

  const activeMenuTab = document.querySelector('.menu-tab.active') || tabs[0];
  if (activeMenuTab) activateMenuTab(activeMenuTab);


  /* ================================================
     4. TESTIMONIALS CAROUSEL
  ================================================ */
  const track     = document.getElementById('testimonialsTrack');
  const cards     = track ? track.querySelectorAll('.testimonial-card') : [];
  const viewport  = track ? track.closest('.testimonials-viewport') : null;
  const dotsWrap  = document.getElementById('tDots');
  const prevBtn   = document.getElementById('tPrev');
  const nextBtn   = document.getElementById('tNext');

  let current       = 0;
  let autoplayTimer = null;
  let visibleCount  = 1; // default to 1; updated by resize

  // Determine how many cards to show based on viewport
  function getVisibleCount() {
    if (window.innerWidth >= 1024) return Math.min(3, cards.length);
    if (window.innerWidth >= 640)  return Math.min(2, cards.length);
    return 1;
  }

  function getTotalSlides() {
    const overflowCards = Math.max(cards.length - visibleCount, 0);
    return Math.max(1, Math.ceil(overflowCards / visibleCount) + 1);
  }

  function sizeCards() {
    const viewportWidth = viewport.offsetWidth;
    const gap = 24;
    const cardWidth = (viewportWidth - gap * (visibleCount - 1)) / visibleCount;

    cards.forEach(card => {
      card.style.width = `${cardWidth}px`;
      card.style.flexShrink = '0';
    });

    return { cardWidth, gap, viewportWidth };
  }

  function buildCarousel() {
    visibleCount = getVisibleCount();
    const totalSlides = getTotalSlides();

    current = Math.min(current, totalSlides - 1);

    dotsWrap.innerHTML = '';
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('button');
      dot.className  = 't-dot' + (i === 0 ? ' active' : '');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Show testimonials ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    }

    goTo(current, false);
  }

  function goTo(index, animate = true) {
    const totalSlides = getTotalSlides();
    current = Math.max(0, Math.min(index, totalSlides - 1));

    const { cardWidth, gap, viewportWidth } = sizeCards();
    const maxOffset = Math.max(0, track.scrollWidth - viewportWidth);
    const targetOffset = current * visibleCount * (cardWidth + gap);
    const offset = Math.min(targetOffset, maxOffset);

    track.style.transition = animate ? 'transform 0.5s ease' : 'none';
    track.style.transform = `translateX(-${offset}px)`;

    dotsWrap.querySelectorAll('.t-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
      dot.setAttribute('aria-current', i === current ? 'true' : 'false');
    });
  }

  function next() {
    const totalSlides = getTotalSlides();
    goTo(current + 1 >= totalSlides ? 0 : current + 1);
  }

  function prev() {
    const totalSlides = getTotalSlides();
    goTo(current - 1 < 0 ? totalSlides - 1 : current - 1);
  }

  if (track && viewport && cards.length && dotsWrap && prevBtn && nextBtn) {
    prevBtn.addEventListener('click', prev);
    nextBtn.addEventListener('click', next);

    function startAutoplay() {
      if (prefersReducedMotion || autoplayTimer) return;
      autoplayTimer = setInterval(next, 5000);
    }

    function stopAutoplay() {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }

    track.addEventListener('mouseenter', stopAutoplay);
    track.addEventListener('mouseleave', startAutoplay);

    let touchStartX = 0;
    track.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
      stopAutoplay();
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
      const delta = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(delta) > 50) {
        delta > 0 ? next() : prev();
      }
      startAutoplay();
    }, { passive: true });

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(buildCarousel, 200);
    });

    document.addEventListener('visibilitychange', () => {
      document.hidden ? stopAutoplay() : startAutoplay();
    });

    buildCarousel();
    startAutoplay();
  }


  /* ================================================
     5. CONTACT FORM VALIDATION
  ================================================ */
  const form       = document.getElementById('contactForm');
  const submitBtn  = document.getElementById('submitBtn');
  const formSuccess = document.getElementById('formSuccess');
  const dateInput = document.getElementById('event_date');

  if (dateInput) {
    const today = new Date();
    today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    dateInput.min = today.toISOString().slice(0, 10);
  }

  // Real-time validation helpers
  function showError(inputEl, errorId, message) {
    inputEl.classList.add('error');
    inputEl.setAttribute('aria-invalid', 'true');
    const errEl = document.getElementById(errorId);
    if (errEl) errEl.textContent = message;
  }

  function clearError(inputEl, errorId) {
    inputEl.classList.remove('error');
    inputEl.removeAttribute('aria-invalid');
    const errEl = document.getElementById(errorId);
    if (errEl) errEl.textContent = '';
  }

  function validateName() {
    const el = document.getElementById('name');
    const val = el.value.trim();
    if (!val) {
      showError(el, 'nameError', 'Please enter your name.');
      return false;
    }
    if (val.length < 2) {
      showError(el, 'nameError', 'Name must be at least 2 characters.');
      return false;
    }
    clearError(el, 'nameError');
    return true;
  }

  function validatePhone() {
    const el  = document.getElementById('phone');
    const val = el.value.trim().replace(/\s+/g, '');
    const re  = /^(\+91|0)?[6-9]\d{9}$/;
    if (!val) {
      showError(el, 'phoneError', 'Please enter your phone number.');
      return false;
    }
    if (!re.test(val)) {
      showError(el, 'phoneError', 'Please enter a valid Indian mobile number.');
      return false;
    }
    clearError(el, 'phoneError');
    return true;
  }

  function validateEmail() {
    const el  = document.getElementById('email');
    const val = el.value.trim();
    const re  = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!val) {
      showError(el, 'emailError', 'Please enter your email address.');
      return false;
    }
    if (!re.test(val)) {
      showError(el, 'emailError', 'Please enter a valid email address.');
      return false;
    }
    clearError(el, 'emailError');
    return true;
  }

  function validateEventType() {
    const el = document.getElementById('event_type');
    if (!el.value) {
      showError(el, 'eventError', 'Please select an event type.');
      return false;
    }
    clearError(el, 'eventError');
    return true;
  }

  function validateGuests() {
    const el = document.getElementById('guests');
    if (!el.value) {
      showError(el, 'guestsError', 'Please select the guest count range.');
      return false;
    }
    clearError(el, 'guestsError');
    return true;
  }

  if (form && submitBtn && formSuccess) {
    document.getElementById('name')       .addEventListener('blur', validateName);
    document.getElementById('phone')      .addEventListener('blur', validatePhone);
    document.getElementById('email')      .addEventListener('blur', validateEmail);
    document.getElementById('event_type') .addEventListener('change', validateEventType);
    document.getElementById('guests')     .addEventListener('change', validateGuests);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      formSuccess.classList.remove('visible');

      const checks = [
        { valid: validateName(), id: 'name' },
        { valid: validatePhone(), id: 'phone' },
        { valid: validateEmail(), id: 'email' },
        { valid: validateEventType(), id: 'event_type' },
        { valid: validateGuests(), id: 'guests' }
      ];

      const firstInvalid = checks.find(check => !check.valid);
      if (firstInvalid) {
        document.getElementById(firstInvalid.id)?.focus();
        return;
      }

      submitBtn.disabled    = true;
      submitBtn.textContent = 'Sending...';

      setTimeout(() => {
        form.reset();
        submitBtn.disabled    = false;
        submitBtn.textContent = 'Send Enquiry';
        formSuccess.classList.add('visible');

        setTimeout(() => formSuccess.classList.remove('visible'), 6000);
      }, 900);
    });
  }


  /* ================================================
     6. SCROLL-TRIGGERED FADE ANIMATIONS
  ================================================ */
  const animEls = document.querySelectorAll(
    '.service-card, .about-grid, .value-item, .gallery-item, .testimonial-card, .contact-form-wrap'
  );

  animEls.forEach(el => {
    el.classList.add('reveal-init');
  });

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const observerOptions = {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const siblings = entry.target.parentElement.querySelectorAll(
            '.service-card, .gallery-item, .value-item'
          );
          const index = Array.from(siblings).indexOf(entry.target);
          const delay = index >= 0 ? index * 80 : 0;

          setTimeout(() => {
            entry.target.classList.add('is-visible');
          }, delay);

          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    animEls.forEach(el => observer.observe(el));
  } else {
    animEls.forEach(el => el.classList.add('is-visible'));
  }


  /* ================================================
     7. SMOOTH ANCHOR SCROLL (for older browsers)
  ================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      let target = null;
      try {
        target = document.querySelector(href);
      } catch (error) {
        return;
      }

      if (target) {
        e.preventDefault();
        const offset = 72; // navbar height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });


  /* ================================================
     8. HERO PARALLAX (subtle)
  ================================================ */
  const heroEl = document.querySelector('.hero');
  if (heroEl && !prefersReducedMotion) {
    let parallaxTicking = false;
    window.addEventListener('scroll', () => {
      if (parallaxTicking || window.scrollY >= window.innerHeight) return;
      parallaxTicking = true;

      requestAnimationFrame(() => {
        const pattern = heroEl.querySelector('.hero-pattern');
        if (pattern) {
          pattern.style.transform = `translateY(${window.scrollY * 0.3}px)`;
        }
        parallaxTicking = false;
      });
    }, { passive: true });
  }

}); // End DOMContentLoaded
