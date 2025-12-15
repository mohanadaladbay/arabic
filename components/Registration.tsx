import { useState } from 'react'
import styles from '@/styles/Registration.module.css'

export default function Registration() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    job: '',
    ticketType: 'standard'
  })

  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <section id="registration" className={`section ${styles.registrationSection}`}>
      <div className="container">
        <h2 className="section-title">التسجيل في المؤتمر</h2>
        <p className="section-subtitle">
          سجل الآن وكن جزءاً من هذا الحدث الاستثنائي
        </p>

        <div className={styles.registrationContent}>
          <div className={styles.ticketTypes}>
            <div className={styles.ticketCard}>
              <div className={styles.ticketHeader}>
                <h3 className={styles.ticketName}>التذكرة العادية</h3>
                <div className={styles.ticketPrice}>
                  <span className={styles.price}>$299</span>
                  <span className={styles.period}>/ للمؤتمر كاملاً</span>
                </div>
              </div>
              <ul className={styles.ticketFeatures}>
                <li>✓ حضور جميع الجلسات</li>
                <li>✓ الوصول إلى صالة المعارض</li>
                <li>✓ وجبات الغداء والاستراحات</li>
                <li>✓ شهادة حضور</li>
                <li>✓ حقيبة المؤتمر</li>
              </ul>
            </div>

            <div className={`${styles.ticketCard} ${styles.ticketCardFeatured}`}>
              <div className={styles.popularBadge}>الأكثر طلباً</div>
              <div className={styles.ticketHeader}>
                <h3 className={styles.ticketName}>التذكرة المميزة</h3>
                <div className={styles.ticketPrice}>
                  <span className={styles.price}>$499</span>
                  <span className={styles.period}>/ للمؤتمر كاملاً</span>
                </div>
              </div>
              <ul className={styles.ticketFeatures}>
                <li>✓ جميع مميزات التذكرة العادية</li>
                <li>✓ ورش عمل حصرية</li>
                <li>✓ جلسات خاصة مع المتحدثين</li>
                <li>✓ أولوية في الجلوس</li>
                <li>✓ عشاء التواصل الخاص</li>
                <li>✓ مواد تدريبية حصرية</li>
              </ul>
            </div>

            <div className={styles.ticketCard}>
              <div className={styles.ticketHeader}>
                <h3 className={styles.ticketName}>تذكرة المجموعة</h3>
                <div className={styles.ticketPrice}>
                  <span className={styles.price}>$249</span>
                  <span className={styles.period}>/ للشخص (5+ أشخاص)</span>
                </div>
              </div>
              <ul className={styles.ticketFeatures}>
                <li>✓ خصم 15% على التذكرة العادية</li>
                <li>✓ حضور جميع الجلسات</li>
                <li>✓ وجبات الغداء والاستراحات</li>
                <li>✓ شهادات حضور</li>
                <li>✓ حقائب المؤتمر</li>
              </ul>
            </div>
          </div>

          <div className={styles.registrationForm}>
            <form onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label htmlFor="name">الاسم الكامل *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="أدخل اسمك الكامل"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">البريد الإلكتروني *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="example@email.com"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="phone">رقم الهاتف *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="+966 XX XXX XXXX"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="company">الشركة / الجهة</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="اسم الشركة أو الجهة"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="job">المسمى الوظيفي</label>
                <input
                  type="text"
                  id="job"
                  name="job"
                  value={formData.job}
                  onChange={handleChange}
                  placeholder="مسماك الوظيفي"
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="ticketType">نوع التذكرة *</label>
                <select
                  id="ticketType"
                  name="ticketType"
                  value={formData.ticketType}
                  onChange={handleChange}
                  required
                >
                  <option value="standard">التذكرة العادية - $299</option>
                  <option value="premium">التذكرة المميزة - $499</option>
                  <option value="group">تذكرة المجموعة - $249</option>
                </select>
              </div>

              {submitted && (
                <div className={styles.successMessage}>
                  ✓ تم إرسال طلب التسجيل بنجاح! سنتواصل معك قريباً.
                </div>
              )}

              <button type="submit" className={`btn btn-primary ${styles.submitBtn}`}>
                تأكيد التسجيل
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
