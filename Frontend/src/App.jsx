import { Routes, Route, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AnimatePresence } from 'framer-motion'
import PageTransition from './components/Animations/PageTransitions'
import ParticleBackground from './components/3D/ParticleBackground'
import './App.css'

// Layout
import Navbar from './components/Layout/Navbar'
import Footer from './components/Layout/Footer'

// Pages
import Home from './pages/Home'
import About from './pages/AboutPage'
import Services from './pages/ServicesPage'
import Industries from './pages/IndustriesPage'
import Contact from './pages/ContactPage'
import NotFound from './pages/NotFound'
import HowToSteps from './pages/HowToSteps'

function App() {
  const location = useLocation()

  return (
    <>
      {/* <ParticleBackground /> */}

      <div className="min-h-screen flex flex-col">
        <Navbar />
        
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <PageTransition key={location.pathname}>
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/industries" element={<Industries />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/HowToSteps" element={<HowToSteps />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </PageTransition>
          </AnimatePresence>
        </main>

        <Footer />
        <Toaster position="top-right" 
        toastOptions={{
            duration: 4000,
            style: {
              background: '#10b981',
              color: '#fff',
              borderRadius: '12px',
            },
          }}
          />
      </div>
    </>
  )
}

export default App
