import { useState } from 'react'
import styles from '@/styles/Schedule.module.css'

export default function Schedule() {
  const [activeDay, setActiveDay] = useState(1)

  const schedule = {
    1: [
      {
        time: '09:00 - 10:00',
        title: 'الافتتاح والكلمة الترحيبية',
        speaker: 'د. أحمد المحمدي',
        type: 'افتتاح',
        location: 'القاعة الرئيسية'
      },
      {
        time: '10:00 - 11:30',
        title: 'الذكاء الاصطناعي: الحاضر والمستقبل',
        speaker: 'د. أحمد المحمدي',
        type: 'محاضرة',
        location: 'القاعة الرئيسية'
      },
      {
        time: '11:30 - 12:00',
        title: 'استراحة وتواصل',
        type: 'استراحة',
        location: 'صالة المعارض'
      },
      {
        time: '12:00 - 13:30',
        title: 'ورشة عمل: تطوير تطبيقات الويب الحديثة',
        speaker: 'م. فاطمة حسن',
        type: 'ورشة عمل',
        location: 'القاعة A'
      },
      {
        time: '13:30 - 14:30',
        title: 'استراحة الغداء',
        type: 'استراحة',
        location: 'المطعم الرئيسي'
      },
      {
        time: '14:30 - 16:00',
        title: 'الأمن السيبراني في العصر الرقمي',
        speaker: 'م. سارة العلي',
        type: 'محاضرة',
        location: 'القاعة الرئيسية'
      }
    ],
    2: [
      {
        time: '09:00 - 10:30',
        title: 'البلوك تشين والعملات الرقمية',
        speaker: 'د. خالد الراشد',
        type: 'محاضرة',
        location: 'القاعة الرئيسية'
      },
      {
        time: '10:30 - 11:00',
        title: 'استراحة وتواصل',
        type: 'استراحة',
        location: 'صالة المعارض'
      },
      {
        time: '11:00 - 12:30',
        title: 'ورشة عمل: تصميم تجربة المستخدم',
        speaker: 'م. نورة القحطاني',
        type: 'ورشة عمل',
        location: 'القاعة B'
      },
      {
        time: '12:30 - 13:30',
        title: 'استراحة الغداء',
        type: 'استراحة',
        location: 'المطعم الرئيسي'
      },
      {
        time: '13:30 - 15:00',
        title: 'ريادة الأعمال التقنية',
        speaker: 'د. محمد الشمري',
        type: 'محاضرة',
        location: 'القاعة الرئيسية'
      },
      {
        time: '15:00 - 16:30',
        title: 'جلسة نقاشية: مستقبل التكنولوجيا في العالم العربي',
        speaker: 'جميع المتحدثين',
        type: 'نقاش',
        location: 'القاعة الرئيسية'
      }
    ],
    3: [
      {
        time: '09:00 - 10:30',
        title: 'الحوسبة السحابية والتحول الرقمي',
        speaker: 'م. سارة العلي',
        type: 'محاضرة',
        location: 'القاعة الرئيسية'
      },
      {
        time: '10:30 - 11:00',
        title: 'استراحة وتواصل',
        type: 'استراحة',
        location: 'صالة المعارض'
      },
      {
        time: '11:00 - 12:30',
        title: 'ورشة عمل: DevOps وأفضل الممارسات',
        speaker: 'م. فاطمة حسن',
        type: 'ورشة عمل',
        location: 'القاعة A'
      },
      {
        time: '12:30 - 13:30',
        title: 'استراحة الغداء',
        type: 'استراحة',
        location: 'المطعم الرئيسي'
      },
      {
        time: '13:30 - 15:00',
        title: 'عروض الشركات الناشئة',
        type: 'عرض',
        location: 'القاعة الرئيسية'
      },
      {
        time: '15:00 - 16:00',
        title: 'الختام وتوزيع الجوائز',
        type: 'ختام',
        location: 'القاعة الرئيسية'
      }
    ]
  }

  const getTypeColor = (type: string) => {
    const colors: { [key: string]: string } = {
      'افتتاح': '#10b981',
      'محاضرة': '#2563eb',
      'ورشة عمل': '#7c3aed',
      'استراحة': '#6b7280',
      'نقاش': '#f59e0b',
      'عرض': '#ef4444',
      'ختام': '#10b981'
    }
    return colors[type] || '#6b7280'
  }

  return (
    <section id="schedule" className="section">
      <div className="container">
        <h2 className="section-title">جدول الفعاليات</h2>
        <p className="section-subtitle">
          برنامج غني ومتنوع على مدار ثلاثة أيام
        </p>

        <div className={styles.dayTabs}>
          {[1, 2, 3].map((day) => (
            <button
              key={day}
              className={`${styles.dayTab} ${activeDay === day ? styles.dayTabActive : ''}`}
              onClick={() => setActiveDay(day)}
            >
              <div className={styles.dayNumber}>اليوم {day}</div>
              <div className={styles.dayDate}>
                {day === 1 && '15 مارس'}
                {day === 2 && '16 مارس'}
                {day === 3 && '17 مارس'}
              </div>
            </button>
          ))}
        </div>

        <div className={styles.scheduleList}>
          {schedule[activeDay as keyof typeof schedule].map((item, index) => (
            <div key={index} className={styles.scheduleItem}>
              <div className={styles.scheduleTime}>
                <span className={styles.timeIcon}>🕐</span>
                <span>{item.time}</span>
              </div>
              <div className={styles.scheduleContent}>
                <div className={styles.scheduleHeader}>
                  <h3 className={styles.scheduleTitle}>{item.title}</h3>
                  <span 
                    className={styles.scheduleType}
                    style={{ backgroundColor: getTypeColor(item.type) }}
                  >
                    {item.type}
                  </span>
                </div>
                {item.speaker && (
                  <p className={styles.scheduleSpeaker}>
                    <span className={styles.speakerIcon}>👤</span>
                    {item.speaker}
                  </p>
                )}
                <p className={styles.scheduleLocation}>
                  <span className={styles.locationIcon}>📍</span>
                  {item.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
