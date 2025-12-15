import styles from '@/styles/Footer.module.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <div className={styles.footerLogo}>
              <span className={styles.logoIcon}>🎯</span>
              <span className={styles.logoText}>المؤتمر العربي</span>
            </div>
            <p className={styles.footerDescription}>
              المؤتمر العربي للتكنولوجيا والابتكار - حدث استثنائي يجمع قادة الفكر 
              والمبتكرين في عالم التكنولوجيا من جميع أنحاء العالم العربي.
            </p>
            <div className={styles.socialLinks}>
              <a href="#" className={styles.socialLink}>🐦</a>
              <a href="#" className={styles.socialLink}>💼</a>
              <a href="#" className={styles.socialLink}>📷</a>
              <a href="#" className={styles.socialLink}>📘</a>
              <a href="#" className={styles.socialLink}>📺</a>
            </div>
          </div>

          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>روابط سريعة</h3>
            <ul className={styles.footerLinks}>
              <li><a href="#home">الرئيسية</a></li>
              <li><a href="#about">عن المؤتمر</a></li>
              <li><a href="#speakers">المتحدثون</a></li>
              <li><a href="#schedule">الجدول</a></li>
              <li><a href="#registration">التسجيل</a></li>
              <li><a href="#contact">التواصل</a></li>
            </ul>
          </div>

          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>معلومات إضافية</h3>
            <ul className={styles.footerLinks}>
              <li><a href="#">سياسة الخصوصية</a></li>
              <li><a href="#">الشروط والأحكام</a></li>
              <li><a href="#">سياسة الإلغاء</a></li>
              <li><a href="#">الأسئلة الشائعة</a></li>
              <li><a href="#">الرعاة والشركاء</a></li>
              <li><a href="#">مركز المساعدة</a></li>
            </ul>
          </div>

          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>تواصل معنا</h3>
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <span className={styles.contactIcon}>📍</span>
                <span>دبي، الإمارات العربية المتحدة</span>
              </div>
              <div className={styles.contactItem}>
                <span className={styles.contactIcon}>📧</span>
                <span>info@arabtech-conference.com</span>
              </div>
              <div className={styles.contactItem}>
                <span className={styles.contactIcon}>📞</span>
                <span>+971 4 XXX XXXX</span>
              </div>
            </div>
            <div className={styles.newsletter}>
              <p className={styles.newsletterText}>اشترك في النشرة الإخبارية</p>
              <div className={styles.newsletterForm}>
                <input 
                  type="email" 
                  placeholder="بريدك الإلكتروني"
                  className={styles.newsletterInput}
                />
                <button className={styles.newsletterButton}>اشترك</button>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p className={styles.copyright}>
            © {currentYear} المؤتمر العربي للتكنولوجيا والابتكار. جميع الحقوق محفوظة.
          </p>
          <button className={styles.scrollTop} onClick={scrollToTop}>
            ⬆️ العودة للأعلى
          </button>
        </div>
      </div>
    </footer>
  )
}
