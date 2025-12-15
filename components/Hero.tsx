import { FaCalendar, FaMapMarkerAlt } from 'react-icons/fa'

const Hero = () => {
  return (
    <section id="home" className="pt-16 bg-gradient-to-br from-primary-50 via-white to-secondary-50 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-gradient">المؤتمر الدولي</span>
            <br />
            <span className="text-gray-800">للتكنولوجيا والابتكار</span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            انضم إلى قادة الفكر والخبراء العالميين في رحلة استكشافية نحو مستقبل التكنولوجيا
          </p>

          {/* Event Details */}
          <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-12">
            <div className="flex items-center gap-3 text-lg">
              <div className="bg-primary-100 p-3 rounded-full">
                <FaCalendar className="text-primary-600" size={24} />
              </div>
              <span className="text-gray-700 font-semibold">15-17 مارس 2025</span>
            </div>
            <div className="flex items-center gap-3 text-lg">
              <div className="bg-secondary-100 p-3 rounded-full">
                <FaMapMarkerAlt className="text-secondary-600" size={24} />
              </div>
              <span className="text-gray-700 font-semibold">مركز الملك عبدالله المالي، الرياض</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#registration"
              className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-primary-700 hover:to-primary-800 transform hover:scale-105 transition-all duration-200 shadow-lg"
            >
              سجل الآن
            </a>
            <a
              href="#about"
              className="bg-white text-primary-600 px-8 py-4 rounded-lg text-lg font-semibold border-2 border-primary-600 hover:bg-primary-50 transform hover:scale-105 transition-all duration-200"
            >
              اكتشف المزيد
            </a>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-xl card-shadow">
              <div className="text-4xl font-bold text-gradient mb-2">500+</div>
              <div className="text-gray-600">مشارك</div>
            </div>
            <div className="bg-white p-6 rounded-xl card-shadow">
              <div className="text-4xl font-bold text-gradient mb-2">50+</div>
              <div className="text-gray-600">متحدث</div>
            </div>
            <div className="bg-white p-6 rounded-xl card-shadow">
              <div className="text-4xl font-bold text-gradient mb-2">30+</div>
              <div className="text-gray-600">جلسة</div>
            </div>
            <div className="bg-white p-6 rounded-xl card-shadow">
              <div className="text-4xl font-bold text-gradient mb-2">20+</div>
              <div className="text-gray-600">دولة</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
