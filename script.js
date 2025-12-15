// شريط التنقل المتحرك
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// قائمة الهاتف المحمول
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// إغلاق القائمة عند النقر على رابط
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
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

// علامات التبويب للبرنامج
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
        
        const formData = new FormData(registerForm);
        const data = Object.fromEntries(formData);
        
        // محاكاة إرسال البيانات
        alert('شكراً لك! تم استلام طلب التسجيل بنجاح. سنتواصل معك قريباً.');
        
        // إعادة تعيين النموذج
        registerForm.reset();
        
        // يمكنك هنا إضافة كود لإرسال البيانات إلى الخادم
        console.log('بيانات التسجيل:', data);
    });
}

// نموذج الاتصال
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // محاكاة إرسال الرسالة
        alert('شكراً لك! تم استلام رسالتك بنجاح. سنرد عليك في أقرب وقت ممكن.');
        
        // إعادة تعيين النموذج
        contactForm.reset();
        
        // يمكنك هنا إضافة كود لإرسال البيانات إلى الخادم
        console.log('رسالة الاتصال:', data);
    });
}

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
const animatedElements = document.querySelectorAll('.schedule-item, .speaker-card, .stat-item');
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// تحديث حالة القائمة النشطة أثناء التمرير
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset + 100;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// تأثير الكتابة للعنوان الرئيسي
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
    
    // بدء تأثير الكتابة بعد تحميل الصفحة
    setTimeout(typeWriter, 500);
}

// إضافة تأثير hover للمتحدثين
const speakerCards = document.querySelectorAll('.speaker-card');
speakerCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// تحسين أداء التمرير
let ticking = false;

function updateOnScroll() {
    // تحديثات التمرير هنا
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
    }
});
