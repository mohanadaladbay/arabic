import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold mb-4">المؤتمر الدولي 2025</h3>
            <p className="text-gray-400 leading-relaxed">
              منصة عالمية لتبادل المعرفة والخبرات في مجال التكنولوجيا والابتكار. 
              انضم إلينا لتكون جزءاً من مستقبل التكنولوجيا.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">معلومات الاتصال</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-primary-400 flex-shrink-0" />
                <span className="text-gray-400">الرياض، المملكة العربية السعودية</span>
              </div>
              <div className="flex items-center gap-3">
                <FaPhone className="text-primary-400 flex-shrink-0" />
                <span className="text-gray-400" dir="ltr">+966 50 123 4567</span>
              </div>
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-primary-400 flex-shrink-0" />
                <span className="text-gray-400">info@conference2025.com</span>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-xl font-bold mb-4">تابعنا</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="bg-gray-800 hover:bg-primary-600 p-3 rounded-full transition-colors duration-200"
                aria-label="Facebook"
              >
                <FaFacebook size={20} />
              </a>
              <a
                href="#"
                className="bg-gray-800 hover:bg-primary-600 p-3 rounded-full transition-colors duration-200"
                aria-label="Twitter"
              >
                <FaTwitter size={20} />
              </a>
              <a
                href="#"
                className="bg-gray-800 hover:bg-primary-600 p-3 rounded-full transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={20} />
              </a>
              <a
                href="#"
                className="bg-gray-800 hover:bg-primary-600 p-3 rounded-full transition-colors duration-200"
                aria-label="Instagram"
              >
                <FaInstagram size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-400">
            © 2025 المؤتمر الدولي للتكنولوجيا والابتكار. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
