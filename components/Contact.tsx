import styles from '@/styles/Contact.module.css'

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title">تواصل معنا</h2>
        <p className="section-subtitle">
          نحن هنا للإجابة على جميع استفساراتك
        </p>

        <div className={styles.contactGrid}>
          <div className={styles.contactInfo}>
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>📍</div>
              <h3 className={styles.infoTitle}>الموقع</h3>
              <p className={styles.infoText}>
                مركز دبي التجاري العالمي<br />
                دبي، الإمارات العربية المتحدة
              </p>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>📧</div>
              <h3 className={styles.infoTitle}>البريد الإلكتروني</h3>
              <p className={styles.infoText}>
                info@arabtech-conference.com<br />
                support@arabtech-conference.com
              </p>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>📞</div>
              <h3 className={styles.infoTitle}>الهاتف</h3>
              <p className={styles.infoText}>
                +971 4 XXX XXXX<br />
                +971 50 XXX XXXX (واتساب)
              </p>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>⏰</div>
              <h3 className={styles.infoTitle}>ساعات العمل</h3>
              <p className={styles.infoText}>
                الأحد - الخميس: 9:00 - 18:00<br />
                الجمعة - السبت: مغلق
              </p>
            </div>
          </div>

          <div className={styles.mapContainer}>
            <div className={styles.map}>
              <div className={styles.mapPlaceholder}>
                <div className={styles.mapIcon}>🗺️</div>
                <h3>مركز دبي التجاري العالمي</h3>
                <p>دبي، الإمارات العربية المتحدة</p>
                <div className={styles.mapButtons}>
                  <button className={styles.mapButton}>
                    📍 عرض على خرائط جوجل
                  </button>
                  <button className={styles.mapButton}>
                    🚗 احصل على الاتجاهات
                  </button>
                </div>
              </div>
            </div>
            
            <div className={styles.socialLinks}>
              <h3 className={styles.socialTitle}>تابعنا على</h3>
              <div className={styles.socialIcons}>
                <a href="#" className={styles.socialIcon} aria-label="تويتر">
                  <span>🐦</span>
                </a>
                <a href="#" className={styles.socialIcon} aria-label="لينكد إن">
                  <span>💼</span>
                </a>
                <a href="#" className={styles.socialIcon} aria-label="إنستغرام">
                  <span>📷</span>
                </a>
                <a href="#" className={styles.socialIcon} aria-label="فيسبوك">
                  <span>📘</span>
                </a>
                <a href="#" className={styles.socialIcon} aria-label="يوتيوب">
                  <span>📺</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
