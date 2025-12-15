import Image from "next/image";

const speakers = [
  {
    name: "د. أحمد علي",
    role: "خبير ذكاء اصطناعي",
    company: "AI Solutions",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  },
  {
    name: "سارة محمد",
    role: "كبيرة مهندسي البرمجيات",
    company: "Tech Corp",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  },
  {
    name: "عمر حسن",
    role: "مؤسس شركة ناشئة",
    company: "StartUp X",
    image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  },
  {
    name: "مريم عبدالله",
    role: "مديرة منتج",
    company: "Global Tech",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  },
];

export default function Speakers() {
  return (
    <section id="speakers" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">المتحدثون</h2>
          <div className="w-24 h-1 bg-indigo-600 mx-auto rounded"></div>
          <p className="mt-4 text-xl text-gray-600">
            نخبة من الخبراء والمتخصصين في مجالات التكنولوجيا المختلفة
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {speakers.map((speaker, index) => (
            <div key={index} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all group">
              <div className="relative h-64 w-full bg-gray-200">
                <Image
                  src={speaker.image}
                  alt={speaker.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{speaker.name}</h3>
                <p className="text-indigo-600 font-medium mb-1">{speaker.role}</p>
                <p className="text-gray-500 text-sm">{speaker.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
