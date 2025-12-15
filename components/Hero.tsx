'use client'

import Link from 'next/link'
import { FaCalendar, FaMapMarkerAlt, FaUsers } from 'react-icons/fa'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-900 via-primary-700 to-secondary-800 overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-white rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-4 py-32 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-block mb-6 animate-fadeIn">
            <span className="bg-white/20 backdrop-blur-sm text-white px-6 py-2 rounded-full text-sm font-semibold border border-white/30">
              النسخة الأولى • 2025
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight animate-slideInRight">
            المؤتمر العربي الدولي
            <br />
            <span className="bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
              للتكنولوجيا والابتكار
            </span>
          </h1>

          {/* Description */}
          <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed animate-fadeIn">
            انضم إلى نخبة من المبتكرين والخبراء من جميع أنحاء العالم العربي في رحلة استكشاف مستقبل التكنولوجيا والذكاء الاصطناعي
          </p>

          {/* Info Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12 animate-fadeIn">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <FaCalendar className="text-4xl text-yellow-300 mx-auto mb-3" />
              <h3 className="text-white font-bold text-lg mb-2">التاريخ</h3>
              <p className="text-gray-200">15-17 مارس 2025</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <FaMapMarkerAlt className="text-4xl text-pink-300 mx-auto mb-3" />
              <h3 className="text-white font-bold text-lg mb-2">الموقع</h3>
              <p className="text-gray-200">دبي، الإمارات العربية المتحدة</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <FaUsers className="text-4xl text-blue-300 mx-auto mb-3" />
              <h3 className="text-white font-bold text-lg mb-2">المشاركون</h3>
              <p className="text-gray-200">أكثر من 2000 مشارك</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fadeIn">
            <Link
              href="#register"
              className="bg-gradient-to-r from-yellow-400 to-pink-500 text-gray-900 px-10 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 w-full sm:w-auto"
            >
              سجل الآن مجاناً
            </Link>
            <Link
              href="#about"
              className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all duration-300 w-full sm:w-auto"
            >
              اكتشف المزيد
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-20 pt-12 border-t border-white/20 grid grid-cols-2 md:grid-cols-4 gap-8 animate-fadeIn">
            <div>
              <div className="text-4xl md:text-5xl font-black text-white mb-2">50+</div>
              <div className="text-gray-300 text-sm">متحدث خبير</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-black text-white mb-2">30+</div>
              <div className="text-gray-300 text-sm">جلسة وورشة عمل</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-black text-white mb-2">15+</div>
              <div className="text-gray-300 text-sm">دولة مشاركة</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-black text-white mb-2">2000+</div>
              <div className="text-gray-300 text-sm">مشارك متوقع</div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
          <path
            fill="#f9fafb"
            fillOpacity="1"
            d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
      </div>
    </section>
  )
}
