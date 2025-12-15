import styles from '@/styles/Speakers.module.css'

export default function Speakers() {
  const speakers = [
    {
      name: 'د. أحمد المحمدي',
      title: 'خبير الذكاء الاصطناعي',
      company: 'جامعة الملك عبدالله للعلوم والتقنية',
      image: '👨‍💼',
      specialization: 'الذكاء الاصطناعي والتعلم الآلي'
    },
    {
      name: 'م. سارة العلي',
      title: 'مديرة التكنولوجيا',
      company: 'شركة الابتكار التقني',
      image: '👩‍💼',
      specialization: 'الحوسبة السحابية والأمن السيبراني'
    },
    {
      name: 'د. محمد الشمري',
      title: 'رائد أعمال تقني',
      company: 'مؤسس TechStartup',
      image: '👨‍💻',
      specialization: 'ريادة الأعمال والشركات الناشئة'
    },
    {
      name: 'م. فاطمة حسن',
      title: 'مهندسة برمجيات أول',
      company: 'Microsoft',
      image: '👩‍💻',
      specialization: 'تطوير البرمجيات وDevOps'
    },
    {
      name: 'د. خالد الراشد',
      title: 'باحث في البلوك تشين',
      company: 'معهد التكنولوجيا المتقدمة',
      image: '👨‍🔬',
      specialization: 'تقنية البلوك تشين والعملات الرقمية'
    },
    {
      name: 'م. نورة القحطاني',
      title: 'خبيرة تجربة المستخدم',
      company: 'Google',
      image: '👩‍🎨',
      specialization: 'تصميم تجربة المستخدم والواجهات'
    }
  ]

  return (
    <section id="speakers" className={`section ${styles.speakersSection}`}>
      <div className="container">
        <h2 className="section-title">المتحدثون المميزون</h2>
        <p className="section-subtitle">
          تعرف على نخبة من الخبراء والقادة في مجال التكنولوجيا والابتكار
        </p>

        <div className={styles.speakersGrid}>
          {speakers.map((speaker, index) => (
            <div key={index} className={styles.speakerCard}>
              <div className={styles.speakerImage}>{speaker.image}</div>
              <div className={styles.speakerInfo}>
                <h3 className={styles.speakerName}>{speaker.name}</h3>
                <p className={styles.speakerTitle}>{speaker.title}</p>
                <p className={styles.speakerCompany}>{speaker.company}</p>
                <div className={styles.speakerSpecialization}>
                  <span className={styles.badge}>{speaker.specialization}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
