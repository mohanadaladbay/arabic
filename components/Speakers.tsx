import { FaLinkedin, FaTwitter } from 'react-icons/fa'

const Speakers = () => {
  const speakers = [
    {
      name: 'د. أحمد محمد',
      title: 'خبير الذكاء الاصطناعي',
      company: 'جامعة الملك سعود',
      bio: 'باحث رائد في مجال الذكاء الاصطناعي مع أكثر من 15 عاماً من الخبرة',
      image: '👨‍💼',
      social: {
        linkedin: '#',
        twitter: '#'
      }
    },
    {
      name: 'د. سارة العلي',
      title: 'مديرة التكنولوجيا',
      company: 'شركة التقنية المتقدمة',
      bio: 'قائدة في مجال التحول الرقمي والابتكار التكنولوجي',
      image: '👩‍💼',
      social: {
        linkedin: '#',
        twitter: '#'
      }
    },
    {
      name: 'د. خالد السعيد',
      title: 'خبير الأمن السيبراني',
      company: 'الهيئة الوطنية للأمن السيبراني',
      bio: 'متخصص في أمن المعلومات وحماية البيانات',
      image: '👨‍💻',
      social: {
        linkedin: '#',
        twitter: '#'
      }
    },
    {
      name: 'د. ليلى أحمد',
      title: 'مهندسة إنترنت الأشياء',
      company: 'مركز الابتكار التكنولوجي',
      bio: 'رائدة في تطوير حلول المدن الذكية وإنترنت الأشياء',
      image: '👩‍🔬',
      social: {
        linkedin: '#',
        twitter: '#'
      }
    },
    {
      name: 'م. محمد الشمري',
      title: 'مطور برمجيات أول',
      company: 'شركة البرمجيات الحديثة',
      bio: 'خبير في تطوير تطبيقات الويب الحديثة والتقنيات السحابية',
      image: '👨‍💻',
      social: {
        linkedin: '#',
        twitter: '#'
      }
    },
    {
      name: 'د. عمر الحسن',
      title: 'خبير البلوك تشين',
      company: 'معهد التكنولوجيا المالية',
      bio: 'متخصص في تقنية البلوك تشين والعملات الرقمية',
      image: '👨‍🏫',
      social: {
        linkedin: '#',
        twitter: '#'
      }
    },
    {
      name: 'م. فاطمة الزهراني',
      title: 'مهندسة حلول سحابية',
      company: 'شركة الحوسبة السحابية',
      bio: 'خبيرة في تصميم وتطوير الحلول السحابية المتقدمة',
      image: '👩‍💻',
      social: {
        linkedin: '#',
        twitter: '#'
      }
    },
    {
      name: 'د. يوسف الغامدي',
      title: 'باحث في علوم البيانات',
      company: 'مركز البحوث التقنية',
      bio: 'متخصص في تحليل البيانات الضخمة والتعلم الآلي',
      image: '👨‍🔬',
      social: {
        linkedin: '#',
        twitter: '#'
      }
    }
  ]

  return (
    <section id="speakers" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">المتحدثون</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            نخبة من الخبراء والقادة في مجال التكنولوجيا من جميع أنحاء العالم
          </p>
        </div>

        {/* Speakers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {speakers.map((speaker, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl card-shadow hover:card-shadow-lg transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
            >
              <div className="bg-gradient-to-br from-primary-500 to-secondary-500 h-32 flex items-center justify-center">
                <div className="text-6xl">{speaker.image}</div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{speaker.name}</h3>
                <p className="text-primary-600 font-semibold mb-1">{speaker.title}</p>
                <p className="text-gray-600 text-sm mb-3">{speaker.company}</p>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">{speaker.bio}</p>
                <div className="flex gap-3">
                  <a
                    href={speaker.social.linkedin}
                    className="bg-primary-100 text-primary-600 p-2 rounded-lg hover:bg-primary-200 transition-colors duration-200"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedin size={20} />
                  </a>
                  <a
                    href={speaker.social.twitter}
                    className="bg-primary-100 text-primary-600 p-2 rounded-lg hover:bg-primary-200 transition-colors duration-200"
                    aria-label="Twitter"
                  >
                    <FaTwitter size={20} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Speakers
