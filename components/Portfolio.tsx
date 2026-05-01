"use client"
import { motion } from "framer-motion"

const items = [
  { id: 1, src: '/work1.mp4' },
  { id: 2, src: '/work2.mp4' },
  { id: 3, src: '/work3.mp4' },
  { id: 4, src: '/work4.mp4' },
]

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-white text-3xl font-semibold mb-8 text-center sm:text-left">Our Work</h2>

        <div className="flex overflow-x-auto sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pb-6 sm:pb-0 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((it) => (
            <motion.div whileHover={{ scale: 1.05 }} key={it.id} className="relative overflow-hidden rounded-xl bg-white/5 border border-white/10 shadow-lg group flex-none w-[85%] sm:w-auto snap-center">
              <video 
                src={it.src} 
                className="w-full h-auto object-cover" 
                autoPlay 
                muted 
                loop 
                playsInline 
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
