/* مؤتمر العربية — سلوكيات بسيطة + بيانات العرض */

const STORAGE_KEYS = {
  theme: "conf_ar_theme",
  registrations: "conf_ar_registrations"
};

function qs(sel, root = document){ return root.querySelector(sel); }
function qsa(sel, root = document){ return Array.from(root.querySelectorAll(sel)); }

function setTheme(theme){
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(STORAGE_KEYS.theme, theme);
  const btn = qs("[data-action='toggle-theme']");
  if (btn) btn.setAttribute("aria-label", theme === "light" ? "تبديل إلى الوضع الداكن" : "تبديل إلى الوضع الفاتح");
}

function initTheme(){
  const saved = localStorage.getItem(STORAGE_KEYS.theme);
  if (saved === "light" || saved === "dark"){
    setTheme(saved);
    return;
  }
  // افتراضيًا: داكن
  setTheme("dark");
}

function initMobileMenu(){
  const btn = qs("[data-action='toggle-menu']");
  const panel = qs("#mobilePanel");
  if (!btn || !panel) return;

  const setOpen = (open) => {
    panel.setAttribute("data-open", open ? "true" : "false");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  };

  btn.addEventListener("click", () => {
    const isOpen = panel.getAttribute("data-open") === "true";
    setOpen(!isOpen);
  });

  qsa("a", panel).forEach(a => a.addEventListener("click", () => setOpen(false)));
}

function markCurrentNav(){
  const page = document.body.getAttribute("data-page");
  if (!page) return;
  qsa(`[data-nav='${page}']`).forEach(a => a.setAttribute("aria-current", "page"));
}

const DATA = {
  speakers: [
    {
      id: "s1",
      name: "د. لمياء السالم",
      title: "أستاذة اللسانيات التطبيقية",
      org: "جامعة الرياض",
      topic: "تعليم العربية للناطقين بغيرها: مناهج مبتكرة"
    },
    {
      id: "s2",
      name: "م. عمر الحربي",
      title: "مدير منتجات",
      org: "منصة تعلّم",
      topic: "تصميم تجارب تعلم عربية مدعومة بالذكاء الاصطناعي"
    },
    {
      id: "s3",
      name: "أ. نورة العتيبي",
      title: "باحثة في معالجة اللغة الطبيعية",
      org: "مختبر بحثي",
      topic: "نماذج اللغة العربية: التحديات والفرص"
    },
    {
      id: "s4",
      name: "د. يوسف القحطاني",
      title: "مختص تحرير وصناعة محتوى",
      org: "دار نشر",
      topic: "معايير التحرير العربي في العصر الرقمي"
    }
  ],
  schedule: [
    {
      day: "اليوم الأول",
      date: "2026-02-18",
      items: [
        { time: "09:00", title: "التسجيل والاستقبال", track: "عام", speaker: "" },
        { time: "10:00", title: "الافتتاح وكلمة المؤتمر", track: "عام", speaker: "" },
        { time: "10:30", title: "محاضرة رئيسية: تعليم العربية للناطقين بغيرها", track: "رئيسي", speaker: "د. لمياء السالم" },
        { time: "12:00", title: "استراحة قهوة + تواصل", track: "عام", speaker: "" },
        { time: "12:30", title: "جلسة: نماذج اللغة العربية والتطبيقات", track: "تقنية", speaker: "أ. نورة العتيبي" },
        { time: "14:00", title: "استراحة وغداء", track: "عام", speaker: "" },
        { time: "15:30", title: "حلقة نقاش: جودة المحتوى العربي", track: "محتوى", speaker: "د. يوسف القحطاني" }
      ]
    },
    {
      day: "اليوم الثاني",
      date: "2026-02-19",
      items: [
        { time: "09:30", title: "ورشة: تصميم تجارب تعلم مدعومة بالذكاء الاصطناعي", track: "ورش", speaker: "م. عمر الحربي" },
        { time: "11:00", title: "استراحة", track: "عام", speaker: "" },
        { time: "11:30", title: "جلسة: تقييم مخرجات النماذج العربية", track: "تقنية", speaker: "أ. نورة العتيبي" },
        { time: "13:00", title: "غداء وتواصل", track: "عام", speaker: "" },
        { time: "14:30", title: "الختام وتوصيات المؤتمر", track: "عام", speaker: "" }
      ]
    }
  ]
};

function renderSpeakers(){
  const grid = qs("#speakersGrid");
  if (!grid) return;

  const search = qs("#speakerSearch");
  const render = (term) => {
    const t = (term || "").trim();
    const filtered = DATA.speakers.filter(s => {
      if (!t) return true;
      const hay = `${s.name} ${s.title} ${s.org} ${s.topic}`;
      return hay.includes(t);
    });

    grid.innerHTML = filtered.map(s => `
      <article class="card">
        <div class="flex justify-between items-center gap6 wrap">
          <span class="badge">متحدث</span>
          <span class="small">${escapeHtml(s.org)}</span>
        </div>
        <h3 class="mt1">${escapeHtml(s.name)}</h3>
        <p class="m0">${escapeHtml(s.title)}</p>
        <hr class="sep" />
        <p class="m0"><strong>المحور:</strong> ${escapeHtml(s.topic)}</p>
      </article>
    `).join("");

    const empty = qs("#speakersEmpty");
    if (empty) empty.style.display = filtered.length ? "none" : "block";
  };

  if (search){
    search.addEventListener("input", (e) => render(e.target.value));
  }
  render("");
}

function renderSchedule(){
  const root = qs("#scheduleRoot");
  if (!root) return;

  const daySelect = qs("#daySelect");
  const trackSelect = qs("#trackSelect");

  const tracks = new Set(["الكل"]);
  DATA.schedule.forEach(d => d.items.forEach(it => tracks.add(it.track)));

  if (trackSelect){
    trackSelect.innerHTML = Array.from(tracks).map(t => `<option value="${escapeAttr(t)}">${escapeHtml(t)}</option>`).join("");
  }
  if (daySelect){
    daySelect.innerHTML = DATA.schedule.map((d, idx) => `<option value="${idx}">${escapeHtml(d.day)} — ${escapeHtml(formatArabicDate(d.date))}</option>`).join("");
  }

  const render = () => {
    const dayIdx = daySelect ? Number(daySelect.value) : 0;
    const track = trackSelect ? trackSelect.value : "الكل";
    const day = DATA.schedule[Number.isFinite(dayIdx) ? dayIdx : 0];

    const items = day.items.filter(it => track === "الكل" ? true : it.track === track);

    root.innerHTML = `
      <div class="notice">
        <strong>${escapeHtml(day.day)} — ${escapeHtml(formatArabicDate(day.date))}</strong>
        <p>قد يتم تعديل الأوقات أو القاعات. آخر تحديث داخل هذه الصفحة.</p>
      </div>
      <div class="list mt2">
        ${items.map(it => `
          <div class="list-item">
            <div>
              <strong>${escapeHtml(it.title)}</strong>
              <div class="meta">${it.speaker ? `المتحدث: ${escapeHtml(it.speaker)} · ` : ""}${escapeHtml(it.track)}</div>
            </div>
            <div class="badge">${escapeHtml(it.time)}</div>
          </div>
        `).join("")}
      </div>
    `;

    const empty = qs("#scheduleEmpty");
    if (empty) empty.style.display = items.length ? "none" : "block";
  };

  daySelect && daySelect.addEventListener("change", render);
  trackSelect && trackSelect.addEventListener("change", render);

  render();
}

function initRegistration(){
  const form = qs("#registrationForm");
  if (!form) return;

  const success = qs("#registrationSuccess");
  const errorBox = qs("#registrationError");

  const setError = (msg) => {
    if (!errorBox) return;
    errorBox.textContent = msg || "";
    errorBox.style.display = msg ? "block" : "none";
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    setError("");

    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    const org = String(fd.get("org") || "").trim();
    const ticket = String(fd.get("ticket") || "").trim();
    const notes = String(fd.get("notes") || "").trim();

    if (name.length < 3) return setError("يرجى إدخال الاسم الكامل (3 أحرف على الأقل).");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError("يرجى إدخال بريد إلكتروني صحيح.");
    if (phone && phone.length < 8) return setError("رقم الهاتف قصير جدًا.");
    if (!ticket) return setError("يرجى اختيار نوع التذكرة.");

    const record = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      createdAt: new Date().toISOString(),
      name, email, phone, org, ticket, notes
    };

    const raw = localStorage.getItem(STORAGE_KEYS.registrations);
    const list = raw ? safeJsonParse(raw, []) : [];
    list.push(record);
    localStorage.setItem(STORAGE_KEYS.registrations, JSON.stringify(list));

    form.reset();
    if (success){
      success.style.display = "block";
      success.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

function initContact(){
  const form = qs("#contactForm");
  if (!form) return;

  const ok = qs("#contactSuccess");
  const err = qs("#contactError");

  const setError = (msg) => {
    if (!err) return;
    err.textContent = msg || "";
    err.style.display = msg ? "block" : "none";
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    setError("");

    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const message = String(fd.get("message") || "").trim();

    if (name.length < 3) return setError("يرجى إدخال الاسم.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError("يرجى إدخال بريد إلكتروني صحيح.");
    if (message.length < 10) return setError("يرجى كتابة رسالة أوضح (10 أحرف على الأقل).");

    // هذا نموذج واجهة فقط: لا يوجد إرسال فعلي.
    form.reset();
    if (ok){
      ok.style.display = "block";
      ok.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

function escapeHtml(s){
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttr(s){
  return escapeHtml(s).replaceAll("`", "&#096;");
}

function safeJsonParse(raw, fallback){
  try { return JSON.parse(raw); } catch { return fallback; }
}

function formatArabicDate(isoDate){
  try{
    const d = new Date(isoDate + "T00:00:00");
    return new Intl.DateTimeFormat("ar", { year:"numeric", month:"long", day:"numeric" }).format(d);
  }catch{
    return isoDate;
  }
}

function init(){
  initTheme();
  initMobileMenu();
  markCurrentNav();

  const themeBtn = qs("[data-action='toggle-theme']");
  if (themeBtn){
    themeBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      setTheme(current === "light" ? "dark" : "light");
    });
  }

  renderSpeakers();
  renderSchedule();
  initRegistration();
  initContact();
}

document.addEventListener("DOMContentLoaded", init);
