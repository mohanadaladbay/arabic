export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20 md:py-32">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">المؤتمر العربي للتكنولوجيا 2025</h1>
        <p className="text-xl md:text-2xl mb-8 opacity-90">نستشرف المستقبل ونبني جسور المعرفة</p>
        <div className="flex justify-center gap-4">
          <a href="#register" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition">
            حجز تذكرة
          </a>
          <a href="#about" className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition">
            المزيد
          </a>
        </div>
      </div>
    </section>
  );
}
