import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa'

const Contact = () => {
  const contactInfo = [
    {
      icon: <FaMapMarkerAlt size={24} />,
      title: 'العنوان',
      details: ['مركز الملك عبدالله المالي', 'الرياض، المملكة العربية السعودية', 'ص.ب: 12345']
    },
    {
      icon: <FaPhone size={24} />,
      title: 'الهاتف',
      details: ['+966 50 123 4567', '+966 11 234 5678', 'الأحد - الخميس: 9:00 - 17:00']
    },
    {
      icon: <FaEnvelope size={24} />,
      title: 'البريد الإلكتروني',
      details: ['info@conference2025.com', 'registration@conference2025.com', 'support@conference2025.com']
    },
    {
      icon: <FaWhatsapp size={24} />,
      title: 'واتساب',
      details: ['+966 50 123 4567', 'متوفر على مدار الساعة', 'للاستفسارات السريعة']
    }
  ]

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">اتصل بنا</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            نحن هنا لمساعدتك. لا تتردد في التواصل معنا لأي استفسارات
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-primary-50 to-secondary-50 p-8 rounded-2xl card-shadow hover:card-shadow-lg transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mb-4 text-primary-600 mx-auto">
                {info.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">{info.title}</h3>
              <div className="space-y-2 text-center">
                {info.details.map((detail, detailIndex) => (
                  <p key={detailIndex} className="text-gray-600 text-sm">
                    {detail}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Map & Additional Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Map Placeholder */}
          <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl card-shadow overflow-hidden h-96 flex items-center justify-center">
            <div className="text-center p-8">
              <FaMapMarkerAlt className="text-primary-600 text-6xl mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-2">موقع المؤتمر</h3>
              <p className="text-gray-600 mb-4">
                مركز الملك عبدالله المالي<br />
                الرياض، المملكة العربية السعودية
              </p>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors duration-200"
              >
                عرض على الخريطة
              </a>
            </div>
          </div>

          {/* FAQ */}
          <div className="bg-gradient-to-br from-primary-500 to-secondary-500 text-white rounded-2xl card-shadow p-8">
            <h3 className="text-2xl font-bold mb-6">أسئلة شائعة</h3>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-2 text-lg">هل يوجد مواقف للسيارات؟</h4>
                <p className="text-white text-opacity-90">
                  نعم، يتوفر مواقف مجانية للسيارات في مركز المؤتمر.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-lg">هل يمكنني إلغاء التسجيل؟</h4>
                <p className="text-white text-opacity-90">
                  يمكنك إلغاء التسجيل واسترداد المبلغ كاملاً حتى أسبوع قبل المؤتمر.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-lg">هل تتوفر الترجمة الفورية؟</h4>
                <p className="text-white text-opacity-90">
                  نعم، سيتم توفير ترجمة فورية للجلسات الرئيسية.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-lg">هل يمكن الحضور عن بُعد؟</h4>
                <p className="text-white text-opacity-90">
                  سيتم بث الجلسات الرئيسية مباشرة للمسجلين عن بُعد.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
