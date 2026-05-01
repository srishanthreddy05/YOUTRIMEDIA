"use client"

import { useMemo, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { DayPicker } from "react-day-picker"
import "react-day-picker/style.css"

const packageLabels = {
  "5min": "5 minutes",
  "15min": "15 minutes",
  "30min": "30 minutes",
}

import { Suspense } from "react"

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black text-white flex items-center justify-center">Loading...</div>}>
      <BookingContent />
    </Suspense>
  )
}

function BookingContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const selectedPackage = searchParams.get("package") ?? ""
  const selectedPackageLabel = useMemo(() => {
    if (!selectedPackage) {
      return "Custom package"
    }

    return packageLabels[selectedPackage] ?? selectedPackage
  }, [selectedPackage])

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [eventType, setEventType] = useState("")
  const [selectedDate, setSelectedDate] = useState(null)
  const [loading, setLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")
  const [errorMessage, setErrorMessage] = useState("")

  const handleSubmit = async (event) => {
    event.preventDefault()
    setErrorMessage("")
    setSuccessMessage("")

    // Validate fields
    if (!name.trim()) {
      setErrorMessage("Please enter your name")
      return
    }

    if (!email.trim()) {
      setErrorMessage("Please enter your email")
      return
    }

    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setErrorMessage("Please enter a valid email address")
      return
    }

    if (!eventType.trim()) {
      setErrorMessage("Please enter event type")
      return
    }

    if (!selectedDate) {
      setErrorMessage("Please select a date")
      return
    }

    setLoading(true)

    try {
      // Encode booking data to pass to slots page
      const bookingData = {
        name: name.trim(),
        email: email.trim(),
        eventType: eventType.trim(),
        date: selectedDate.toISOString(),
        package: selectedPackage || "custom",
      }

      // Redirect to slots page with booking data as params
      const params = new URLSearchParams(bookingData)
      router.push(`/slots?${params.toString()}`)
    } catch (error) {
      console.error("Error proceeding to slots:", error)
      setErrorMessage("Failed to proceed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const formattedDate = selectedDate
    ? selectedDate.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "No date selected"

  return (
    <main className="min-h-screen bg-black text-white px-6 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-8"
        >
          <div className="mb-8 space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-white/55">
              Booking Request
            </p>
            <h1 className="text-3xl font-semibold sm:text-4xl">
              Reserve your drone campaign
            </h1>
            <p className="text-white/70">
              Selected Package: {selectedPackageLabel}
            </p>
          </div>

          {/* Success Message */}
          {successMessage && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 rounded-lg border border-green-500/50 bg-green-500/10 p-4 text-green-200"
            >
              {successMessage}
            </motion.div>
          )}

          {/* Error Message */}
          {errorMessage && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 rounded-lg border border-red-500/50 bg-red-500/10 p-4 text-red-200"
            >
              {errorMessage}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
              {/* Left Column: Form Inputs */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-white/80">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    disabled={loading}
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/35 outline-none transition duration-200 hover:border-white/20 focus:border-white/40 focus:bg-white/10 focus:ring-2 focus:ring-white/10 disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-white/80">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    disabled={loading}
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/35 outline-none transition duration-200 hover:border-white/20 focus:border-white/40 focus:bg-white/10 focus:ring-2 focus:ring-white/10 disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="eventType" className="text-sm font-medium text-white/80">
                    Event Type
                  </label>
                  <input
                    id="eventType"
                    type="text"
                    required
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    placeholder="Product launch, wedding, stadium activation..."
                    disabled={loading}
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/35 outline-none transition duration-200 hover:border-white/20 focus:border-white/40 focus:bg-white/10 focus:ring-2 focus:ring-white/10 disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </div>
              </div>

              {/* Right Column: Calendar */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-white/80">Select Date</p>
                  <div className="flex justify-center rounded-lg border border-white/10 bg-white/5 p-4 backdrop-blur">
                    <DayPicker
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      disabled={(date) =>
                        date < new Date(new Date().setHours(0, 0, 0, 0))
                      }
                      className="rdp-custom"
                      classNames={{
                        root: "rdp",
                        caption:
                          "flex justify-center relative items-center mb-4",
                        caption_label: "text-sm font-medium text-white",
                        nav: "space-x-1 flex items-center",
                        nav_button:
                          "h-7 w-7 bg-white/10 hover:bg-white/20 rounded inline-flex items-center justify-center text-white border border-white/10 transition",
                        head_row: "grid grid-cols-7 gap-2",
                        head_cell:
                          "text-xs font-medium text-white/60 uppercase text-center",
                        row: "grid grid-cols-7 gap-2",
                        cell: "h-8 w-8",
                        day: "h-8 w-8 rounded text-xs font-medium text-white/70 hover:bg-white/10 hover:text-white transition border border-transparent",
                        day_selected:
                          "bg-white text-black font-semibold border-white",
                        day_today: "border-white/30 text-white",
                        day_disabled: "text-white/30 opacity-50",
                        day_outside: "text-white/30",
                      }}
                    />
                  </div>
                </div>

                <div className="rounded-lg border border-white/10 bg-white/5 p-3 text-center">
                  <p className="text-sm text-white/80">
                    Selected:{" "}
                    <span className="font-medium text-white">
                      {formattedDate}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-white px-6 py-3 font-medium text-black transition duration-200 hover:-translate-y-0.5 hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white/60 focus:ring-offset-2 focus:ring-offset-black disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              {loading ? "Proceeding..." : "Continue to Slot Selection"}
            </button>
          </form>
        </motion.section>
      </div>

      <style jsx>{`
        :global(.rdp-custom) {
          --rdp-cell-size: 32px;
          --rdp-accent-color: white;
        }
      `}</style>
    </main>
  )
}
