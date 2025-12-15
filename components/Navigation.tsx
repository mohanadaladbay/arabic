import { useState } from 'react'
import styles from '@/styles/Navigation.module.css'

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  return (
    <nav className={styles.nav}>
      <div className={`container ${styles.navContainer}`}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>🎯</span>
          <span className={styles.logoText}>المؤتمر العربي</span>
        </div>

        <button 
          className={styles.menuToggle}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="قائمة التنقل"
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>

        <ul className={`${styles.navLinks} ${isMenuOpen ? styles.navLinksOpen : ''}`}>
          <li><a onClick={() => scrollToSection('home')}>الرئيسية</a></li>
          <li><a onClick={() => scrollToSection('about')}>عن المؤتمر</a></li>
          <li><a onClick={() => scrollToSection('speakers')}>المتحدثون</a></li>
          <li><a onClick={() => scrollToSection('schedule')}>الجدول</a></li>
          <li><a onClick={() => scrollToSection('contact')}>التواصل</a></li>
          <li>
            <button 
              className={styles.registerBtn}
              onClick={() => scrollToSection('registration')}
            >
              سجل الآن
            </button>
          </li>
        </ul>
      </div>
    </nav>
  )
}
