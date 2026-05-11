import type { Metadata } from "next";
import './globals.css'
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
    <main className="relative min-h-screen overflow-x-hidden bg-black text-white">
      <Hero />

      <div className="relative z-10 bg-black">
        <Pricing />
        <Portfolio />
        <HowItWorks />
        <BookingCTA />
      </div>

      <Footer />
    </main>
  )
}
