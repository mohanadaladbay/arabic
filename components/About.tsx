import { FaLightbulb, FaUsers, FaRocket, FaGlobe } from 'react-icons/fa'

const About = () => {
  const features = [
    {
      icon: <FaLightbulb size={32} />,
      title: 'ابتكار متقدم',
      description: 'استكشف أحدث الابتكارات والتقنيات المتطورة التي تشكل مستقبل الصناعة'
    },
    {
      icon: <FaUsers size={32} />,
      title: 'تواصل فعال',
      description: 'تواصل مع قادة الفكر والخبراء والمبتكرين من جميع أنحاء العالم'
    },
    {
      icon: <FaRocket size={32} />,
      title: 'فرص نمو',
      description: 'اكتشف فرص جديدة للنمو والتطور في مجال التكنولوجيا والأعمال'
    },
    {
      icon: <FaGlobe size={32} />,
      title: 'رؤية عالمية',
      description: 'احصل على منظور عالمي حول التحديات والحلول التكنولوجية الحديثة'
    }
  ]

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">عن المؤتمر</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            المؤتمر الدولي للتكنولوجيا والابتكار هو حدث سنوي رائد يجمع الخبراء والمبتكرين 
            والقادة من مختلف القطاعات لمناقشة أحدث الاتجاهات والتحديات في عالم التكنولوجيا
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-primary-50 to-secondary-50 p-8 rounded-xl card-shadow hover:card-shadow-lg transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mb-4 text-primary-600">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-8 md:p-12 text-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">لماذا تحضر المؤتمر؟</h3>
              <p className="text-lg leading-relaxed mb-6">
                يقدم المؤتمر فرصة فريدة للمشاركين للتعلم من الخبراء العالميين، واكتشاف أحدث 
                التقنيات، وبناء علاقات مهنية قوية في بيئة ملهمة ومحفزة للإبداع والابتكار.
              </p>
            </div>
            <div className="space-y-4">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm p-4 rounded-lg">
                <h4 className="font-semibold mb-2">✓ جلسات تفاعلية مع الخبراء</h4>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm p-4 rounded-lg">
                <h4 className="font-semibold mb-2">✓ ورش عمل عملية ومتخصصة</h4>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm p-4 rounded-lg">
                <h4 className="font-semibold mb-2">✓ فرص للتواصل والشراكات</h4>
              </div>
              <div className="bg-white bg-opacity-10 backdrop-blur-sm p-4 rounded-lg">
                <h4 className="font-semibold mb-2">✓ شهادات حضور معتمدة</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
