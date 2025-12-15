import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 py-12">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">مؤتمر الابتكار العربي</h3>
            <p className="text-slate-400 max-w-sm">
              المنصة الرائدة لتبادل المعرفة والخبرات في مجال التكنولوجيا والابتكار في المنطقة العربية. نسعى لتمكين المطورين ورواد الأعمال.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">روابط سريعة</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">الرئيسية</a></li>
              <li><a href="#about" className="hover:text-blue-400 transition-colors">عن المؤتمر</a></li>
              <li><a href="#speakers" className="hover:text-blue-400 transition-colors">المتحدثون</a></li>
              <li><a href="#register" className="hover:text-blue-400 transition-colors">التسجيل</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">تواصل معنا</h4>
            <div className="flex space-x-4 space-x-reverse mb-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin className="h-5 w-5" /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Instagram className="h-5 w-5" /></a>
            </div>
            <p className="text-sm text-slate-400">info@arabconf.com</p>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
          <p>© 2025 مؤتمر الابتكار العربي. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
