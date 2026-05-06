"use client"

import Link from "next/link"
import { useEffect, useState, useCallback } from "react"
import { auth, googleProvider } from "@/lib/firebase"
import { onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth"
import { User } from "lucide-react"
import ProfileDrawer from "./ProfileDrawer"

export default function Navbar() {
  const [user, setUser] = useState(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [loggingIn, setLoggingIn] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u)
    })

    return unsubscribe
  }, [])

  const handleLogin = useCallback(async () => {
    try {
      setLoggingIn(true)
      const result = await signInWithPopup(auth, googleProvider)
      console.log("[AUTH] Drawer login success:", {
        uid: result.user.uid,
        name: result.user.displayName,
        email: result.user.email,
      })
    } catch (error) {
      console.error("[AUTH] Drawer login error:", error)
    } finally {
      setLoggingIn(false)
    }
  }, [])

  const handleLogout = useCallback(async () => {
    try {
      setLoggingOut(true)
      await signOut(auth)
      setDrawerOpen(false)
      console.log("[AUTH] Drawer logout success")
    } catch (error) {
      console.error("[AUTH] Drawer logout error:", error)
    } finally {
      setLoggingOut(false)
    }
  }, [])

  return (
    <>
      <header className="absolute top-0 left-0 right-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-white font-semibold tracking-wide text-base sm:text-xl">
              Youtori Media
            </Link>
          </div>

          <div className="hidden sm:flex items-center space-x-3">
            <a
              href="#portfolio"
              className="text-[10px] sm:text-xs font-medium text-white border border-white/10 rounded-full px-3 py-1.5 backdrop-blur-md transition-colors hover:bg-white/10 tracking-[0.12em] uppercase"
            >
              Portfolio
            </a>
            <a
              href="#pricing"
              className="text-[10px] sm:text-xs font-medium text-white border border-white/10 rounded-full px-3 py-1.5 backdrop-blur-md transition-colors hover:bg-white/10 tracking-[0.12em] uppercase"
            >
              Book
            </a>
            <a
              href="#footer"
              className="text-[10px] sm:text-xs font-medium text-white border border-white/10 rounded-full px-3 py-1.5 backdrop-blur-md transition-colors hover:bg-white/10 tracking-[0.12em] uppercase"
            >
              Contact
            </a>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <Link href="/booking" className="text-sm text-white/90 border border-white/10 rounded-full px-3 py-1.5 hover:bg-white/5">
                Book Now
              </Link>
            </div>

            <button
              type="button"
              aria-label="Open profile menu"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:bg-white/10"
            >
              {user?.photoURL ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={user.photoURL} alt={user.displayName || "Profile"} className="w-9 h-9 rounded-full object-cover" />
              ) : (
                <User className="w-5 h-5 text-white/90" />
              )}
            </button>
          </div>
        </nav>
      </header>

      <ProfileDrawer
        isOpen={drawerOpen}
        user={user}
        onClose={() => setDrawerOpen(false)}
        onLogin={handleLogin}
        onLogout={handleLogout}
        loggingIn={loggingIn}
        loggingOut={loggingOut}
      />
    </>
  )
}
