import Image from "next/image";

const speakers = [
  {
    name: "د. أحمد المنصور",
    role: "خبير الذكاء الاصطناعي",
    company: "AI Solutions",
    image: "/placeholder-user.jpg" 
  },
  {
    name: "سارة العلي",
    role: "مديرة منتج",
    company: "Tech Startups",
    image: "/placeholder-user.jpg"
  },
  {
    name: "م. عمر خالد",
    role: "مطور بلوكتشين",
    company: "CryptoFuture",
    image: "/placeholder-user.jpg"
  },
  {
    name: "ليلى حسن",
    role: "مصممة تجربة مستخدم",
    company: "Creative Design",
    image: "/placeholder-user.jpg"
  }
];

export function Speakers() {
  return (
    <section id="speakers" className="py-20 bg-white">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">المتحدثون المميزون</h2>
          <p className="max-w-[700px] text-slate-500 md:text-lg/relaxed">
            نخبة من الخبراء والقادة في مجال التكنولوجيا يشاركون رؤاهم وخبراتهم
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {speakers.map((speaker, index) => (
            <div key={index} className="flex flex-col items-center group">
              <div className="relative w-40 h-40 mb-4 rounded-full overflow-hidden bg-slate-100 border-4 border-slate-50 shadow-lg group-hover:scale-105 transition-transform duration-300">
                 {/* Using a placeholder div for now since we don't have real images */}
                 <div className="w-full h-full bg-slate-200 flex items-center justify-center text-slate-400 text-4xl font-bold">
                    {speaker.name.charAt(0)}
                 </div>
              </div>
              <h3 className="text-lg font-bold text-slate-900">{speaker.name}</h3>
              <p className="text-blue-600 font-medium text-sm">{speaker.role}</p>
              <p className="text-slate-500 text-sm">{speaker.company}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
