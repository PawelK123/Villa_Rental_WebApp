import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Gallery from './components/Gallery'
import LocationBooking from './components/LocationBooking'
import Footer from './components/Footer'
import Admin from './pages/Admin'

function App() {
  const isAdmin = window.location.pathname === '/admin'

  if (isAdmin) {
    return (
      <>
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@300;400;500&display=swap" rel="stylesheet" />
        <Admin />
      </>
    )
  }

  return (
    <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", background: '#faf8f5' }}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@300;400;500&display=swap" rel="stylesheet" />
      <Navbar />
      <Hero />
      <About />
      <Gallery />
      <LocationBooking />
      <Footer />
    </div>
  )
}

export default App
