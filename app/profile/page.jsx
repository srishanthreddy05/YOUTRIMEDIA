"use client"

import { useEffect, useState, useCallback } from "react"
import { auth, googleProvider } from "@/lib/firebase"
import {
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from "firebase/auth"

export default function ProfilePage() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Track auth state
  useEffect(() => {
    let mounted = true
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      if (!mounted) return
      setUser(u)
      setLoading(false)
      if (u) console.log("[AUTH] User signed in:", { uid: u.uid, email: u.email, name: u.displayName })
    })

    return () => {
      mounted = false
      unsubscribe()
    }
  }, [])

  const handleGoogleLogin = useCallback(async () => {
    try {
      setLoading(true)
      const result = await signInWithPopup(auth, googleProvider)
      const u = result.user
      console.log("[AUTH] Google login result:", { uid: u.uid, email: u.email, name: u.displayName })
    } catch (err) {
      console.error("[AUTH] Google sign-in error:", err)
    } finally {
      setLoading(false)
    }
  }, [])

  const handleLogout = useCallback(async () => {
    try {
      await signOut(auth)
      setUser(null)
      console.log("[AUTH] User signed out")
    } catch (err) {
      console.error("[AUTH] Sign-out error:", err)
    }
  }, [])

  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">
      <div className="pointer-events-none absolute -top-32 -left-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

      <section className="relative z-10 min-h-screen flex items-center justify-center p-6">
        <div className="w-full max-w-2xl">
          {loading ? (
            <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-zinc-900/90 to-zinc-800/90 p-10 shadow-[0_20px_80px_rgba(0,0,0,0.55)]">
              <div className="h-4 w-48 rounded bg-zinc-700/80 animate-pulse" />
              <div className="mt-3 h-3 w-64 rounded bg-zinc-700/70 animate-pulse" />
              <div className="mt-8 space-y-3">
                <div className="h-12 rounded-xl bg-zinc-700/60 animate-pulse" />
                <div className="h-12 rounded-xl bg-zinc-700/60 animate-pulse" />
              </div>
            </div>
          ) : user ? (
            <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-zinc-900/95 to-zinc-800/95 p-8 sm:p-10 shadow-[0_20px_80px_rgba(0,0,0,0.55)] backdrop-blur">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                <div className="mx-auto sm:mx-0">
                  <img
                    src={user.photoURL || "/avatar-placeholder.png"}
                    alt="avatar"
                    className="h-24 w-24 rounded-full object-cover ring-2 ring-white/20"
                  />
                </div>

                <div className="flex-1 text-center sm:text-left">
                  <p className="text-xs uppercase tracking-[0.24em] text-cyan-300/80">My Profile</p>
                  <h2 className="mt-1 text-2xl sm:text-3xl font-semibold">{user.displayName || "Welcome back"}</h2>
                  <p className="mt-2 text-sm text-zinc-300 break-all">{user.email}</p>
                </div>

                <div className="flex justify-center sm:justify-end">
                  <button
                    onClick={handleLogout}
                    className="rounded-full border border-red-300/30 bg-red-500/15 px-5 py-2 text-sm font-medium text-red-200 transition hover:bg-red-500/25"
                  >
                    Logout
                  </button>
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-white/10 bg-zinc-900/70 p-6">
                <h3 className="text-lg font-medium">Your bookings will appear here</h3>
                <p className="mt-2 text-sm text-zinc-300">No bookings yet. Once you book a campaign, your history will show up here.</p>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-zinc-900/95 to-zinc-800/95 p-8 sm:p-10 shadow-[0_20px_80px_rgba(0,0,0,0.55)] backdrop-blur">
              <p className="text-center text-xs uppercase tracking-[0.24em] text-cyan-300/80">Account Access</p>
              <h2 className="mt-2 text-center text-3xl sm:text-4xl font-semibold">Guest User</h2>

              <p className="mx-auto mt-4 max-w-xl text-center text-zinc-300 leading-relaxed">
                Please login to track your bookings, manage rescheduling or cancellations, and get access to exclusive offers.
              </p>

              <ul className="mx-auto mt-8 max-w-md space-y-3 text-zinc-200">
                <li className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                  <span className="text-emerald-300">✔</span>
                  <span>Track all your bookings</span>
                </li>
                <li className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                  <span className="text-emerald-300">✔</span>
                  <span>Easy rescheduling & cancellation</span>
                </li>
                <li className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                  <span className="text-emerald-300">✔</span>
                  <span>Get exclusive offers & discounts</span>
                </li>
              </ul>

              <div className="mt-8 flex justify-center">
                <button
                  onClick={handleGoogleLogin}
                  className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 font-medium text-black shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
                >
                  <svg className="h-5 w-5" viewBox="0 0 533.5 544.3" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M533.5 278.4c0-18.5-1.7-37.3-5.4-55.4H272v104.9h146.9c-6.3 34.2-25.6 63.2-54.6 82.5v68.6h88.2c51.6-47.5 81-117.6 81-200.6z" fill="#4285f4" />
                    <path d="M272 544.3c73.5 0 135.2-24.4 180.3-66.1l-88.2-68.6c-24.5 16.5-56 26.2-92.1 26.2-70.8 0-130.8-47.8-152.2-112.1H29.9v70.4C75 486.3 168.1 544.3 272 544.3z" fill="#34a853" />
                    <path d="M119.8 324.1c-11.3-33.7-11.3-69.9 0-103.6V150.1H29.9c-39.6 79.6-39.6 173.6 0 253.2l89.9-79.2z" fill="#fbbc04" />
                    <path d="M272 109.7c39.8 0 75.6 13.6 103.8 40.4l77.8-77.8C403.8 24.5 342 0 272 0 168.1 0 75 58 29.9 150.1l89.9 70.4C141.2 157.5 201.2 109.7 272 109.7z" fill="#ea4335" />
                  </svg>
                  Login with Google
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
