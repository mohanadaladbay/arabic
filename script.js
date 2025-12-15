// شريط التنقل المتحرك
const navbar = document.querySelector('.navbar');
const navMenu = document.getElementById('navMenu');
const hamburger = document.getElementById('hamburger');

// إضافة تأثير عند التمرير
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// قائمة الهاتف المحمول
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// إغلاق القائمة عند النقر على رابط
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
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

// تبديل أيام البرنامج
const tabButtons = document.querySelectorAll('.tab-btn');
const daySchedules = document.querySelectorAll('.day-schedule');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetDay = button.getAttribute('data-day');
        
        // إزالة الحالة النشطة من جميع الأزرار
        tabButtons.forEach(btn => btn.classList.remove('active'));
        // إضافة الحالة النشطة للزر المحدد
        button.classList.add('active');
        
        // إخفاء جميع الجداول
        daySchedules.forEach(schedule => schedule.classList.remove('active'));
        // إظهار الجدول المحدد
        document.getElementById(targetDay).classList.add('active');
    });
});

// نموذج التسجيل
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // جمع بيانات النموذج
        const formData = new FormData(registerForm);
        const data = Object.fromEntries(formData);
        
        // محاكاة إرسال البيانات
        console.log('بيانات التسجيل:', data);
        
        // عرض رسالة نجاح
        alert('شكراً لك! تم استلام طلب التسجيل بنجاح. سنتواصل معك قريباً.');
        
        // إعادة تعيين النموذج
        registerForm.reset();
    });
}

// نموذج الاتصال
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // جمع بيانات النموذج
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // محاكاة إرسال البيانات
        console.log('رسالة الاتصال:', data);
        
        // عرض رسالة نجاح
        alert('شكراً لك! تم إرسال رسالتك بنجاح. سنرد عليك في أقرب وقت ممكن.');
        
        // إعادة تعيين النموذج
        contactForm.reset();
    });
}

// تأثير الظهور عند التمرير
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
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.speaker-card, .schedule-item, .stat-item, .contact-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// عداد الأرقام المتحركة
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + '+';
        }
    }, 16);
}

// تفعيل العدادات عند ظهور قسم الإحصائيات
const statsSection = document.querySelector('.about-stats');
if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = entry.target.querySelectorAll('.stat-number');
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.textContent);
                    if (!isNaN(target)) {
                        animateCounter(stat, target);
                    }
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statsObserver.observe(statsSection);
}

// إضافة تأثيرات تفاعلية إضافية
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// تحسين تجربة المستخدم على الأجهزة اللوحية والهواتف
if (window.innerWidth <= 768) {
    // إضافة تأثير اللمس للبطاقات
    document.querySelectorAll('.speaker-card, .schedule-item').forEach(card => {
        card.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.98)';
        });
        
        card.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
        });
    });
}
