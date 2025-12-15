import Link from "next/link";
import { Calendar, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-900 text-white py-32 lg:py-48 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          مستقبل التكنولوجيا <br />
          <span className="text-indigo-400">في العالم العربي</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-3xl mx-auto">
          انضم إلينا في أكبر تجمع للمطورين والمبتكرين العرب. استكشف أحدث التقنيات وابنِ شبكة علاقات قوية.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-12 text-lg">
          <div className="flex items-center gap-2">
            <Calendar className="text-indigo-400" />
            <span>15-17 ديسمبر 2025</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="text-indigo-400" />
            <span>مركز دبي التجاري العالمي، الإمارات</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link 
            href="#register" 
            className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-4 px-8 rounded-full transition-all transform hover:scale-105 shadow-lg"
          >
            احجز تذكرتك الآن
          </Link>
          <Link 
            href="#schedule" 
            className="bg-transparent border-2 border-white text-white hover:bg-white/10 font-bold py-4 px-8 rounded-full transition-all"
          >
            جدول الأعمال
          </Link>
        </div>
      </div>
    </section>
  );
}
