import { Calendar, MapPin, ArrowLeft } from "lucide-react";

export function Hero() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden bg-slate-50">
      <div className="container px-4 md:px-6 mx-auto relative z-10">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm text-blue-800">
            <span className="flex h-2 w-2 rounded-full bg-blue-600 ml-2"></span>
            النسخة الثالثة - 2025
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-slate-900">
            مستقبل <span className="text-blue-600">التكنولوجيا</span> <br/> في العالم العربي
          </h1>
          <p className="mx-auto max-w-[700px] text-slate-600 md:text-xl leading-relaxed">
            انضم إلينا في أكبر تجمع للمبتكرين والمطورين ورواد الأعمال لاستكشاف أحدث التقنيات والاتجاهات في الذكاء الاصطناعي والويب 3.0.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-500 py-4">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>15-17 ديسمبر 2025</span>
            </div>
            <span className="hidden sm:inline text-slate-300">|</span>
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              <span>مركز المؤتمرات، الرياض</span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 min-[400px]:gap-6">
            <a
              href="#register"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-blue-600 px-8 text-sm font-medium text-white shadow transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              احجز مقعدك
              <ArrowLeft className="mr-2 h-4 w-4" />
            </a>
            <a
              href="#about"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-slate-200 bg-white px-8 text-sm font-medium shadow-sm transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              اقرأ المزيد
            </a>
          </div>
        </div>
      </div>
      
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-blue-600">
          <circle cx="50" cy="50" r="40" />
        </svg>
      </div>
    </section>
  );
}
