import { FaClock, FaMapMarkerAlt } from 'react-icons/fa'

const Schedule = () => {
  const scheduleData = [
    {
      day: 'اليوم الأول - 15 مارس 2025',
      sessions: [
        {
          time: '09:00 - 09:30',
          title: 'التسجيل والاستقبال',
          speaker: '',
          location: 'القاعة الرئيسية',
          type: 'registration'
        },
        {
          time: '09:30 - 10:30',
          title: 'حفل الافتتاح والكلمة الترحيبية',
          speaker: 'د. أحمد محمد',
          location: 'القاعة الرئيسية',
          type: 'keynote'
        },
        {
          time: '10:30 - 11:30',
          title: 'الذكاء الاصطناعي: الحاضر والمستقبل',
          speaker: 'د. سارة العلي',
          location: 'القاعة الرئيسية',
          type: 'talk'
        },
        {
          time: '11:30 - 12:00',
          title: 'استراحة وتواصل',
          speaker: '',
          location: 'منطقة الاستراحة',
          type: 'break'
        },
        {
          time: '12:00 - 13:00',
          title: 'ورشة عمل: تطوير تطبيقات الويب الحديثة',
          speaker: 'م. محمد الشمري',
          location: 'قاعة الورش',
          type: 'workshop'
        }
      ]
    },
    {
      day: 'اليوم الثاني - 16 مارس 2025',
      sessions: [
        {
          time: '09:00 - 10:00',
          title: 'الأمن السيبراني في العصر الرقمي',
          speaker: 'د. خالد السعيد',
          location: 'القاعة الرئيسية',
          type: 'talk'
        },
        {
          time: '10:00 - 11:00',
          title: 'إنترنت الأشياء والمدن الذكية',
          speaker: 'د. ليلى أحمد',
          location: 'القاعة الرئيسية',
          type: 'talk'
        },
        {
          time: '11:00 - 11:30',
          title: 'استراحة وتواصل',
          speaker: '',
          location: 'منطقة الاستراحة',
          type: 'break'
        },
        {
          time: '11:30 - 13:00',
          title: 'جلسة نقاش: مستقبل التحول الرقمي',
          speaker: 'عدة متحدثين',
          location: 'القاعة الرئيسية',
          type: 'panel'
        }
      ]
    },
    {
      day: 'اليوم الثالث - 17 مارس 2025',
      sessions: [
        {
          time: '09:00 - 10:30',
          title: 'البلوك تشين والعملات الرقمية',
          speaker: 'د. عمر الحسن',
          location: 'القاعة الرئيسية',
          type: 'talk'
        },
        {
          time: '10:30 - 11:00',
          title: 'استراحة وتواصل',
          speaker: '',
          location: 'منطقة الاستراحة',
          type: 'break'
        },
        {
          time: '11:00 - 12:30',
          title: 'ورشة عمل: الحوسبة السحابية',
          speaker: 'م. فاطمة الزهراني',
          location: 'قاعة الورش',
          type: 'workshop'
        },
        {
          time: '12:30 - 13:30',
          title: 'حفل الختام وتوزيع الشهادات',
          speaker: '',
          location: 'القاعة الرئيسية',
          type: 'closing'
        }
      ]
    }
  ]

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'keynote':
        return 'bg-gradient-to-r from-purple-500 to-purple-600'
      case 'talk':
        return 'bg-gradient-to-r from-primary-500 to-primary-600'
      case 'workshop':
        return 'bg-gradient-to-r from-green-500 to-green-600'
      case 'panel':
        return 'bg-gradient-to-r from-orange-500 to-orange-600'
      case 'break':
        return 'bg-gradient-to-r from-gray-400 to-gray-500'
      case 'registration':
      case 'closing':
        return 'bg-gradient-to-r from-secondary-500 to-secondary-600'
      default:
        return 'bg-gradient-to-r from-primary-500 to-primary-600'
    }
  }

  return (
    <section id="schedule" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">الجدول الزمني</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            برنامج شامل على مدار ثلاثة أيام مليء بالجلسات الملهمة وورش العمل التفاعلية
          </p>
        </div>

        {/* Schedule */}
        <div className="space-y-12">
          {scheduleData.map((day, dayIndex) => (
            <div key={dayIndex} className="bg-white rounded-2xl card-shadow-lg p-8">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 pb-4 border-b-2 border-primary-200">
                {day.day}
              </h3>
              <div className="space-y-4">
                {day.sessions.map((session, sessionIndex) => (
                  <div
                    key={sessionIndex}
                    className="flex flex-col md:flex-row gap-4 p-6 rounded-xl hover:bg-gray-50 transition-colors duration-200"
                  >
                    <div className="md:w-40 flex-shrink-0">
                      <div className={`${getTypeColor(session.type)} text-white px-4 py-2 rounded-lg text-center font-semibold flex items-center justify-center gap-2`}>
                        <FaClock size={16} />
                        <span>{session.time}</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-gray-800 mb-2">{session.title}</h4>
                      {session.speaker && (
                        <p className="text-primary-600 font-semibold mb-1">{session.speaker}</p>
                      )}
                      <div className="flex items-center gap-2 text-gray-600">
                        <FaMapMarkerAlt size={14} />
                        <span>{session.location}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Schedule
