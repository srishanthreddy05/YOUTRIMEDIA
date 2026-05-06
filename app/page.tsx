import Image from "next/image";
import type { Metadata } from "next";
import './globals.css'
import Navbar from '../components/Navbar'
import IntroController from '../components/IntroController'
import StarBackground from '../components/StarBackground'
import Hero from '../components/Hero'
import Pricing from '../components/Pricing'
import Portfolio from '../components/Portfolio'
import HowItWorks from '../components/HowItWorks'
import BookingCTA from '../components/BookingCTA'
import Footer from '../components/Footer'

export const metadata: Metadata = {
  title: 'Youtori Media — Aerial LED Advertising',
  description: 'Premium drone-mounted LED advertising for events and promotions',
}

export default function Home() {
  return (
    <main className="text-white min-h-screen relative">
      <StarBackground count={120} />
      <div className="relative z-10">
        <Navbar />
        <IntroController />
        <Hero />

        <div>
          <Pricing />
          <Portfolio />
          <HowItWorks />
          <BookingCTA />
        </div>

        <Footer />
      </div>
    </main>
  )
}
