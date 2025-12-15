import styles from '@/styles/Hero.module.css'

export default function Hero() {
  const scrollToRegistration = () => {
    const element = document.getElementById('registration')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className={styles.hero}>
      <div className="container">
        <div className={styles.heroContent}>
          <div className={styles.badge}>
            <span>🎉</span>
            <span>15-17 مارس 2025</span>
          </div>
          <h1 className={styles.title}>
            المؤتمر العربي للتكنولوجيا
            <span className={styles.highlight}> والابتكار</span>
          </h1>
          <p className={styles.subtitle}>
            ثلاثة أيام من الإلهام والتعلم والتواصل مع أبرز خبراء التكنولوجيا في العالم العربي
          </p>
          <div className={styles.heroInfo}>
            <div className={styles.infoItem}>
              <span className={styles.icon}>📍</span>
              <div>
                <div className={styles.infoLabel}>الموقع</div>
                <div className={styles.infoValue}>دبي، الإمارات العربية المتحدة</div>
              </div>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.icon}>🎤</span>
              <div>
                <div className={styles.infoLabel}>المتحدثون</div>
                <div className={styles.infoValue}>+50 خبير عالمي</div>
              </div>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.icon}>👥</span>
              <div>
                <div className={styles.infoLabel}>الحضور</div>
                <div className={styles.infoValue}>+1000 مشارك</div>
              </div>
            </div>
          </div>
          <div className={styles.ctaButtons}>
            <button className="btn btn-primary" onClick={scrollToRegistration}>
              سجل الآن
            </button>
            <button className="btn btn-secondary">
              تحميل البرنامج
            </button>
          </div>
        </div>
      </div>
      <div className={styles.heroBackground}>
        <div className={styles.backgroundShape1}></div>
        <div className={styles.backgroundShape2}></div>
        <div className={styles.backgroundShape3}></div>
      </div>
    </section>
  )
}
