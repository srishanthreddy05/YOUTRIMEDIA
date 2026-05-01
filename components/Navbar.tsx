"use client"
import Link from "next/link"

export default function Navbar() {
  return (
    <header className="absolute top-0 left-0 right-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex items-center justify-between">
        <div className="shrink-0">
          <Link href="#" className="text-white font-semibold tracking-wide text-base sm:text-xl">
            Youtori Media
          </Link>
        </div>

        <div className="flex items-center space-x-1.5 sm:space-x-3">
          <a 
            href="#portfolio" 
            className="text-[9px] sm:text-xs font-medium text-white hover:text-white border border-white/20 rounded-full px-3 py-1.5 backdrop-blur-md transition-colors hover:bg-white/10 tracking-[0.15em] uppercase"
          >
            Portfolio
          </a>
          <a 
            href="#pricing" 
            className="text-[9px] sm:text-xs font-medium text-white hover:text-white border border-white/20 rounded-full px-3 py-1.5 backdrop-blur-md transition-colors hover:bg-white/10 tracking-[0.15em] uppercase"
          >
            Book
          </a>
          <a 
            href="#footer" 
            className="text-[9px] sm:text-xs font-medium text-white hover:text-white border border-white/20 rounded-full px-3 py-1.5 backdrop-blur-md transition-colors hover:bg-white/10 tracking-[0.15em] uppercase"
          >
            Contact
          </a>
        </div>
      </nav>
    </header>
  )
}
