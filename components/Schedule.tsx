'use client'

import { useState } from 'react'
import { FaClock, FaMapMarkerAlt, FaUser } from 'react-icons/fa'

export default function Schedule() {
  const [activeDay, setActiveDay] = useState(1)

  const schedule = {
    1: [
      {
        time: '09:00 - 09:30',
        title: 'التسجيل والاستقبال',
        location: 'القاعة الرئيسية',
        speaker: '',
        type: 'registration',
      },
      {
        time: '09:30 - 10:00',
        title: 'كلمة الافتتاح والترحيب',
        location: 'القاعة الرئيسية',
        speaker: 'اللجنة المنظمة',
        type: 'keynote',
      },
      {
        time: '10:00 - 11:00',
        title: 'مستقبل الذكاء الاصطناعي في العالم العربي',
        location: 'القاعة الرئيسية',
        speaker: 'د. أحمد الشريف',
        type: 'keynote',
      },
      {
        time: '11:00 - 11:30',
        title: 'استراحة وتواصل',
        location: 'صالة الاستراحة',
        speaker: '',
        type: 'break',
      },
      {
        time: '11:30 - 13:00',
        title: 'ورشة عمل: بناء تطبيقات الذكاء الاصطناعي',
        location: 'قاعة الورش',
        speaker: 'م. فاطمة الزهراء',
        type: 'workshop',
      },
      {
        time: '13:00 - 14:00',
        title: 'استراحة الغداء',
        location: 'صالة الطعام',
        speaker: '',
        type: 'break',
      },
      {
        time: '14:00 - 15:30',
        title: 'جلسة نقاشية: الأمن السيبراني في عصر الرقمنة',
        location: 'القاعة الثانية',
        speaker: 'د. محمد العلي',
        type: 'panel',
      },
      {
        time: '15:30 - 17:00',
        title: 'معرض الشركات الناشئة',
        location: 'صالة المعارض',
        speaker: 'أ. سارة المنصوري',
        type: 'exhibition',
      },
    ],
    2: [
      {
        time: '09:00 - 10:30',
        title: 'البلوك تشين والعملات الرقمية: الفرص والتحديات',
        location: 'القاعة الرئيسية',
        speaker: 'د. ليلى حسن',
        type: 'keynote',
      },
      {
        time: '10:30 - 11:00',
        title: 'استراحة وتواصل',
        location: 'صالة الاستراحة',
        speaker: '',
        type: 'break',
      },
      {
        time: '11:00 - 12:30',
        title: 'ورشة عمل: تطوير تطبيقات البلوك تشين',
        location: 'قاعة الورش',
        speaker: 'د. ليلى حسن',
        type: 'workshop',
      },
      {
        time: '12:30 - 13:30',
        title: 'استراحة الغداء',
        location: 'صالة الطعام',
        speaker: '',
        type: 'break',
      },
      {
        time: '13:30 - 15:00',
        title: 'الحوسبة السحابية وتطبيقات المؤسسات',
        location: 'القاعة الرئيسية',
        speaker: 'د. خالد البراك',
        type: 'keynote',
      },
      {
        time: '15:00 - 15:30',
        title: 'استراحة',
        location: 'صالة الاستراحة',
        speaker: '',
        type: 'break',
      },
      {
        time: '15:30 - 17:00',
        title: 'جلسة نقاشية: مستقبل العمل عن بُعد',
        location: 'القاعة الثانية',
        speaker: 'خبراء متعددون',
        type: 'panel',
      },
    ],
    3: [
      {
        time: '09:00 - 10:30',
        title: 'إنترنت الأشياء والمدن الذكية',
        location: 'القاعة الرئيسية',
        speaker: 'خبراء متعددون',
        type: 'keynote',
      },
      {
        time: '10:30 - 11:00',
        title: 'استراحة وتواصل',
        location: 'صالة الاستراحة',
        speaker: '',
        type: 'break',
      },
      {
        time: '11:00 - 12:30',
        title: 'ورشة عمل: بناء حلول IoT عملية',
        location: 'قاعة الورش',
        speaker: 'فريق تقني',
        type: 'workshop',
      },
      {
        time: '12:30 - 13:30',
        title: 'استراحة الغداء',
        location: 'صالة الطعام',
        speaker: '',
        type: 'break',
      },
      {
        time: '13:30 - 15:00',
        title: 'جلسة ختامية: التحديات والفرص المستقبلية',
        location: 'القاعة الرئيسية',
        speaker: 'جميع المتحدثين',
        type: 'keynote',
      },
      {
        time: '15:00 - 16:00',
        title: 'حفل الختام وتوزيع الشهادات',
        location: 'القاعة الرئيسية',
        speaker: 'اللجنة المنظمة',
        type: 'closing',
      },
    ],
  }

  const getTypeColor = (type: string) => {
    const colors: { [key: string]: string } = {
      registration: 'bg-gray-500',
      keynote: 'bg-primary-600',
      workshop: 'bg-secondary-600',
      break: 'bg-green-500',
      panel: 'bg-purple-600',
      exhibition: 'bg-orange-500',
      closing: 'bg-pink-600',
    }
    return colors[type] || 'bg-gray-500'
  }

  const getTypeLabel = (type: string) => {
    const labels: { [key: string]: string } = {
      registration: 'تسجيل',
      keynote: 'جلسة رئيسية',
      workshop: 'ورشة عمل',
      break: 'استراحة',
      panel: 'حلقة نقاش',
      exhibition: 'معرض',
      closing: 'ختام',
    }
    return labels[type] || type
  }

  return (
    <section id="schedule" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-primary-600 font-semibold text-lg mb-3 block">الجدول الزمني</span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
            برنامج المؤتمر
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            جدول شامل لجميع الفعاليات والجلسات على مدار ثلاثة أيام
          </p>
        </div>

        {/* Day Tabs */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {[1, 2, 3].map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 ${
                activeDay === day
                  ? 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-xl scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              اليوم {day === 1 ? 'الأول' : day === 2 ? 'الثاني' : 'الثالث'}
              <span className="block text-sm mt-1">
                {day === 1 ? '15 مارس' : day === 2 ? '16 مارس' : '17 مارس'}
              </span>
            </button>
          ))}
        </div>

        {/* Schedule Items */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            {schedule[activeDay as keyof typeof schedule].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
              >
                <div className="flex flex-col md:flex-row">
                  {/* Time */}
                  <div className="bg-gradient-to-br from-primary-600 to-secondary-600 text-white p-6 md:w-48 flex flex-col justify-center items-center md:items-start">
                    <FaClock className="text-2xl mb-2" />
                    <div className="text-2xl font-bold text-center md:text-right">{item.time}</div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-6">
                    <div className="flex items-start gap-4 mb-3">
                      <span className={`${getTypeColor(item.type)} text-white text-xs px-3 py-1 rounded-full font-semibold`}>
                        {getTypeLabel(item.type)}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                    <div className="flex flex-wrap gap-6 text-gray-600">
                      {item.location && (
                        <div className="flex items-center gap-2">
                          <FaMapMarkerAlt className="text-primary-600" />
                          <span>{item.location}</span>
                        </div>
                      )}
                      {item.speaker && (
                        <div className="flex items-center gap-2">
                          <FaUser className="text-secondary-600" />
                          <span>{item.speaker}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Download Schedule */}
        <div className="text-center mt-12">
          <button className="bg-white text-primary-600 border-2 border-primary-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-primary-600 hover:text-white transition-all duration-300">
            تحميل الجدول الكامل PDF
          </button>
        </div>
      </div>
    </section>
  )
}
