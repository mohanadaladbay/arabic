import type { Metadata } from 'next'
import { Cairo } from 'next/font/google'
import './globals.css'

const cairo = Cairo({ 
  subsets: ['arabic'],
  weight: ['300', '400', '600', '700', '900'],
  variable: '--font-cairo',
})

export const metadata: Metadata = {
  title: 'المؤتمر العربي الدولي للتكنولوجيا والابتكار',
  description: 'انضم إلينا في المؤتمر العربي الدولي للتكنولوجيا والابتكار 2025',
  keywords: 'مؤتمر، تكنولوجيا، ابتكار، عربي، دولي',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} font-arabic antialiased bg-gray-50`}>
        {children}
      </body>
    </html>
  )
}
