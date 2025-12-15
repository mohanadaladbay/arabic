import styles from '@/styles/About.module.css'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">عن المؤتمر</h2>
        <p className="section-subtitle">
          حدث استثنائي يجمع قادة الفكر والمبتكرين في عالم التكنولوجيا
        </p>

        <div className={styles.features}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🚀</div>
            <h3 className={styles.featureTitle}>الابتكار</h3>
            <p className={styles.featureText}>
              استكشف أحدث الابتكارات التكنولوجية والحلول الذكية التي تشكل مستقبل المنطقة العربية
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🤝</div>
            <h3 className={styles.featureTitle}>التواصل</h3>
            <p className={styles.featureText}>
              فرصة فريدة للتواصل مع خبراء الصناعة ورواد الأعمال والمستثمرين من جميع أنحاء العالم
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>📚</div>
            <h3 className={styles.featureTitle}>التعلم</h3>
            <p className={styles.featureText}>
              ورش عمل تفاعلية وجلسات حوارية مع أبرز الخبراء لتطوير مهاراتك ومعرفتك
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🎯</div>
            <h3 className={styles.featureTitle}>الفرص</h3>
            <p className={styles.featureText}>
              اكتشف فرص الاستثمار والشراكات وتعرف على أحدث المشاريع والشركات الناشئة
            </p>
          </div>
        </div>

        <div className={styles.stats}>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>50+</div>
            <div className={styles.statLabel}>متحدث عالمي</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>30+</div>
            <div className={styles.statLabel}>ورشة عمل</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>1000+</div>
            <div className={styles.statLabel}>مشارك</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>20+</div>
            <div className={styles.statLabel}>دولة</div>
          </div>
        </div>
      </div>
    </section>
  )
}
