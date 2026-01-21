import React from 'react'
import NavbarComponent from '../component/NavbarComponent'
import HeroSection from '../component/HeroSection'
import FeaturesComponent from '../component/FeaturesComponent'
import Pricing from '../component/Pricing'
import Footer from '../component/Footer'

export default function Home() {
  return (
    <div>
      {/* Navbar */}
      <NavbarComponent />

      {/* Hero */}
      <HeroSection />

      {/* Features */}
      <FeaturesComponent />

      {/* Pricing */}
      <Pricing />

      {/* Footer */}
      <Footer />
    </div>
  )
}
