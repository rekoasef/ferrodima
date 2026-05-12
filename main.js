/**
 * Ferrodima SRL — main.js
 * Vanilla JS: nav sticky, hamburger, smooth scroll,
 * scroll reveal, active nav link, product modal, EmailJS.
 */

/* =============================================================
   CONFIG — EmailJS
   ============================================================= */
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';

/* =============================================================
   PRODUCTS DATA
   ============================================================= */
const PRODUCTS_DATA = {
  bancadas: {
    name:      'Bancadas',
    badge:     'Hierro Gris',
    badgeClass:'badge--gray',
    img:       'https://images.unsplash.com/photo-1504328345571-b951cf47a00e?w=700&h=700&fit=crop&q=80',
    desc:      'Bancadas de hierro gris fundido con estructura ferrito-perlítica y grafito laminar. Ofrecen máxima rigidez estructural, excelente amortiguación de vibraciones y alta resistencia al desgaste y la corrosión.',
    specs: [
      { term: 'Material',      val: 'Hierro Gris FC-20 / FC-25' },
      { term: 'Proceso',       val: 'Fundición por gravedad en molde de arena' },
      { term: 'Peso máximo',   val: 'Hasta 800 kg' },
      { term: 'Acabado',       val: 'En bruto o mecanizado a medida' },
    ],
    use: 'Tornos, fresadoras, rectificadoras, prensas y equipos de procesamiento agroindustrial.'
  },
  cojinetes: {
    name:      'Cojinetes',
    badge:     'Hierro Gris',
    badgeClass:'badge--gray',
    img:       'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=700&h=700&fit=crop&q=80',
    desc:      'Cojinetes y casquillos de hierro gris con propiedades autolubricantes y baja fricción. Alta durabilidad bajo cargas radiales y axiales, en aplicaciones con ciclos de trabajo intensivos.',
    specs: [
      { term: 'Material',   val: 'Hierro Gris FC-20' },
      { term: 'Diámetro',   val: 'Ø 20 mm a Ø 300 mm' },
      { term: 'Proceso',    val: 'Fundición centrifugada / gravedad' },
      { term: 'Acabado',    val: 'Mecanizado interior y exterior' },
    ],
    use: 'Maquinaria agrícola, transmisiones, bombas industriales y equipos de molienda.'
  },
  carreteles: {
    name:      'Carreteles Separadores',
    badge:     'Nodular',
    badgeClass:'badge--orange-dim',
    img:       'https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?w=700&h=700&fit=crop&q=80',
    desc:      'Carreteles separadores de hierro nodular para sembradoras de grano fino y grueso. Alta resistencia al impacto y a la tracción, con tolerancias dimensionales precisas para asegurar el correcto espaciado entre semillas.',
    specs: [
      { term: 'Material',     val: 'Hierro Nodular GJS-500-7' },
      { term: 'Proceso',      val: 'Fundición por gravedad en molde de arena' },
      { term: 'Tratamiento',  val: 'Recocido de ablandamiento' },
      { term: 'Acabado',      val: 'Mecanizado según plano del cliente' },
    ],
    use: 'Sembradoras de grano fino y grueso, dosificadores y distribuidores de fertilizantes.'
  },
  puntas: {
    name:      'Puntas de Paquete',
    badge:     'Nodular',
    badgeClass:'badge--orange-dim',
    img:       'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&h=700&fit=crop&q=80',
    desc:      'Puntas de paquete de hierro nodular para cuerpos de siembra en siembra directa e indirecta. Mayor vida útil y resistencia al desgaste frente a alternativas en hierro gris o acero fundido.',
    specs: [
      { term: 'Material',  val: 'Hierro Nodular GJS-400-15' },
      { term: 'Dureza',    val: '160–200 HB' },
      { term: 'Proceso',   val: 'Fundición en molde permanente' },
      { term: 'Norma',     val: 'ISO 1083 / ASTM A536' },
    ],
    use: 'Cuerpos de siembra, arados de cincel y equipos de labranza conservacionista.'
  },
  sembradora: {
    name:      'Repuestos Sembradora',
    badge:     'Hierro Gris',
    badgeClass:'badge--gray',
    img:       'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=700&h=700&fit=crop&q=80',
    desc:      'Línea completa de repuestos fundidos para sembradoras de siembra directa e indirecta. Fabricados a medida según planos originales del cliente, muestras físicas o ingeniería inversa.',
    specs: [
      { term: 'Material',        val: 'Hierro Gris o Nodular' },
      { term: 'Compatibilidad',  val: 'John Deere, Agrometal, Apache, Bertini y más' },
      { term: 'Certificación',   val: 'Dimensional por trazabilidad interna' },
      { term: 'Entrega',         val: 'Según volumen y complejidad de la pieza' },
    ],
    use: 'Sembradoras monograno y multicultivo de las principales marcas del mercado argentino.'
  },
  medida: {
    name:      'Piezas a medida',
    badge:     'Consultar',
    badgeClass:'badge--orange',
    img:       'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=700&h=700&fit=crop&q=80',
    desc:      'Diseño y fabricación de piezas fundidas completamente a medida. Trabajamos a partir de planos técnicos, archivos CAD o muestras físicas. Capacidad para lotes unitarios, pequeñas series y producción continua.',
    specs: [
      { term: 'Materiales',  val: 'Hierro Gris, Nodular y Blanco' },
      { term: 'Rango peso',  val: '0.1 kg a 1.200 kg por pieza' },
      { term: 'Ingeniería',  val: 'Asistencia técnica de nuestro equipo' },
      { term: 'Volumen',     val: 'Unitario hasta series de producción' },
    ],
    use: 'Metalúrgica, minería, construcción, agroindustria y cualquier sector que requiera piezas fundidas especiales.'
  }
};

/* =============================================================
   1. NAV STICKY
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
   2. HAMBURGER MENU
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

  links.forEach(link => link.addEventListener('click', closeMenu));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
  });
}

/* =============================================================
   3. SMOOTH SCROLL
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
      history.pushState(null, '', `#${id}`);
    });
  });
}

/* =============================================================
   4. SCROLL REVEAL
   ============================================================= */
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  items.forEach(item => observer.observe(item));
}

/* =============================================================
   5. ACTIVE NAV LINK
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
   6. HERO COUNTER ANIMATION
   ============================================================= */
function initHeroCounters() {
  const counters = document.querySelectorAll('.hero__stat-number[data-target]');
  if (!counters.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    counters.forEach(el => {
      el.textContent = Number(el.dataset.target).toLocaleString('es-AR');
    });
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target   = parseInt(el.dataset.target, 10);
      const duration = 1600;
      const start    = performance.now();

      function tick(now) {
        const elapsed  = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased    = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target).toLocaleString('es-AR');
        if (progress < 1) requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

/* =============================================================
   7. PRODUCT MODAL
   ============================================================= */
function initProductModal() {
  const modal    = document.getElementById('product-modal');
  const backdrop = document.getElementById('modal-backdrop');
  const closeBtn = document.getElementById('modal-close');
  if (!modal) return;

  const modalImg   = document.getElementById('modal-img');
  const modalBadge = document.getElementById('modal-badge');
  const modalTitle = document.getElementById('modal-product-title');
  const modalDesc  = document.getElementById('modal-desc');
  const modalSpecs = document.getElementById('modal-specs');
  const modalUse   = document.getElementById('modal-use');

  let lastFocusedCard = null;

  function openModal(productId) {
    const data = PRODUCTS_DATA[productId];
    if (!data) return;

    // Populate content
    modalImg.src = data.img;
    modalImg.alt = data.name;
    modalImg.onerror = () => { modalImg.style.opacity = '0'; };
    modalImg.onload  = () => { modalImg.style.opacity = '1'; };

    modalBadge.textContent = data.badge;
    modalBadge.className   = `badge badge--sm ${data.badgeClass}`;
    modalTitle.textContent = data.name;
    modalDesc.textContent  = data.desc;
    modalUse.textContent   = data.use;

    modalSpecs.innerHTML = data.specs.map(s =>
      `<dt>${s.term}</dt><dd>${s.val}</dd>`
    ).join('');

    // Show
    modal.setAttribute('aria-hidden', 'false');
    modal.classList.add('open');
    document.body.classList.add('modal-open');

    // Scroll panel body back to top
    const body = modal.querySelector('.product-modal__body');
    if (body) body.scrollTop = 0;

    requestAnimationFrame(() => closeBtn.focus());
  }

  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
    modal.classList.remove('open');
    document.body.classList.remove('modal-open');
    if (lastFocusedCard) {
      lastFocusedCard.focus();
      lastFocusedCard = null;
    }
  }

  // Product card click/keyboard
  document.querySelectorAll('[data-product]').forEach(card => {
    card.addEventListener('click', () => {
      lastFocusedCard = card;
      openModal(card.dataset.product);
    });
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        lastFocusedCard = card;
        openModal(card.dataset.product);
      }
    });
  });

  // Close triggers
  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  // CTA link inside modal: close modal then scroll to contact
  modal.querySelectorAll('.modal-cta-link').forEach(link => {
    link.addEventListener('click', closeModal);
  });

  // Trap focus inside modal
  modal.addEventListener('keydown', e => {
    if (e.key !== 'Tab' || !modal.classList.contains('open')) return;
    const focusable = Array.from(
      modal.querySelectorAll('button, a[href], input, textarea, select, [tabindex]:not([tabindex="-1"])')
    ).filter(el => !el.disabled && el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last  = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
}

/* =============================================================
   8. EMAILJS FORM HANDLER
   ============================================================= */
function initContactForm() {
  const form      = document.getElementById('contact-form');
  const submitBtn = document.getElementById('form-submit');
  const feedback  = document.getElementById('form-feedback');
  if (!form) return;

  if (typeof emailjs !== 'undefined') {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  function showError(fieldId, errorId, message) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(errorId);
    if (field) field.classList.add('is-invalid');
    if (error) error.textContent = message;
    return false;
  }

  function clearError(fieldId, errorId) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(errorId);
    if (field) field.classList.remove('is-invalid');
    if (error) error.textContent = '';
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

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    const data = {
      nombre:   form.nombre.value,
      email:    form.email.value,
      telefono: form.telefono?.value || '',
      mensaje:  form.mensaje.value,
    };

    if (!validateForm(data)) return;

    submitBtn.classList.add('btn--loading');
    submitBtn.disabled = true;
    feedback.className = 'form-feedback';
    feedback.textContent = '';

    try {
      if (typeof emailjs === 'undefined') {
        throw new Error('EmailJS no está cargado.');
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
   INIT
   ============================================================= */
document.addEventListener('DOMContentLoaded', () => {
  initNavSticky();
  initHamburger();
  initSmoothScroll();
  initScrollReveal();
  initActiveNavLink();
  initHeroCounters();
  initProductModal();
  initContactForm();
});
