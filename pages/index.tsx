import Head from 'next/head'
import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Speakers from '@/components/Speakers'
import Schedule from '@/components/Schedule'
import Registration from '@/components/Registration'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Head>
        <title>المؤتمر العربي للتكنولوجيا والابتكار</title>
        <meta name="description" content="مؤتمر عربي رائد يجمع خبراء التكنولوجيا والابتكار من جميع أنحاء العالم العربي" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Speakers />
        <Schedule />
        <Registration />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
