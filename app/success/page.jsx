"use client"

import { useSearchParams, useRouter } from "next/navigation"
import { motion } from "framer-motion"

import { Suspense } from "react"

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black text-white flex items-center justify-center">Loading...</div>}>
      <SuccessContent />
    </Suspense>
  )
}

function SuccessContent() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const name = searchParams.get("name") || ""
  const email = searchParams.get("email") || ""
  const eventType = searchParams.get("eventType") || ""
  const date = searchParams.get("date") || ""
  const slot = searchParams.get("slot") || ""
  const packageVal = searchParams.get("package") || ""
  const bookingId = searchParams.get("bookingId") || ""
  const amountParam = searchParams.get("amount") || ""

  return (
    <main className="min-h-screen bg-black text-white px-6 py-12 sm:py-16">
      <div className="mx-auto flex min-h-[calc(100vh-6rem)] max-w-4xl items-center justify-center">
        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-8 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
            className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-green-500/20 border border-green-500/50"
          >
            <svg
              className="h-8 w-8 text-green-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </motion.div>

          <h1 className="text-3xl font-semibold sm:text-4xl mb-3">
            Payment Successful! 🎉
          </h1>

          <p className="text-white/70 mb-8 text-lg">
            Your drone campaign booking has been confirmed and your payment has been processed successfully. A confirmation email has been sent to your inbox.
          </p>

          {/* Booking Details */}
          <div className="rounded-lg border border-white/10 bg-white/5 p-6 mb-8 text-left space-y-4">
            <h2 className="text-lg font-medium text-center mb-4">Booking Details</h2>

            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
              <div>
                <p className="text-xs text-white/60 uppercase tracking-wide">Name</p>
                <p className="text-white font-medium mt-1">{name}</p>
              </div>

              <div>
                <p className="text-xs text-white/60 uppercase tracking-wide">Email</p>
                <p className="text-white font-medium mt-1 break-all">{email}</p>
              </div>

              <div>
                <p className="text-xs text-white/60 uppercase tracking-wide">Event Type</p>
                <p className="text-white font-medium mt-1">{eventType}</p>
              </div>

              <div>
                <p className="text-xs text-white/60 uppercase tracking-wide">Date</p>
                <p className="text-white font-medium mt-1">{date}</p>
              </div>

              <div>
                <p className="text-xs text-white/60 uppercase tracking-wide">Time Slot</p>
                <p className="text-white font-medium mt-1">{slot}</p>
              </div>

              <div>
                <p className="text-xs text-white/60 uppercase tracking-wide">Package</p>
                <p className="text-white font-medium mt-1">{packageVal}</p>
              </div>

              <div>
                <p className="text-xs text-white/60 uppercase tracking-wide">Amount</p>
                <p className="text-white font-medium mt-1">{amountParam || "Contact for quote"}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <p className="text-xs text-white/60 uppercase tracking-wide">Booking ID</p>
              <p className="text-white font-mono font-semibold text-lg mt-2">{bookingId}</p>
            </div>
          </div>

          <div className="bg-blue-500/10 border border-blue-500/50 rounded-lg p-4 mb-8 text-left">
            <p className="text-sm text-blue-200">
              📧 A confirmation email with all booking details has been sent to <strong>{email}</strong>. Please keep it for your records.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => router.push("/")}
              className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 font-medium text-black transition duration-200 hover:-translate-y-0.5 hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white/60 focus:ring-offset-2 focus:ring-offset-black"
            >
              Back to Home
            </button>

            <button
              onClick={() => router.push("/#pricing")}
              className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/5 px-6 py-3 font-medium text-white transition duration-200 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/60"
            >
              View Other Packages
            </button>
          </div>
        </motion.section>
      </div>
    </main>
  )
}
