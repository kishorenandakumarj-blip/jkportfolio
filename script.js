/* ==========================================================================
   J Kishore NandaKumar — Portfolio Script
   Handles navigation, scroll reveals, skill meters, interactive preview,
   contact form validation, and subtle ambient canvas particles.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollSpy();
  initRevealAndSkillBars();
  initCardSpotlight();
  initProfileFallback();
  initProjectPreview();
  initCopyButtons();
  initContactForm();
  initFooterYear();
  initAmbientCanvas();
});

/* --------------------- 1. Sticky Navbar & Mobile Drawer --------------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  const updateScrollState = () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  updateScrollState();
  window.addEventListener('scroll', updateScrollState, { passive: true });

  if (!navToggle || !navLinks) return;

  const closeMenu = () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });

  document.addEventListener('click', (event) => {
    if (!navbar.contains(event.target)) {
      closeMenu();
    }
  });
}

/* --------------------- 2. Active Navigation Scroll Spy --------------------- */
function initScrollSpy() {
  const sections = document.querySelectorAll('main section[id]');
  const links = document.querySelectorAll('.nav-links .nav-link');
  if (!sections.length || !links.length) return;

  const setActiveLink = (id) => {
    links.forEach((link) => {
      const target = link.getAttribute('href');
      link.classList.toggle('active', target === `#${id}`);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    },
    {
      rootMargin: '-35% 0px -55% 0px',
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/* --------------------- 3. Scroll Reveal & Skill Progress Bars --------------------- */
function initRevealAndSkillBars() {
  const revealElements = document.querySelectorAll('.reveal');
  const progressBars = document.querySelectorAll('.progress-fill');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
    progressBars.forEach((bar) => {
      bar.style.width = bar.dataset.width || '0%';
    });
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');

        // Animate any skill progress bars inside this revealed element
        entry.target.querySelectorAll('.progress-fill').forEach((bar) => {
          bar.style.width = bar.dataset.width || '0%';
        });

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
}

/* --------------------- 4. Subtle Card Hover Spotlight --------------------- */
function initCardSpotlight() {
  const cards = document.querySelectorAll('.glass-card');
  cards.forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mouse-x', `${x}%`);
      card.style.setProperty('--mouse-y', `${y}%`);
    });
  });
}

/* --------------------- 5. Profile Image Fallback --------------------- */
function initProfileFallback() {
  const img = document.getElementById('profile-image');
  if (!img) return;

  const wrap = img.closest('.profile-image-wrap');
  const showFallback = () => {
    img.style.display = 'none';
    if (wrap) wrap.classList.add('is-fallback');
  };

  if (img.complete && img.naturalWidth === 0) {
    showFallback();
  }
  img.addEventListener('error', showFallback);
}

/* --------------------- 6. Smart Study AI Interactive Preview --------------------- */
function initProjectPreview() {
  const tabs = document.querySelectorAll('.preview-tab');
  const panels = document.querySelectorAll('.preview-panel');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = `tab-${tab.dataset.tab}`;

      tabs.forEach((btn) => {
        const isSelected = btn === tab;
        btn.classList.toggle('active', isSelected);
        btn.setAttribute('aria-selected', String(isSelected));
      });

      panels.forEach((panel) => {
        const isMatch = panel.id === targetId;
        panel.classList.toggle('active', isMatch);
        panel.hidden = !isMatch;
      });
    });
  });

  // Interactive Quiz Demo
  const quizOptions = document.querySelectorAll('.quiz-option');
  const quizFeedback = document.getElementById('quiz-feedback');

  quizOptions.forEach((option) => {
    option.addEventListener('click', () => {
      const isCorrect = option.dataset.correct === 'true';

      quizOptions.forEach((btn) => btn.classList.remove('correct', 'incorrect'));
      option.classList.add(isCorrect ? 'correct' : 'incorrect');

      if (quizFeedback) {
        quizFeedback.textContent = isCorrect
          ? 'Correct! 2NF removes partial dependencies on composite keys.'
          : 'Not quite — try reviewing Second Normal Form (2NF).';
      }
    });
  });

  // Interactive Flashcard Flip
  const flashcard = document.getElementById('demo-flashcard');
  if (flashcard) {
    flashcard.addEventListener('click', () => {
      flashcard.classList.toggle('flipped');
    });
  }
}

/* --------------------- 7. Copy-to-Clipboard Helper --------------------- */
function initCopyButtons() {
  const copyButtons = document.querySelectorAll('.copy-btn');

  copyButtons.forEach((button) => {
    button.addEventListener('click', async () => {
      const textToCopy = button.dataset.copy;
      if (!textToCopy) return;

      const originalLabel = button.textContent;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(textToCopy);
        } else {
          // Fallback for file:// or non-HTTPS local preview
          const tempInput = document.createElement('input');
          tempInput.value = textToCopy;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          tempInput.remove();
        }
        button.textContent = 'Copied!';
      } catch {
        button.textContent = 'Unavailable';
      }

      setTimeout(() => {
        button.textContent = originalLabel;
      }, 1800);
    });
  });
}

/* --------------------- 8. Contact Form Validation & Submission --------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');
  if (!form || !statusEl) return;

  /**
   * BACKEND INTEGRATION CONFIGURATION:
   * Replace null with your form endpoint URL (e.g. "https://formspree.io/f/your-id"
   * or your custom backend API route) to enable live message submission.
   */
  const BACKEND_ENDPOINT = null;

  const fields = {
    name: document.getElementById('name'),
    email: document.getElementById('email'),
    subject: document.getElementById('subject'),
    message: document.getElementById('message'),
  };

  const errors = {
    name: document.getElementById('error-name'),
    email: document.getElementById('error-email'),
    subject: document.getElementById('error-subject'),
    message: document.getElementById('error-message'),
  };

  const setFieldError = (key, message) => {
    if (errors[key]) errors[key].textContent = message;
    if (fields[key]) fields[key].classList.toggle('invalid', Boolean(message));
  };

  const validate = () => {
    let valid = true;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const nameVal = fields.name.value.trim();
    const emailVal = fields.email.value.trim();
    const subjectVal = fields.subject.value.trim();
    const messageVal = fields.message.value.trim();

    if (nameVal.length < 2) {
      setFieldError('name', 'Please enter your name (at least 2 characters).');
      valid = false;
    } else {
      setFieldError('name', '');
    }

    if (!emailPattern.test(emailVal)) {
      setFieldError('email', 'Please enter a valid email address.');
      valid = false;
    } else {
      setFieldError('email', '');
    }

    if (subjectVal.length < 3) {
      setFieldError('subject', 'Please enter a subject.');
      valid = false;
    } else {
      setFieldError('subject', '');
    }

    if (messageVal.length < 10) {
      setFieldError('message', 'Please enter a message (at least 10 characters).');
      valid = false;
    } else {
      setFieldError('message', '');
    }

    return valid;
  };

  Object.keys(fields).forEach((key) => {
    fields[key].addEventListener('input', () => {
      if (fields[key].classList.contains('invalid')) {
        validate();
      }
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    statusEl.hidden = true;
    statusEl.className = 'form-status';

    if (!validate()) {
      statusEl.hidden = false;
      statusEl.classList.add('error');
      statusEl.textContent = 'Please correct the highlighted fields before sending.';
      return;
    }

    const payload = {
      name: fields.name.value.trim(),
      email: fields.email.value.trim(),
      subject: fields.subject.value.trim(),
      message: fields.message.value.trim(),
    };

    const submitBtn = document.getElementById('submit-btn');
    if (submitBtn) submitBtn.disabled = true;

    try {
      if (BACKEND_ENDPOINT) {
        const response = await fetch(BACKEND_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error('Request failed');
        }

        statusEl.hidden = false;
        statusEl.classList.add('success');
        statusEl.textContent = `Thank you, ${payload.name}! Your message has been sent successfully.`;
        form.reset();
      } else {
        // Demo mode when no backend endpoint is configured
        statusEl.hidden = false;
        statusEl.classList.add('success');
        statusEl.textContent =
          `Thank you, ${payload.name}! Your message passed validation. ` +
          `To send emails live, connect a form backend endpoint in script.js (BACKEND_ENDPOINT).`;
        form.reset();
      }
    } catch {
      statusEl.hidden = false;
      statusEl.classList.add('error');
      statusEl.textContent =
        'Unable to submit the form right now. Please try again later or reach out using the email link.';
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

/* --------------------- 9. Dynamic Footer Year --------------------- */
function initFooterYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* --------------------- 10. Subtle Ambient Background Particles --------------------- */
function initAmbientCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  let animationFrameId = null;

  const createParticles = () => {
    const count = Math.min(48, Math.max(20, Math.floor((width * height) / 32000)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 1.6 + 0.7,
    }));
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createParticles();
  };

  const render = () => {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(196, 181, 253, 0.45)';
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 135) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(139, 92, 246, ${(1 - dist / 135) * 0.14})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    animationFrameId = window.requestAnimationFrame(render);
  };

  resize();
  render();

  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && animationFrameId) {
      window.cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    } else if (!document.hidden && !animationFrameId) {
      render();
    }
  });
}
