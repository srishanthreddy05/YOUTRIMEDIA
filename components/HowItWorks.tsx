"use client"
import { motion } from "framer-motion"

const steps = [
  { title: "Choose your slot", desc: "Pick a time that suits your event." },
  { title: "Select your package", desc: "Choose duration & placement." },
  { title: "Confirm & launch", desc: "We deploy the screen and go live." },
]

export default function HowItWorks() {
  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-white text-3xl font-semibold mb-8">How It Works</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <motion.div key={s.title} whileHover={{ y: -4 }} className="bg-white/3 p-6 rounded-lg">
              <div className="w-12 h-12 rounded-full bg-white/8 flex items-center justify-center mx-auto">
                <span className="text-white">{i + 1}</span>
              </div>
              <h3 className="text-white font-medium mt-4">{s.title}</h3>
              <p className="text-white/80 mt-2 text-sm">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
