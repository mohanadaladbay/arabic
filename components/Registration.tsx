'use client'

import { useState } from 'react'
import { FaCheck } from 'react-icons/fa'

const Registration = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    position: '',
    ticketType: 'standard'
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    // Here you would typically send the data to your backend
    console.log('Form submitted:', formData)
  }

  const tickets = [
    {
      type: 'standard',
      name: 'تذكرة عادية',
      price: '1,500',
      features: [
        'الوصول إلى جميع الجلسات',
        'المواد التعليمية',
        'وجبات الغداء والاستراحة',
        'شهادة حضور'
      ]
    },
    {
      type: 'vip',
      name: 'تذكرة VIP',
      price: '3,000',
      features: [
        'جميع مزايا التذكرة العادية',
        'الوصول إلى ورش العمل المتقدمة',
        'جلسات خاصة مع المتحدثين',
        'حقيبة مؤتمر حصرية',
        'عشاء الشبكات'
      ],
      recommended: true
    },
    {
      type: 'student',
      name: 'تذكرة طالب',
      price: '750',
      features: [
        'الوصول إلى جميع الجلسات',
        'المواد التعليمية',
        'وجبات الغداء',
        'شهادة حضور'
      ]
    }
  ]

  if (submitted) {
    return (
      <section id="registration" className="py-20 bg-gradient-to-br from-primary-50 to-secondary-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-2xl card-shadow-lg p-12">
            <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaCheck className="text-green-600 text-4xl" />
            </div>
            <h3 className="text-3xl font-bold text-gray-800 mb-4">تم التسجيل بنجاح!</h3>
            <p className="text-xl text-gray-600 mb-6">
              شكراً لتسجيلك في المؤتمر. سنرسل لك تأكيد التسجيل عبر البريد الإلكتروني قريباً.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-8 py-3 rounded-lg font-semibold hover:from-primary-700 hover:to-primary-800 transition-all duration-200"
            >
              تسجيل مشارك آخر
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="registration" className="py-20 bg-gradient-to-br from-primary-50 to-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">التسجيل</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            احجز مقعدك الآن وكن جزءاً من هذا الحدث الاستثنائي
          </p>
        </div>

        {/* Tickets */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {tickets.map((ticket, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl card-shadow hover:card-shadow-lg transition-all duration-300 transform hover:-translate-y-2 overflow-hidden ${
                ticket.recommended ? 'ring-4 ring-primary-500 relative' : ''
              }`}
            >
              {ticket.recommended && (
                <div className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white text-center py-2 font-semibold">
                  الأكثر طلباً
                </div>
              )}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{ticket.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gradient">{ticket.price}</span>
                  <span className="text-gray-600"> ريال</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {ticket.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <FaCheck className="text-green-500 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Registration Form */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl card-shadow-lg p-8 md:p-12">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              نموذج التسجيل
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="fullName" className="block text-gray-700 font-semibold mb-2">
                  الاسم الكامل *
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                  placeholder="أدخل اسمك الكامل"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">
                    البريد الإلكتروني *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                    placeholder="example@email.com"
                    dir="ltr"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-gray-700 font-semibold mb-2">
                    رقم الهاتف *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                    placeholder="05XXXXXXXX"
                    dir="ltr"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="company" className="block text-gray-700 font-semibold mb-2">
                    الجهة / الشركة
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                    placeholder="اسم الشركة أو الجهة"
                  />
                </div>

                <div>
                  <label htmlFor="position" className="block text-gray-700 font-semibold mb-2">
                    المسمى الوظيفي
                  </label>
                  <input
                    type="text"
                    id="position"
                    name="position"
                    value={formData.position}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                    placeholder="المسمى الوظيفي"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="ticketType" className="block text-gray-700 font-semibold mb-2">
                  نوع التذكرة *
                </label>
                <select
                  id="ticketType"
                  name="ticketType"
                  required
                  value={formData.ticketType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                >
                  <option value="standard">تذكرة عادية - 1,500 ريال</option>
                  <option value="vip">تذكرة VIP - 3,000 ريال</option>
                  <option value="student">تذكرة طالب - 750 ريال</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-4 rounded-lg text-lg font-semibold hover:from-primary-700 hover:to-secondary-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
              >
                تأكيد التسجيل
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Registration
