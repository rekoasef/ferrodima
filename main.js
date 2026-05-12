/**
 * Ferrodima SRL — main.js
 * Vanilla JS: nav sticky, hamburger, smooth scroll,
 * scroll reveal, active nav link, EmailJS form handler.
 */

/* =============================================================
   CONFIG — EmailJS
   Reemplazá estas constantes con tus credenciales de EmailJS.
   Documentación: https://www.emailjs.com/docs/
   ============================================================= */
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // Ej: 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // Ej: 'template_xyz789'
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';   // Ej: 'AbCdEfGhIjKlMnOp'

/* =============================================================
   1. NAV STICKY
   Agrega la clase .scrolled al nav cuando el hero sale de vista.
   ============================================================= */
function initNavSticky() {
  const nav  = document.getElementById('nav');
  const hero = document.getElementById('inicio');
  if (!nav || !hero) return;

  const observer = new IntersectionObserver(
    ([entry]) => nav.classList.toggle('scrolled', !entry.isIntersecting),
    { threshold: 0.15 }
  );
  observer.observe(hero);
}

/* =============================================================
   2. HAMBURGER MENU MOBILE
   ============================================================= */
function initHamburger() {
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!hamburger || !mobileMenu) return;

  const links = mobileMenu.querySelectorAll('.mobile-menu__link, .mobile-menu__cta');

  function openMenu() {
    hamburger.setAttribute('aria-expanded', 'true');
    mobileMenu.classList.add('open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    document.body.classList.add('menu-open');
    // Trap focus: move to first link
    if (links[0]) links[0].focus();
  }

  function closeMenu() {
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');
  }

  hamburger.addEventListener('click', () => {
    hamburger.getAttribute('aria-expanded') === 'true' ? closeMenu() : openMenu();
  });

  // Close on any link click
  links.forEach(link => link.addEventListener('click', closeMenu));

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
  });
}

/* =============================================================
   3. SMOOTH SCROLL
   Intercepts anchor clicks and uses scrollIntoView.
   ============================================================= */
function initSmoothScroll() {
  history.scrollRestoration = 'manual';

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const id = this.getAttribute('href').slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Update URL without jump
      history.pushState(null, '', `#${id}`);
    });
  });
}

/* =============================================================
   4. SCROLL REVEAL
   Adds .visible to .reveal elements as they enter the viewport.
   Staggered delay is controlled via CSS --delay custom property.
   ============================================================= */
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  // Skip animation if user prefers reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // animate once
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  items.forEach(item => observer.observe(item));
}

/* =============================================================
   5. ACTIVE NAV LINK
   Highlights the nav link matching the current visible section.
   ============================================================= */
function initActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link[data-section]');
  if (!sections.length || !navLinks.length) return;

  const map = {};
  navLinks.forEach(link => { map[link.dataset.section] = link; });

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(l => l.classList.remove('active'));
          const active = map[entry.target.id];
          if (active) active.classList.add('active');
        }
      });
    },
    { threshold: 0.35 }
  );

  sections.forEach(section => observer.observe(section));
}

/* =============================================================
   6. EMAILJS FORM HANDLER
   ============================================================= */
function initContactForm() {
  const form     = document.getElementById('contact-form');
  const submitBtn = document.getElementById('form-submit');
  const feedback  = document.getElementById('form-feedback');
  if (!form) return;

  // Init EmailJS with your public key
  if (typeof emailjs !== 'undefined') {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  /* ---- Validation helpers ---- */
  function showError(fieldId, errorId, message) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(errorId);
    if (field)  field.classList.add('is-invalid');
    if (error)  error.textContent = message;
    return false;
  }

  function clearError(fieldId, errorId) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(errorId);
    if (field)  field.classList.remove('is-invalid');
    if (error)  error.textContent = '';
  }

  function validateForm(data) {
    let valid = true;
    clearError('nombre', 'nombre-error');
    clearError('email', 'email-error');
    clearError('mensaje', 'mensaje-error');

    if (!data.nombre.trim()) {
      showError('nombre', 'nombre-error', 'Por favor ingresá tu nombre.');
      valid = false;
    }
    if (!data.email.trim()) {
      showError('email', 'email-error', 'Por favor ingresá tu email.');
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      showError('email', 'email-error', 'El email no es válido.');
      valid = false;
    }
    if (!data.mensaje.trim() || data.mensaje.trim().length < 10) {
      showError('mensaje', 'mensaje-error', 'El mensaje debe tener al menos 10 caracteres.');
      valid = false;
    }
    return valid;
  }

  /* ---- Validate on blur (not on every keystroke) ---- */
  ['nombre', 'email', 'mensaje'].forEach(fieldId => {
    const field = document.getElementById(fieldId);
    if (!field) return;
    field.addEventListener('blur', () => {
      if (field.value.trim()) {
        field.classList.remove('is-invalid');
        const errorEl = document.getElementById(`${fieldId}-error`);
        if (errorEl) errorEl.textContent = '';
      }
    });
  });

  /* ---- Submit ---- */
  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    const data = {
      nombre:   form.nombre.value,
      email:    form.email.value,
      telefono: form.telefono?.value || '',
      mensaje:  form.mensaje.value,
    };

    if (!validateForm(data)) return;

    // Loading state
    submitBtn.classList.add('btn--loading');
    submitBtn.disabled = true;
    feedback.className = 'form-feedback';
    feedback.textContent = '';

    try {
      if (typeof emailjs === 'undefined') {
        throw new Error('EmailJS no está cargado. Configurá tu PUBLIC_KEY.');
      }

      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name:  data.nombre,
        from_email: data.email,
        phone:      data.telefono,
        message:    data.mensaje,
        reply_to:   data.email,
      });

      feedback.textContent = '¡Mensaje enviado! Te contactaremos a la brevedad.';
      feedback.className   = 'form-feedback success';
      form.reset();

    } catch (err) {
      console.error('EmailJS error:', err);
      feedback.textContent = 'Hubo un error al enviar. Por favor intentá de nuevo o contactanos por WhatsApp.';
      feedback.className   = 'form-feedback error';
    } finally {
      submitBtn.classList.remove('btn--loading');
      submitBtn.disabled = false;
    }
  });
}

/* =============================================================
   INIT — run all modules on DOMContentLoaded
   ============================================================= */
document.addEventListener('DOMContentLoaded', () => {
  initNavSticky();
  initHamburger();
  initSmoothScroll();
  initScrollReveal();
  initActiveNavLink();
  initContactForm();
});
