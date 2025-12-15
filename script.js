// التنقل السلس
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // إغلاق القائمة المتنقلة على الهواتف
            navMenu.classList.remove('active');
        }
    });
});

// القائمة المتنقلة للهواتف
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// إغلاق القائمة عند النقر خارجها
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
    }
});

// تغيير لون شريط التنقل عند التمرير
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// التبويبات في قسم البرنامج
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
        daySchedules.forEach(schedule => {
            schedule.classList.remove('active');
        });
        
        // إظهار الجدول المحدد
        const targetSchedule = document.getElementById(targetDay);
        if (targetSchedule) {
            targetSchedule.classList.add('active');
        }
    });
});

// نموذج التسجيل
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(registerForm);
        const data = Object.fromEntries(formData);
        
        // هنا يمكنك إرسال البيانات إلى الخادم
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
        
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // هنا يمكنك إرسال البيانات إلى الخادم
        console.log('رسالة الاتصال:', data);
        
        // عرض رسالة نجاح
        alert('شكراً لك! تم استلام رسالتك بنجاح. سنرد عليك في أقرب وقت ممكن.');
        
        // إعادة تعيين النموذج
        contactForm.reset();
    });
}

// إضافة تأثيرات التمرير (Scroll Animations)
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

// تطبيق التأثيرات على العناصر
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.speaker-card, .schedule-item, .stat-item');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// تحديث التاريخ الديناميكي
const updateDate = () => {
    const dateElement = document.querySelector('.hero-date');
    if (dateElement) {
        // يمكنك تحديث التاريخ هنا
        // const today = new Date();
        // dateElement.textContent = `تاريخ اليوم: ${today.toLocaleDateString('ar-EG')}`;
    }
};

// تحديث التاريخ عند تحميل الصفحة
updateDate();

// إضافة تأثيرات تفاعلية للبطاقات
document.querySelectorAll('.speaker-card, .stat-item').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// تحسين تجربة المستخدم للنماذج
document.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
        this.parentElement.style.transition = 'transform 0.2s ease';
    });
    
    field.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
});
