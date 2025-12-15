export function Schedule() {
    const schedule = [
      {
        time: "09:00 - 10:00",
        title: "تسجيل الحضور والترحيب",
        speaker: "-",
        type: "عام"
      },
      {
        time: "10:00 - 11:00",
        title: "الكلمة الافتتاحية: مستقبل التكنولوجيا",
        speaker: "د. أحمد المنصور",
        type: "رئيسي"
      },
      {
        time: "11:30 - 12:30",
        title: "الذكاء الاصطناعي التوليدي في الأعمال",
        speaker: "سارة العلي",
        type: "جلسة"
      },
      {
        time: "12:30 - 13:30",
        title: "استراحة غداء وتشبيك",
        speaker: "-",
        type: "استراحة"
      },
      {
        time: "13:30 - 15:00",
        title: "ورشة عمل: بناء تطبيقات الويب 3.0",
        speaker: "م. عمر خالد",
        type: "ورشة عمل"
      }
    ];
  
    return (
      <section id="schedule" className="py-20 bg-slate-50">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">الجدول الزمني</h2>
            <p className="max-w-[700px] text-slate-500 md:text-lg/relaxed">
              جدول حافل بالجلسات وورش العمل القيمة
            </p>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {schedule.map((item, index) => (
              <div key={index} className="flex flex-col md:flex-row bg-white rounded-lg p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="md:w-1/4 mb-4 md:mb-0 flex flex-col justify-center border-l md:border-l-0 md:border-r border-slate-100 md:pl-0 md:pr-6">
                  <span className="text-blue-600 font-bold">{item.time}</span>
                  <span className="text-slate-400 text-xs mt-1 bg-slate-50 inline-block w-fit px-2 py-1 rounded-full">{item.type}</span>
                </div>
                <div className="md:w-3/4 md:pr-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                  <div className="flex items-center text-slate-600">
                    <span className="text-sm">المتحدث: {item.speaker}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
