export default function Schedule() {
  const schedule = [
    {
      time: "09:00 - 10:00",
      title: "التسجيل والقهوة الصباحية",
      speaker: "",
      type: "break"
    },
    {
      time: "10:00 - 11:00",
      title: "الكلمة الافتتاحية: مستقبل التكنولوجيا العربية",
      speaker: "د. أحمد علي",
      type: "keynote"
    },
    {
      time: "11:30 - 13:00",
      title: "تطبيقات الذكاء الاصطناعي في التعليم",
      speaker: "سارة محمد",
      type: "workshop"
    },
    {
      time: "13:00 - 14:00",
      title: "استراحة الغداء",
      speaker: "",
      type: "break"
    },
    {
      time: "14:00 - 15:30",
      title: "بناء الشركات الناشئة الناجحة",
      speaker: "عمر حسن",
      type: "panel"
    }
  ];

  return (
    <section id="schedule" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">جدول الأعمال</h2>
          <div className="w-24 h-1 bg-indigo-600 mx-auto rounded"></div>
        </div>

        <div className="space-y-6">
          {schedule.map((item, index) => (
            <div 
              key={index} 
              className={`flex flex-col md:flex-row gap-4 md:gap-8 p-6 rounded-xl border-r-4 ${
                item.type === 'break' ? 'bg-gray-50 border-gray-300' : 'bg-white shadow-sm border-indigo-500'
              }`}
            >
              <div className="md:w-48 flex-shrink-0">
                <span className="text-lg font-bold text-indigo-900 block">{item.time}</span>
                {item.type !== 'break' && (
                  <span className="inline-block mt-2 px-3 py-1 bg-indigo-100 text-indigo-700 text-xs rounded-full">
                    {item.type === 'keynote' ? 'كلمة رئيسية' : item.type === 'workshop' ? 'ورشة عمل' : 'حلقة نقاش'}
                  </span>
                )}
              </div>
              <div className="flex-grow">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                {item.speaker && (
                  <p className="text-gray-600">
                    <span className="font-medium text-gray-500 ml-2">المتحدث:</span>
                    {item.speaker}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
