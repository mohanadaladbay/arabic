'use client'

import { FaLinkedin, FaTwitter } from 'react-icons/fa'

export default function Speakers() {
  const speakers = [
    {
      name: 'د. أحمد الشريف',
      title: 'خبير الذكاء الاصطناعي',
      company: 'معهد MIT للتكنولوجيا',
      bio: 'باحث رائد في مجال التعلم الآلي مع أكثر من 15 عاماً من الخبرة',
      image: '🎓',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      name: 'م. فاطمة الزهراء',
      title: 'مديرة تطوير البرمجيات',
      company: 'شركة جوجل',
      bio: 'متخصصة في تطوير تطبيقات الويب والجوال باستخدام أحدث التقنيات',
      image: '👩‍💻',
      color: 'from-purple-500 to-pink-500',
    },
    {
      name: 'د. محمد العلي',
      title: 'مستشار الأمن السيبراني',
      company: 'وزارة الاتصالات',
      bio: 'خبير أمن المعلومات ومستشار حكومي في استراتيجيات الحماية الرقمية',
      image: '🔒',
      color: 'from-green-500 to-teal-500',
    },
    {
      name: 'أ. سارة المنصوري',
      title: 'مؤسسة ومديرة تنفيذية',
      company: 'TechHub Dubai',
      bio: 'رائدة أعمال تقنية ومستثمرة في الشركات الناشئة المبتكرة',
      image: '💼',
      color: 'from-orange-500 to-red-500',
    },
    {
      name: 'د. خالد البراك',
      title: 'مدير البحث والتطوير',
      company: 'مايكروسوفت الشرق الأوسط',
      bio: 'متخصص في الحوسبة السحابية وتطوير حلول المؤسسات الذكية',
      image: '☁️',
      color: 'from-indigo-500 to-blue-500',
    },
    {
      name: 'د. ليلى حسن',
      title: 'باحثة في البلوك تشين',
      company: 'جامعة أكسفورد',
      bio: 'باحثة رائدة في تقنيات البلوك تشين وتطبيقاتها في القطاع المالي',
      image: '⛓️',
      color: 'from-yellow-500 to-orange-500',
    },
  ]

  return (
    <section id="speakers" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-primary-600 font-semibold text-lg mb-3 block">المتحدثون</span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
            نخبة من الخبراء والمتخصصين
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            تعلم من قادة الصناعة والخبراء المعترف بهم عالمياً في مختلف مجالات التكنولوجيا
          </p>
        </div>

        {/* Speakers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {speakers.map((speaker, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
            >
              {/* Image/Avatar Section */}
              <div className={`relative h-48 bg-gradient-to-br ${speaker.color} flex items-center justify-center`}>
                <div className="text-8xl">{speaker.image}</div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300"></div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{speaker.name}</h3>
                <p className="text-primary-600 font-semibold mb-1">{speaker.title}</p>
                <p className="text-gray-500 text-sm mb-4">{speaker.company}</p>
                <p className="text-gray-600 leading-relaxed mb-6">{speaker.bio}</p>

                {/* Social Links */}
                <div className="flex gap-3">
                  <button className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center hover:scale-110 transition-transform">
                    <FaLinkedin />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-sky-500 text-white flex items-center justify-center hover:scale-110 transition-transform">
                    <FaTwitter />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            هل ترغب في أن تكون متحدثاً؟
          </h3>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            نرحب بمشاركة الخبراء والمتخصصين. شارك خبرتك مع الآلاف من المهتمين بالتكنولوجيا
          </p>
          <button className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            قدم طلب المشاركة
          </button>
        </div>
      </div>
    </section>
  )
}
