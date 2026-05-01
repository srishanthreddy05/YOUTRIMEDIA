"use client"
import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen w-full flex items-center pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side: Text */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="text-left"
        >
          <div className="inline-block mb-4 px-3 py-1 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm">
            <span className="text-sm font-medium text-blue-300">Next-Gen Advertising</span>
          </div>
          <h1 className="text-white text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
            Your Brand.<br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">In The Sky.</span>
          </h1>
          <p className="mt-6 text-white/80 text-lg sm:text-xl max-w-lg leading-relaxed">
            Elevate your marketing with premium drone-mounted LED advertising. Capture attention at events, product launches, and promotions with unforgettable aerial displays that leave a lasting impact.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#pricing"
              className="inline-flex items-center justify-center bg-white text-black px-8 py-3.5 rounded-full font-semibold shadow-lg hover:scale-105 transform transition"
            >
              Book Now
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center bg-white/5 backdrop-blur-md border border-white/20 text-white px-8 py-3.5 rounded-full font-semibold hover:bg-white/10 transition"
            >
              See Our Work
            </a>
          </div>
        </motion.div>

        {/* Right Side: Video */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative w-full flex items-center justify-center"
        >
          <video
            className="w-full h-auto max-h-[80vh] object-contain"
            src="/intro.mp4"
            autoPlay
            muted
            loop
            playsInline
          />
        </motion.div>
      </div>
    </section>
  )
}
