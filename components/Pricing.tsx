"use client"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"

const plans = [
  { title: "Starter", price: "₹15,000", duration: "5 minutes", packageValue: "5min" },
  { title: "Most Popular", price: "₹25,000", duration: "15 minutes", popular: true, packageValue: "15min" },
  { title: "Premium", price: "₹59,000", duration: "30 minutes", packageValue: "30min" },
]

export default function Pricing() {
  const router = useRouter()

  return (
    <section id="pricing" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-white text-3xl font-semibold mb-8">Pricing</h2>

        <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
          {plans.map((p) => (
            <motion.div
              key={p.title}
              whileHover={{ scale: 1.03 }}
              className={`rounded-2xl p-6 border border-white/10 ${p.popular ? "bg-white/10 shadow-2xl shadow-black/30" : "bg-white/[0.04]"}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white font-medium">{p.title}</h3>
                  <p className="text-sm text-white/80 mt-1">{p.duration}</p>
                </div>
                {p.popular && <span className="text-xs bg-yellow-400 text-black px-2 py-1 rounded">Most Popular</span>}
              </div>

              <div className="mt-6">
                <div className="text-3xl text-white font-semibold">{p.price}</div>
                <p className="text-sm text-white/70 mt-2">Perfect for events and outdoor promotions</p>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => router.push(`/booking?package=${p.packageValue}`)}
                  className="inline-flex w-full items-center justify-center rounded-xl bg-white px-4 py-3 font-medium text-black transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white/60 focus:ring-offset-2 focus:ring-offset-black"
                >
                  Book Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
