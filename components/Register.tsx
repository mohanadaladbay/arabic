'use client'

import { useState } from 'react'
import { FaUser, FaEnvelope, FaPhone, FaBuilding, FaBriefcase, FaCheckCircle } from 'react-icons/fa'

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    position: '',
    interests: [] as string[],
  })
  const [submitted, setSubmitted] = useState(false)

  const interests = [
    'الذكاء الاصطناعي',
    'البلوك تشين',
    'الأمن السيبراني',
    'الحوسبة السحابية',
    'إنترنت الأشياء',
    'تطوير التطبيقات',
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the data to your backend
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        position: '',
        interests: [],
      })
    }, 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleInterestToggle = (interest: string) => {
    setFormData({
      ...formData,
      interests: formData.interests.includes(interest)
        ? formData.interests.filter((i) => i !== interest)
        : [...formData.interests, interest],
    })
  }

  if (submitted) {
    return (
      <section id="register" className="py-20 bg-gradient-to-br from-primary-600 to-secondary-600">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-white rounded-3xl p-12 shadow-2xl animate-fadeIn">
              <FaCheckCircle className="text-8xl text-green-500 mx-auto mb-6" />
              <h3 className="text-4xl font-black text-gray-900 mb-4">
                تم التسجيل بنجاح!
              </h3>
              <p className="text-xl text-gray-600 mb-6">
                شكراً لتسجيلك في المؤتمر. تم إرسال رسالة تأكيد إلى بريدك الإلكتروني
              </p>
              <div className="bg-primary-50 rounded-xl p-6">
                <p className="text-gray-700 leading-relaxed">
                  سنرسل لك المزيد من التفاصيل حول المؤتمر والجدول الزمني قريباً.
                  نتطلع إلى رؤيتك في المؤتمر!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="register" className="py-20 bg-gradient-to-br from-primary-600 to-secondary-600">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-yellow-300 font-semibold text-lg mb-3 block">التسجيل</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            احجز مقعدك الآن
          </h2>
          <p className="text-xl text-gray-100 leading-relaxed">
            سجل مجاناً وكن جزءاً من أكبر تجمع تقني في المنطقة العربية
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Benefits */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
                <h3 className="text-2xl font-bold text-white mb-4">ماذا تحصل؟</h3>
                <ul className="space-y-4 text-gray-100">
                  <li className="flex items-start gap-3">
                    <FaCheckCircle className="text-yellow-300 mt-1 flex-shrink-0" />
                    <span>حضور جميع الجلسات والورش</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheckCircle className="text-yellow-300 mt-1 flex-shrink-0" />
                    <span>شهادة حضور معتمدة</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheckCircle className="text-yellow-300 mt-1 flex-shrink-0" />
                    <span>وجبات الطعام والمشروبات</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheckCircle className="text-yellow-300 mt-1 flex-shrink-0" />
                    <span>فرص التواصل مع الخبراء</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheckCircle className="text-yellow-300 mt-1 flex-shrink-0" />
                    <span>مواد تعليمية حصرية</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaCheckCircle className="text-yellow-300 mt-1 flex-shrink-0" />
                    <span>الوصول إلى تسجيلات الجلسات</span>
                  </li>
                </ul>
              </div>

              <div className="bg-yellow-300 rounded-2xl p-6 text-gray-900">
                <h4 className="text-xl font-bold mb-2">التسجيل مجاني!</h4>
                <p className="text-sm">
                  استفد من هذه الفرصة الفريدة للتسجيل مجاناً والحصول على جميع المزايا
                </p>
              </div>
            </div>

            {/* Registration Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl">
                <div className="space-y-6">
                  {/* Name */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      الاسم الكامل <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <FaUser className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full pr-12 pl-4 py-4 border-2 border-gray-200 rounded-xl focus:border-primary-500 focus:outline-none transition-colors"
                        placeholder="أدخل اسمك الكامل"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      البريد الإلكتروني <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <FaEnvelope className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full pr-12 pl-4 py-4 border-2 border-gray-200 rounded-xl focus:border-primary-500 focus:outline-none transition-colors"
                        placeholder="example@email.com"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      رقم الهاتف <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <FaPhone className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full pr-12 pl-4 py-4 border-2 border-gray-200 rounded-xl focus:border-primary-500 focus:outline-none transition-colors"
                        placeholder="+966 XX XXX XXXX"
                      />
                    </div>
                  </div>

                  {/* Company */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      الشركة / المؤسسة
                    </label>
                    <div className="relative">
                      <FaBuilding className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full pr-12 pl-4 py-4 border-2 border-gray-200 rounded-xl focus:border-primary-500 focus:outline-none transition-colors"
                        placeholder="اسم الشركة"
                      />
                    </div>
                  </div>

                  {/* Position */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      المسمى الوظيفي
                    </label>
                    <div className="relative">
                      <FaBriefcase className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        name="position"
                        value={formData.position}
                        onChange={handleChange}
                        className="w-full pr-12 pl-4 py-4 border-2 border-gray-200 rounded-xl focus:border-primary-500 focus:outline-none transition-colors"
                        placeholder="مثال: مطور برمجيات"
                      />
                    </div>
                  </div>

                  {/* Interests */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-3">
                      المجالات المهتم بها
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {interests.map((interest) => (
                        <button
                          key={interest}
                          type="button"
                          onClick={() => handleInterestToggle(interest)}
                          className={`p-3 rounded-xl font-medium transition-all ${
                            formData.interests.includes(interest)
                              ? 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-lg'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {interest}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-5 rounded-xl font-bold text-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
                  >
                    تأكيد التسجيل
                  </button>

                  <p className="text-sm text-gray-500 text-center">
                    بالتسجيل، أنت توافق على سياسة الخصوصية وشروط الاستخدام
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
