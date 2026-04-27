import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Catalog from './components/Catalog'
import Benefits from './components/Benefits'
import Requirements from './components/Requirements'
import Testimonials from './components/Testimonials'
import Location from './components/Location'
import CTAFinal from './components/CTAFinal'
import WhatsAppFloat from './components/WhatsAppFloat'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Catalog />
        <Benefits />
        <Requirements />
        <Testimonials />
        <Location />
        <CTAFinal />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
