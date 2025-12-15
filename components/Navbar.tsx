import Link from "next/link";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container flex h-16 items-center justify-between mx-auto px-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
          <span>مؤتمر الابتكار</span>
        </Link>
        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <Link href="#about" className="hover:text-primary transition-colors">عن المؤتمر</Link>
          <Link href="#speakers" className="hover:text-primary transition-colors">المتحدثون</Link>
          <Link href="#schedule" className="hover:text-primary transition-colors">الجدول</Link>
          <Link href="#contact" className="hover:text-primary transition-colors">تواصل معنا</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link 
            href="#register" 
            className="hidden md:inline-flex h-9 items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
          >
            سجل الآن
          </Link>
          <button className="md:hidden">
            <Menu className="h-6 w-6" />
            <span className="sr-only">القائمة</span>
          </button>
        </div>
      </div>
    </header>
  );
}
