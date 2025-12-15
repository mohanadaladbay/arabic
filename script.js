(() => {
  const root = document.documentElement;

  // Theme
  const themeToggle = document.getElementById('themeToggle');
  const storedTheme = localStorage.getItem('theme');
  if (storedTheme === 'light' || storedTheme === 'dark') {
    root.dataset.theme = storedTheme;
  }
  themeToggle?.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    localStorage.setItem('theme', next);
  });

  // Mobile nav
  const toggle = document.querySelector('.nav__toggle');
  const links = document.getElementById('navLinks');
  toggle?.addEventListener('click', () => {
    const isOpen = links?.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(Boolean(isOpen)));
  });
  links?.addEventListener('click', (e) => {
    const t = e.target;
    if (t instanceof HTMLAnchorElement) {
      links.classList.remove('is-open');
      toggle?.setAttribute('aria-expanded', 'false');
    }
  });

  // Tabs
  const tabButtons = Array.from(document.querySelectorAll('[data-tab]'));
  const panels = ['day1', 'day2', 'day3'].map((id) => document.getElementById(id));

  function setActive(tabId) {
    tabButtons.forEach((btn) => {
      const isActive = btn.getAttribute('data-tab') === tabId;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
    panels.forEach((p) => {
      if (!p) return;
      p.classList.toggle('is-hidden', p.id !== tabId);
    });
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-tab');
      if (id) setActive(id);
    });
  });

  // Registration form (client-side demo)
  const form = document.getElementById('registerForm');
  const toast = document.getElementById('toast');

  function showError(name, message) {
    const el = document.querySelector(`[data-error-for="${name}"]`);
    if (el) el.textContent = message;
  }

  function clearErrors() {
    document.querySelectorAll('[data-error-for]').forEach((el) => {
      el.textContent = '';
    });
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-show');
    window.setTimeout(() => toast.classList.remove('is-show'), 4500);
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();

    const fd = new FormData(form);
    const name = String(fd.get('name') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const ticket = String(fd.get('ticket') || '').trim();

    let ok = true;

    if (!name) {
      showError('name', 'الاسم مطلوب.');
      ok = false;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError('email', 'يرجى إدخال بريد صحيح.');
      ok = false;
    }
    if (!ticket) {
      showError('ticket', 'يرجى اختيار نوع التذكرة.');
      ok = false;
    }

    if (!ok) return;

    form.reset();
    showToast('تم استلام طلبك بنجاح. سنرسل التفاصيل إلى بريدك قريباً.');
  });
})();
