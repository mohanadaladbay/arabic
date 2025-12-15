import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Speakers } from "@/components/Speakers";
import { Schedule } from "@/components/Schedule";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <section id="about" className="py-16 md:py-24 bg-white">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6 text-slate-900">عن المؤتمر</h2>
                <p className="text-lg text-slate-600 mb-4 leading-relaxed">
                  يعد مؤتمر الابتكار العربي منصة رائدة تجمع بين العقول المبدعة وصناع القرار في قطاع التكنولوجيا. نهدف إلى تعزيز ثقافة الابتكار ودعم الشركات الناشئة في المنطقة.
                </p>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  على مدار ثلاثة أيام، سنناقش أحدث الاتجاهات في الذكاء الاصطناعي، الأمن السيبراني، والحوسبة السحابية، مع ورش عمل عملية وجلسات حوارية ملهمة.
                </p>
                <ul className="space-y-2 mb-6">
                  {["+50 متحدث عالمي", "+20 ورشة عمل", "+1000 مشارك"].map((item, i) => (
                    <li key={i} className="flex items-center text-slate-700 font-medium">
                      <div className="w-2 h-2 rounded-full bg-blue-500 ml-3"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative h-[400px] bg-slate-100 rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                  {/* Placeholder for About Image */}
                  <span className="text-lg">صورة توضيحية للمؤتمر</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <Speakers />
        <Schedule />
        
        {/* Registration Section */}
        <section id="register" className="py-20 bg-blue-600 text-white">
          <div className="container px-4 md:px-6 mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">سجل الآن واضمن مقعدك</h2>
            <p className="text-blue-100 max-w-2xl mx-auto mb-8 text-lg">
              العدد محدود! احصل على تذكرتك الآن واستفد من خصم التسجيل المبكر.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
               <button className="bg-white text-blue-600 hover:bg-slate-100 font-bold py-3 px-8 rounded-lg shadow-lg transition-colors">
                 شراء التذاكر (300 ر.س)
               </button>
               <button className="bg-blue-700 border border-blue-500 text-white hover:bg-blue-800 font-bold py-3 px-8 rounded-lg transition-colors">
                 تواصل للرعايات
               </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
