import { Navbar } from '@/components/site/navbar'
import { Hero } from '@/components/site/hero'
import { Services } from '@/components/site/services'
import { Gallery } from '@/components/site/gallery'
import { BeforeAfter } from '@/components/site/before-after'
import { About } from '@/components/site/about'
import { Testimonials } from '@/components/site/testimonials'
import { Booking } from '@/components/site/booking'
import { Faq } from '@/components/site/faq'
import { Location } from '@/components/site/location'
import { Footer } from '@/components/site/footer'
import { WhatsappFloat } from '@/components/site/whatsapp-float'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <BeforeAfter />
        <About />
        <Testimonials />
        <Booking />
        <Faq />
        <Location />
      </main>
      <Footer />
      <WhatsappFloat />
    </>
  )
}
