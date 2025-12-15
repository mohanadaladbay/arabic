const speakers = [
  { name: "أحمد محمد", role: "خبير ذكاء اصطناعي", company: "تيك كورب" },
  { name: "سارة علي", role: "مديرة منتج", company: "ستارت أب" },
  { name: "عمر خالد", role: "مطور برمجيات", company: "كود لاب" },
];

export default function Speakers() {
  return (
    <section id="speakers" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-12 text-center text-gray-800">المتحدثون</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {speakers.map((speaker, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl">
                 👤
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-800">{speaker.name}</h3>
              <p className="text-blue-600 mb-1">{speaker.role}</p>
              <p className="text-gray-500 text-sm">{speaker.company}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
