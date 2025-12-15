import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-blue-600">
          <Link href="/">المؤتمر العربي</Link>
        </div>
        <nav className="hidden md:flex gap-6 text-gray-700">
          <Link href="#about" className="hover:text-blue-600 transition">عن المؤتمر</Link>
          <Link href="#speakers" className="hover:text-blue-600 transition">المتحدثون</Link>
          <Link href="#schedule" className="hover:text-blue-600 transition">الجدول</Link>
          <Link href="#contact" className="hover:text-blue-600 transition">تواصل معنا</Link>
        </nav>
        <Link href="#register" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
          سجل الآن
        </Link>
      </div>
    </header>
  );
}
