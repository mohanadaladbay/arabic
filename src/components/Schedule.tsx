const schedule = [
  { time: "09:00", title: "التسجيل والاستقبال" },
  { time: "10:00", title: "الكلمة الافتتاحية" },
  { time: "11:00", title: "مستقبل الذكاء الاصطناعي في المنطقة" },
  { time: "12:30", title: "استراحة الغداء" },
  { time: "14:00", title: "ورشة عمل: بناء تطبيقات سحابية" },
];

export default function Schedule() {
  return (
    <section id="schedule" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl font-bold mb-12 text-center text-gray-800">جدول الأعمال</h2>
        <div className="space-y-4">
          {schedule.map((item, idx) => (
            <div key={idx} className="flex gap-6 p-4 border border-gray-100 rounded-lg hover:shadow-md transition bg-white">
              <div className="font-bold text-blue-600 min-w-[80px] pt-1">{item.time}</div>
              <div className="text-gray-700 font-medium">{item.title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
