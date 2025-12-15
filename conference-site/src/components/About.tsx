import { Code, Users, Lightbulb } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: <Code className="w-8 h-8 text-indigo-600" />,
      title: "ورش عمل تقنية",
      description: "تعلم أحدث لغات البرمجة وأطر العمل من خلال ورش عمل عملية مكثفة."
    },
    {
      icon: <Users className="w-8 h-8 text-indigo-600" />,
      title: "شبكة علاقات",
      description: "تواصل مع أكثر من 1000 مطور وخبير تقني من جميع أنحاء الوطن العربي."
    },
    {
      icon: <Lightbulb className="w-8 h-8 text-indigo-600" />,
      title: "أفكار ملهمة",
      description: "استمع إلى قصص نجاح وتجارب ملهمة من قادة الصناعة ورواد الأعمال."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">عن المؤتمر</h2>
          <div className="w-24 h-1 bg-indigo-600 mx-auto rounded"></div>
          <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
            منصة تجمع العقول المبدعة في مجال التكنولوجيا لتبادل الخبرات وبناء مستقبل رقمي واعد للمنطقة العربية.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow text-center">
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
