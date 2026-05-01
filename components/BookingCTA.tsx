"use client"
import { motion } from "framer-motion"

export default function BookingCTA() {
  return (
    <section id="book" className="py-20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-white text-3xl font-semibold">
          Ready to take your brand to the sky?
        </motion.h2>
        <p className="text-white/80 mt-4">Reserve your slot and let us handle the rest.</p>

        <div className="mt-6">
          <a href="#pricing" className="inline-block bg-white text-black px-6 py-3 rounded-md font-medium">
            Check Availability
          </a>
        </div>
      </div>
    </section>
  )
}
