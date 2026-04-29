/**
 * CalmTech – Global JavaScript
 *
 * Responsibilities:
 *  1. Accessibility Settings panel (Dark Mode, High Contrast)
 *  2. Persist preferences in localStorage
 *  3. Checkout form "on blur" validation & confirm-before-commit
 */

/* ============================================================
   1. ACCESSIBILITY SETTINGS
   ============================================================ */
(function initA11yPanel() {
  const PREF_DARK    = 'calmtech-dark';
  const PREF_HC      = 'calmtech-highcontrast';

  const toggleBtn    = document.getElementById('a11y-toggle-btn');
  const panel        = document.getElementById('a11y-panel');
  const backdrop     = document.getElementById('a11y-backdrop');
  const closeBtn     = document.getElementById('a11y-panel-close');
  const darkSwitch   = document.getElementById('switch-dark');
  const hcSwitch     = document.getElementById('switch-hc');

  if (!toggleBtn || !panel) return;

  // --- Load persisted preferences ---
  function loadPrefs() {
    if (localStorage.getItem(PREF_DARK) === 'true') {
      document.body.classList.add('dark-mode');
      if (darkSwitch) darkSwitch.checked = true;
    }
    if (localStorage.getItem(PREF_HC) === 'true') {
      document.body.classList.add('high-contrast');
      if (hcSwitch) hcSwitch.checked = true;
    }
  }

  // --- Open / close panel ---
  function openPanel() {
    panel.classList.add('open');
    backdrop.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    closeBtn.focus();
  }
  function closePanel() {
    panel.classList.remove('open');
    backdrop.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    toggleBtn.focus();
  }

  toggleBtn.addEventListener('click', () => {
    panel.classList.contains('open') ? closePanel() : openPanel();
  });
  closeBtn.addEventListener('click', closePanel);
  backdrop.addEventListener('click', closePanel);

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.classList.contains('open')) closePanel();
  });

  // --- Toggle switches ---
  if (darkSwitch) {
    darkSwitch.addEventListener('change', () => {
      document.body.classList.toggle('dark-mode', darkSwitch.checked);
      localStorage.setItem(PREF_DARK, darkSwitch.checked);
    });
  }
  if (hcSwitch) {
    hcSwitch.addEventListener('change', () => {
      document.body.classList.toggle('high-contrast', hcSwitch.checked);
      localStorage.setItem(PREF_HC, hcSwitch.checked);
    });
  }

  loadPrefs();
})();


/* ============================================================
   2. CHECKOUT FORM VALIDATION (only runs on checkout.html)
   ============================================================ */
(function initCheckout() {
  const form = document.getElementById('checkout-form');
  if (!form) return;

  // --- Validation rules ---
  const rules = {
    'full-name': {
      validate: (v) => v.trim().length >= 2 && v.trim().includes(' '),
      message: 'Please enter your first and last name (e.g., "Jane Smith").',
    },
    'email': {
      validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
      message: 'Please enter a valid email address (e.g., "you@example.com").',
    },
    'address': {
      validate: (v) => v.trim().length >= 5,
      message: 'Please enter your full street address.',
    },
    'city': {
      validate: (v) => v.trim().length >= 2,
      message: 'Please enter your city.',
    },
    'postcode': {
      validate: (v) => v.trim().length >= 3,
      message: 'Please enter a valid postcode.',
    },
    'country': {
      validate: (v) => v !== '',
      message: 'Please select your country.',
    },
    'card-number': {
      validate: (v) => v.replace(/\s/g, '').length === 16 && /^\d+$/.test(v.replace(/\s/g, '')),
      message: (v) => {
        const digits = v.replace(/\s/g, '').replace(/\D/g, '');
        const missing = 16 - digits.length;
        if (missing > 0) return `We could not process this because the card number is missing ${missing} digit${missing === 1 ? '' : 's'}.`;
        return 'Card number must contain only digits.';
      },
    },
    'expiry': {
      validate: (v) => /^(0[1-9]|1[0-2])\/\d{2}$/.test(v.trim()),
      message: 'Please use the format MM/YY (e.g., "08/27").',
    },
    'cvv': {
      validate: (v) => /^\d{3,4}$/.test(v.trim()),
      message: 'The security code (CVV) must be 3 or 4 digits found on the back of your card.',
    },
    'cardholder': {
      validate: (v) => v.trim().length >= 2,
      message: 'Please enter the name as it appears on your card.',
    },
  };

  // --- Validate a single field on blur ---
  function validateField(fieldId) {
    const input = document.getElementById(fieldId);
    const errorEl = document.getElementById(`error-${fieldId}`);
    if (!input || !errorEl) return true;

    const rule = rules[fieldId];
    if (!rule) return true;

    const value = input.value;
    const isValid = rule.validate(value);

    input.classList.remove('has-error', 'has-success');
    errorEl.classList.remove('visible');
    errorEl.textContent = '';
    input.removeAttribute('aria-invalid');

    if (!isValid) {
      input.classList.add('has-error');
      input.setAttribute('aria-invalid', 'true');
      const msg = typeof rule.message === 'function' ? rule.message(value) : rule.message;
      errorEl.textContent = msg;
      errorEl.classList.add('visible');
      return false;
    } else {
      input.classList.add('has-success');
      return true;
    }
  }

  // Attach blur listeners to all rule-governed inputs
  Object.keys(rules).forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('blur', () => validateField(id));
  });

  // Auto-format card number with spaces every 4 digits
  const cardInput = document.getElementById('card-number');
  if (cardInput) {
    cardInput.addEventListener('input', () => {
      let v = cardInput.value.replace(/\D/g, '').substring(0, 16);
      cardInput.value = v.replace(/(.{4})/g, '$1 ').trim();
    });
  }

  // Auto-format expiry MM/YY
  const expiryInput = document.getElementById('expiry');
  if (expiryInput) {
    expiryInput.addEventListener('input', () => {
      let v = expiryInput.value.replace(/\D/g, '').substring(0, 4);
      if (v.length >= 3) v = v.slice(0, 2) + '/' + v.slice(2);
      expiryInput.value = v;
    });
  }

  // --- Confirm-before-commit summary screen ---
  const summaryScreen = document.getElementById('order-summary-screen');
  const formScreen    = document.getElementById('form-screen');
  const reviewBtn     = document.getElementById('review-order-btn');
  const editBtn       = document.getElementById('edit-order-btn');
  const placeOrderBtn = document.getElementById('place-order-btn');
  const successScreen = document.getElementById('success-screen');

  if (reviewBtn) {
    reviewBtn.addEventListener('click', (e) => {
      e.preventDefault();
      // Validate all fields
      let allValid = true;
      Object.keys(rules).forEach((id) => {
        if (!validateField(id)) allValid = false;
      });

      if (!allValid) {
        // Scroll to first error
        const firstError = form.querySelector('.has-error');
        if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      // Populate summary
      populateSummary();

      formScreen.setAttribute('hidden', '');
      summaryScreen.removeAttribute('hidden');
      summaryScreen.focus();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (editBtn) {
    editBtn.addEventListener('click', () => {
      summaryScreen.setAttribute('hidden', '');
      formScreen.removeAttribute('hidden');
      document.getElementById('full-name')?.focus();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (placeOrderBtn) {
    placeOrderBtn.addEventListener('click', () => {
      summaryScreen.setAttribute('hidden', '');
      successScreen.removeAttribute('hidden');
      successScreen.focus();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function populateSummary() {
    const fields = {
      'summary-name':    document.getElementById('full-name')?.value,
      'summary-email':   document.getElementById('email')?.value,
      'summary-address': [
        document.getElementById('address')?.value,
        document.getElementById('city')?.value,
        document.getElementById('postcode')?.value,
        document.getElementById('country')?.value,
      ].filter(Boolean).join(', '),
      'summary-card': maskCard(document.getElementById('card-number')?.value),
    };
    Object.entries(fields).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val || '—';
    });
  }

  function maskCard(v) {
    if (!v) return '—';
    const digits = v.replace(/\s/g, '');
    return '**** **** **** ' + digits.slice(-4);
  }
})();
