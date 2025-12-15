import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'المؤتمر الدولي للتكنولوجيا والابتكار',
  description: 'انضم إلينا في المؤتمر الدولي للتكنولوجيا والابتكار - حدث رائد يجمع الخبراء والمبتكرين من جميع أنحاء العالم',
  keywords: 'مؤتمر, تكنولوجيا, ابتكار, عربي',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
