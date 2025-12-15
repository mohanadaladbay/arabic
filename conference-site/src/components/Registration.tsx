export default function Registration() {
  return (
    <section id="register" className="py-20 bg-indigo-900 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-8">احجز مقعدك الآن</h2>
        <p className="text-xl text-indigo-200 mb-12 max-w-2xl mx-auto">
          المقاعد محدودة. سجل الآن للحصول على خصم التسجيل المبكر وضمان مشاركتك في الحدث التقني الأكبر.
        </p>
        
        <form className="bg-white rounded-2xl p-8 md:p-10 shadow-2xl max-w-2xl mx-auto text-right">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label htmlFor="first-name" className="block text-sm font-medium text-gray-700 mb-2">الاسم الأول</label>
              <input type="text" id="first-name" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900" placeholder="محمد" />
            </div>
            <div>
              <label htmlFor="last-name" className="block text-sm font-medium text-gray-700 mb-2">الاسم الأخير</label>
              <input type="text" id="last-name" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900" placeholder="أحمد" />
            </div>
          </div>
          
          <div className="mb-6">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">البريد الإلكتروني</label>
            <input type="email" id="email" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900" placeholder="name@example.com" />
          </div>

          <div className="mb-8">
            <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">نوع التذكرة</label>
            <select id="type" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900">
              <option>تذكرة حضور (مجاني)</option>
              <option>تذكرة VIP (500 ريال)</option>
              <option>تذكرة طالب (100 ريال)</option>
            </select>
          </div>

          <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-8 rounded-lg transition-colors text-lg">
            تأكيد التسجيل
          </button>
        </form>
      </div>
    </section>
  );
}
