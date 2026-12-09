import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Menu from './components/Menu'
import OrderForm from './components/OrderForm'
import Gallery from './components/Gallery'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [inquiry, setInquiry] = useState(null)

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu onInquire={(product) => setInquiry({ id: Date.now(), name: product.name })} />
        <OrderForm prefill={inquiry} />
        <Gallery />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
