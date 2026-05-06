"use client"

import { useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { database } from "@/lib/firebase"
import { ref, push, set } from "firebase/database"

const availableSlots = [
  { id: 1, time: "9:00 AM - 10:00 AM", available: true },
  { id: 2, time: "10:30 AM - 11:30 AM", available: true },
  { id: 3, time: "12:00 PM - 1:00 PM", available: false },
  { id: 4, time: "2:00 PM - 3:00 PM", available: true },
  { id: 5, time: "3:30 PM - 4:30 PM", available: true },
  { id: 6, time: "5:00 PM - 6:00 PM", available: true },
]

const packagePrices = {
  "5min": "₹15,000",
  "15min": "₹25,000",
  "30min": "₹59,000",
  custom: "Contact for quote",
}

import { Suspense } from "react"

export default function SlotsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black text-white flex items-center justify-center">Loading slots...</div>}>
      <SlotsContent />
    </Suspense>
  )
}

function SlotsContent() {
  const router = useRouter()
  const searchParams = useSearchParams()

  // Get booking data from URL params
  const name = searchParams.get("name") || ""
  const email = searchParams.get("email") || ""
  const eventType = searchParams.get("eventType") || ""
  const date = searchParams.get("date") ? new Date(searchParams.get("date")) : null
  const packageVal = searchParams.get("package") || "custom"

  const [selectedSlot, setSelectedSlot] = useState(null)
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  const formattedDate = date
    ? date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : ""

  const handleCompletePayment = async () => {
    if (!selectedSlot) {
      setErrorMessage("Please select a time slot")
      return
    }

    setLoading(true)
    setErrorMessage("")

    try {
      // Create booking data
      const bookingData = {
        name,
        email,
        eventType,
        date: date?.toISOString(),
        slot: selectedSlot.time,
        package: packageVal,
        createdAt: Date.now(),
      }

      // Save to Firebase
      const bookingsRef = ref(database, "bookings")
      const newBookingRef = await push(bookingsRef)
      await set(newBookingRef, bookingData)

      const bookingId = newBookingRef.key

      console.log("Booking saved successfully:", {
        bookingId,
        ...bookingData,
      })

      // Determine amount based on package
      const packagePricesMap = {
        "5min": "₹15,000",
        "15min": "₹25,000",
        "30min": "₹59,000",
        custom: "Contact for quote",
      }
      const amount = packagePricesMap[packageVal] || "Contact for quote"

      // Send confirmation email (ONLY ONCE from backend)
      console.log(`[BOOKING] Triggering confirmation email for bookingId: ${bookingId}`)
      try {
        const emailResponse = await fetch("/api/send-email", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            eventType,
            date: formattedDate,
            slot: selectedSlot.time,
            package: packageVal,
            bookingId,
            amount,
          }),
        })

        if (!emailResponse.ok) {
          const errorText = await emailResponse.text()
          console.error(`[BOOKING] Email API error for bookingId ${bookingId}:`, emailResponse.status, errorText)
          // Continue anyway - booking is saved even if email fails
        } else {
          const emailResult = await emailResponse.json()
          console.log(`[BOOKING] ✅ Email triggered successfully for bookingId: ${bookingId}`, emailResult)
        }
      } catch (emailError) {
        console.error(`[BOOKING] ❌ Failed to trigger email for bookingId ${bookingId}:`, emailError.message)
        // Continue anyway - booking is saved even if email fails
      }

      // Redirect to success page
      const successParams = new URLSearchParams({
        name,
        email,
        eventType,
        date: formattedDate,
        slot: selectedSlot.time,
        package: packageVal,
        bookingId,
        amount,
      })

      router.push(`/success?${successParams.toString()}`)
    } catch (error) {
      console.error("Error completing payment:", error)
      setErrorMessage(
        error.message || "Failed to complete booking. Please try again."
      )
    } finally {
      setLoading(false)
    }
  }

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
              Step 2: Select Slot
            </p>
            <h1 className="text-3xl font-semibold sm:text-4xl">
              Choose your preferred time
            </h1>
          </div>

          {errorMessage && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 rounded-lg border border-red-500/50 bg-red-500/10 p-4 text-red-200"
            >
              {errorMessage}
            </motion.div>
          )}

          <div className="grid gap-8 grid-cols-1 lg:grid-cols-3">
            {/* Left: Available Slots */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-lg font-medium">Available Slots for {formattedDate}</h2>

              <div className="grid gap-3 grid-cols-1 sm:grid-cols-2">
                {availableSlots.map((slot) => (
                  <motion.button
                    key={slot.id}
                    onClick={() => slot.available && setSelectedSlot(slot)}
                    disabled={!slot.available}
                    whileHover={slot.available ? { scale: 1.02 } : {}}
                    className={`relative rounded-lg border-2 p-4 text-left transition duration-200 ${
                      selectedSlot?.id === slot.id
                        ? "border-white bg-white/20"
                        : slot.available
                          ? "border-white/20 bg-white/5 hover:border-white/40"
                          : "border-white/10 bg-white/2 opacity-50 cursor-not-allowed"
                    }`}
                  >
                    <div className="font-medium text-white">{slot.time}</div>
                    <div className="text-xs text-white/60 mt-1">
                      {slot.available ? "Available" : "Unavailable"}
                    </div>
                    {selectedSlot?.id === slot.id && (
                      <div className="absolute top-2 right-2">
                        <svg
                          className="h-5 w-5 text-white"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Right: Payment Summary */}
            <div className="space-y-4">
              <h2 className="text-lg font-medium">Order Summary</h2>

              <div className="rounded-lg border border-white/10 bg-white/5 p-4 space-y-3">
                <div className="space-y-1">
                  <p className="text-xs text-white/60">Name</p>
                  <p className="font-medium text-white">{name}</p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-white/60">Email</p>
                  <p className="font-medium text-white break-all text-sm">{email}</p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-white/60">Event Type</p>
                  <p className="font-medium text-white">{eventType}</p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-white/60">Date</p>
                  <p className="font-medium text-white">{formattedDate}</p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs text-white/60">Time Slot</p>
                  <p className="font-medium text-white">
                    {selectedSlot ? selectedSlot.time : "Not selected"}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10">
                  <p className="text-xs text-white/60">Package</p>
                  <p className="font-medium text-white text-lg">
                    {packagePrices[packageVal]}
                  </p>
                </div>
              </div>

              <button
                onClick={handleCompletePayment}
                disabled={!selectedSlot || loading}
                className="w-full rounded-lg bg-white px-4 py-3 font-medium text-black transition duration-200 hover:-translate-y-0.5 hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white/60 focus:ring-offset-2 focus:ring-offset-black disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              >
                {loading ? "Processing..." : "Complete Payment"}
              </button>
            </div>
          </div>
        </motion.section>
      </div>
    </main>
  )
}
