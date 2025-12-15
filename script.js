// شريط التنقل المتحرك
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// قائمة الهاتف المحمول
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// إغلاق القائمة عند النقر على رابط
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// التمرير السلس
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// تبويبات البرنامج
const tabButtons = document.querySelectorAll('.tab-btn');
const daySchedules = document.querySelectorAll('.day-schedule');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // إزالة الحالة النشطة من جميع الأزرار
        tabButtons.forEach(btn => btn.classList.remove('active'));
        // إضافة الحالة النشطة للزر المحدد
        button.classList.add('active');
        
        // إخفاء جميع الجداول
        daySchedules.forEach(schedule => schedule.classList.remove('active'));
        
        // إظهار الجدول المحدد
        const targetDay = button.getAttribute('data-day');
        document.getElementById(targetDay).classList.add('active');
    });
});

// نموذج التسجيل
const registerForm = document.getElementById('registerForm');

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(registerForm);
    const data = Object.fromEntries(formData);
    
    // محاكاة إرسال البيانات
    console.log('بيانات التسجيل:', data);
    
    // عرض رسالة نجاح
    alert('شكراً لك! تم استلام طلب التسجيل بنجاح. سنتواصل معك قريباً.');
    
    // إعادة تعيين النموذج
    registerForm.reset();
});

// نموذج الاتصال
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // محاكاة إرسال البيانات
    console.log('رسالة الاتصال:', data);
    
    // عرض رسالة نجاح
    alert('شكراً لك! تم إرسال رسالتك بنجاح. سنرد عليك في أقرب وقت ممكن.');
    
    // إعادة تعيين النموذج
    contactForm.reset();
});

// تأثير التمرير للعناصر
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// تطبيق التأثير على العناصر
document.querySelectorAll('.schedule-item, .speaker-card, .stat-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// تحديث الرابط النشط في شريط التنقل
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.style.color = '';
            });
            if (navLink) {
                navLink.style.color = 'var(--primary-color)';
            }
        }
    });
});

// تأثير الكتابة على العنوان الرئيسي
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    let index = 0;
    
    function typeWriter() {
        if (index < text.length) {
            heroTitle.textContent += text.charAt(index);
            index++;
            setTimeout(typeWriter, 100);
        }
    }
    
    // بدء التأثير بعد تحميل الصفحة
    setTimeout(typeWriter, 500);
}

// إضافة تأثير hover للبطاقات
document.querySelectorAll('.speaker-card, .stat-item, .schedule-item').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// تحسين تجربة المستخدم للنماذج
document.querySelectorAll('input, textarea, select').forEach(field => {
    field.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
        this.parentElement.style.transition = 'transform 0.2s ease';
    });
    
    field.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
});

// إضافة تأثير للزر عند التمرير
const registerBtn = document.querySelector('a[href="#register"]');
if (registerBtn) {
    registerBtn.addEventListener('click', function(e) {
        const target = document.querySelector('#register');
        if (target) {
            setTimeout(() => {
                const form = target.querySelector('input');
                if (form) {
                    form.focus();
                }
            }, 800);
        }
    });
}
