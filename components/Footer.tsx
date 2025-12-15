'use client'

import Link from 'next/link'
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaYoutube, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    quickLinks: [
      { label: 'الرئيسية', href: '#home' },
      { label: 'عن المؤتمر', href: '#about' },
      { label: 'المتحدثون', href: '#speakers' },
      { label: 'الجدول الزمني', href: '#schedule' },
    ],
    resources: [
      { label: 'شروط الاستخدام', href: '#' },
      { label: 'سياسة الخصوصية', href: '#' },
      { label: 'الأسئلة الشائعة', href: '#' },
      { label: 'للإعلان', href: '#' },
    ],
  }

  const sponsors = [
    '🏢 شركة تقنية 1',
    '🏪 شركة تقنية 2',
    '🏭 شركة تقنية 3',
    '🏛️ شركة تقنية 4',
  ]

  return (
    <footer className="bg-gray-900 text-white">
      {/* Sponsors Section */}
      <div className="border-b border-gray-800">
        <div className="container mx-auto px-4 py-12">
          <h3 className="text-2xl font-bold text-center mb-8">شركاؤنا</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            {sponsors.map((sponsor, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 flex items-center justify-center text-4xl"
              >
                {sponsor}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div id="contact" className="border-b border-gray-800">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-center mb-12">تواصل معنا</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaEnvelope className="text-2xl" />
                </div>
                <h4 className="font-semibold mb-2">البريد الإلكتروني</h4>
                <a href="mailto:info@arabconf.com" className="text-gray-400 hover:text-primary-400 transition-colors">
                  info@arabconf.com
                </a>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-secondary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaPhone className="text-2xl" />
                </div>
                <h4 className="font-semibold mb-2">الهاتف</h4>
                <a href="tel:+971501234567" className="text-gray-400 hover:text-secondary-400 transition-colors">
                  +971 50 123 4567
                </a>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaMapMarkerAlt className="text-2xl" />
                </div>
                <h4 className="font-semibold mb-2">الموقع</h4>
                <p className="text-gray-400">
                  مركز دبي التجاري العالمي<br />دبي، الإمارات
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* About */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-lg flex items-center justify-center">
                <span className="text-2xl font-bold">م</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">المؤتمر العربي</h3>
                <p className="text-sm text-gray-400">للتكنولوجيا والابتكار</p>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              ملتقى سنوي يجمع نخبة من الخبراء والمبتكرين في مجال التكنولوجيا من جميع أنحاء العالم العربي
              لمشاركة المعرفة وبناء مستقبل رقمي أفضل.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-primary-600 rounded-full flex items-center justify-center transition-colors">
                <FaFacebook />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-sky-500 rounded-full flex items-center justify-center transition-colors">
                <FaTwitter />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors">
                <FaLinkedin />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-pink-600 rounded-full flex items-center justify-center transition-colors">
                <FaInstagram />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors">
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">روابط سريعة</h4>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-bold mb-4">موارد</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-8 mb-12">
          <div className="max-w-2xl mx-auto text-center">
            <h4 className="text-2xl font-bold mb-3">اشترك في نشرتنا الإخبارية</h4>
            <p className="text-gray-100 mb-6">احصل على آخر الأخبار والتحديثات حول المؤتمر</p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="بريدك الإلكتروني"
                className="flex-1 px-6 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="bg-white text-primary-600 px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors whitespace-nowrap">
                اشترك الآن
              </button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>
            © {currentYear} المؤتمر العربي للتكنولوجيا والابتكار. جميع الحقوق محفوظة.
          </p>
          <p className="mt-2 text-sm">
            تم التصميم والتطوير بكل ❤️ في العالم العربي
          </p>
        </div>
      </div>
    </footer>
  )
}
