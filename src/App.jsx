import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Features from './components/Features'
import NeoPop from './components/NeoPop'
import Testimonials from './components/Testimonials'
import Security from './components/Security'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-cred-bg text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Features />
      <NeoPop />
      <Testimonials />
      <Security />
      <Footer />
    </div>
  )
}

export default App
