'use client'

import { FaLightbulb, FaRocket, FaHandshake, FaTrophy } from 'react-icons/fa'

export default function About() {
  const features = [
    {
      icon: <FaLightbulb className="text-5xl text-primary-600" />,
      title: 'الابتكار والإبداع',
      description: 'استكشف أحدث الابتكارات التقنية والحلول الإبداعية التي تشكل مستقبل التكنولوجيا في المنطقة العربية',
    },
    {
      icon: <FaRocket className="text-5xl text-secondary-600" />,
      title: 'التقنيات المتقدمة',
      description: 'تعرف على أحدث تطورات الذكاء الاصطناعي، البلوك تشين، إنترنت الأشياء والحوسبة السحابية',
    },
    {
      icon: <FaHandshake className="text-5xl text-primary-600" />,
      title: 'التواصل والشراكات',
      description: 'فرصة فريدة للتواصل مع قادة الصناعة ورواد الأعمال والمستثمرين من جميع أنحاء العالم',
    },
    {
      icon: <FaTrophy className="text-5xl text-secondary-600" />,
      title: 'التميز والجودة',
      description: 'محتوى عالي الجودة من متحدثين خبراء وورش عمل تفاعلية تقدم قيمة حقيقية للمشاركين',
    },
  ]

  const topics = [
    'الذكاء الاصطناعي والتعلم الآلي',
    'تقنية البلوك تشين والعملات الرقمية',
    'إنترنت الأشياء والمدن الذكية',
    'الأمن السيبراني وحماية البيانات',
    'الحوسبة السحابية والبنية التحتية',
    'التحول الرقمي للشركات',
    'الواقع الافتراضي والمعزز',
    'تطوير التطبيقات والويب',
  ]

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-primary-600 font-semibold text-lg mb-3 block">عن المؤتمر</span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
            ملتقى الخبراء والمبتكرين
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            يجمع المؤتمر العربي الدولي للتكنولوجيا والابتكار نخبة من الخبراء والمتخصصين في مجال التقنية
            لمشاركة المعرفة والخبرات وبناء شراكات استراتيجية تدفع عجلة التطور التقني في المنطقة العربية
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
            >
              <div className="mb-5">{feature.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Topics Section */}
        <div className="bg-gradient-to-br from-primary-600 to-secondary-600 rounded-3xl p-12 md:p-16 text-white">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-black mb-4 text-center">
              المحاور الرئيسية للمؤتمر
            </h3>
            <p className="text-center text-gray-100 mb-10 text-lg">
              يغطي المؤتمر مجموعة واسعة من المواضيع التقنية الحديثة
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {topics.map((topic, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 hover:bg-white/20 transition-all duration-300 flex items-center gap-4"
                >
                  <div className="w-2 h-2 bg-yellow-300 rounded-full flex-shrink-0"></div>
                  <span className="text-lg font-medium">{topic}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
            <div className="text-5xl font-black text-primary-600 mb-3">3 أيام</div>
            <div className="text-xl text-gray-700 font-semibold">من المحتوى الثري</div>
          </div>
          <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
            <div className="text-5xl font-black text-secondary-600 mb-3">50+</div>
            <div className="text-xl text-gray-700 font-semibold">جلسة وورشة عمل</div>
          </div>
          <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
            <div className="text-5xl font-black text-primary-600 mb-3">15</div>
            <div className="text-xl text-gray-700 font-semibold">دولة عربية</div>
          </div>
        </div>
      </div>
    </section>
  )
}
