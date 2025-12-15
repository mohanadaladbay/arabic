import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">تيك.عربي</h3>
            <p className="text-gray-400 max-w-sm">
              المؤتمر الرائد للمطورين في العالم العربي. نهدف إلى بناء مجتمع تقني قوي ومبتكر.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">روابط سريعة</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="hover:text-indigo-400 transition-colors">عن المؤتمر</a></li>
              <li><a href="#speakers" className="hover:text-indigo-400 transition-colors">المتحدثون</a></li>
              <li><a href="#schedule" className="hover:text-indigo-400 transition-colors">الجدول</a></li>
              <li><a href="#register" className="hover:text-indigo-400 transition-colors">التسجيل</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">تواصل معنا</h4>
            <div className="flex space-x-4 space-x-reverse">
              <a href="#" className="hover:text-indigo-400 transition-colors"><Twitter size={24} /></a>
              <a href="#" className="hover:text-indigo-400 transition-colors"><Linkedin size={24} /></a>
              <a href="#" className="hover:text-indigo-400 transition-colors"><Facebook size={24} /></a>
              <a href="#" className="hover:text-indigo-400 transition-colors"><Instagram size={24} /></a>
            </div>
            <p className="mt-4 text-sm text-gray-400">contact@techarabi.com</p>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>© 2025 مؤتمر تيك.عربي. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
