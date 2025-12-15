(() => {
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('#site-nav');

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'إغلاق القائمة' : 'فتح القائمة');
    });

    nav.addEventListener('click', (e) => {
      const target = e.target;
      if (target instanceof HTMLAnchorElement) {
        nav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'فتح القائمة');
      }
    });
  }

  // Highlight active section in nav
  const links = Array.from(document.querySelectorAll('#site-nav a'))
    .filter((a) => a.getAttribute('href')?.startsWith('#'));

  const sections = links
    .map((a) => {
      const id = a.getAttribute('href')?.slice(1);
      if (!id) return null;
      const el = document.getElementById(id);
      return el ? { id, el } : null;
    })
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.id;
          for (const a of links) {
            a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
          }
        }
      },
      { root: null, threshold: 0.35 }
    );

    for (const s of sections) observer.observe(s.el);
  }

  // Countdown
  const EVENT_START = new Date('2026-03-15T09:00:00+03:00');
  const countdown = document.getElementById('countdown');

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function updateCountdown() {
    if (!countdown) return;

    const now = new Date();
    const diffMs = EVENT_START.getTime() - now.getTime();

    const safeMs = Math.max(0, diffMs);
    const totalSeconds = Math.floor(safeMs / 1000);

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const set = (unit, value) => {
      const el = countdown.querySelector(`[data-unit="${unit}"]`);
      if (el) el.textContent = unit === 'days' ? String(value) : pad2(value);
    };

    set('days', days);
    set('hours', hours);
    set('minutes', minutes);
    set('seconds', seconds);

    if (diffMs <= 0) {
      const title = document.querySelector('.countdown-title');
      if (title) title.textContent = 'المؤتمر بدأ';
    }
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  // Registration form (local success message)
  const form = document.getElementById('registration-form');
  const message = document.getElementById('form-message');

  function showMessage(text, type) {
    if (!message) return;
    message.hidden = false;
    message.classList.toggle('error', type === 'error');
    message.textContent = text;
  }

  if (form instanceof HTMLFormElement) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const formData = new FormData(form);
      const name = String(formData.get('name') || '').trim();
      const email = String(formData.get('email') || '').trim();
      const ticket = String(formData.get('ticket') || '').trim();

      if (name.length < 3) {
        showMessage('يرجى إدخال اسم صحيح (3 أحرف على الأقل).', 'error');
        return;
      }

      if (!email.includes('@') || !email.includes('.')) {
        showMessage('يرجى إدخال بريد إلكتروني صحيح.', 'error');
        return;
      }

      if (!ticket) {
        showMessage('يرجى اختيار نوع التذكرة.', 'error');
        return;
      }

      const ticketLabel = {
        standard: 'عادية',
        student: 'طالب',
        vip: 'VIP',
        online: 'عن بُعد',
      }[ticket] || '—';

      showMessage(`تم استلام طلبك يا ${name}. نوع التذكرة: ${ticketLabel}. سنراسلُك على ${email}.`, 'success');
      form.reset();
    });
  }
})();
