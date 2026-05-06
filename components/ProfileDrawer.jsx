"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import {
  CalendarDays,
  History,
  Settings,
  Phone,
  Lock,
  LogOut,
  X,
} from "lucide-react"

export default function ProfileDrawer({
  isOpen,
  user,
  onClose,
  onLogin,
  onLogout,
  loggingIn,
  loggingOut,
}) {
  const panelRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose()
      }
    }

    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const isGuest = !user

  const menuItems = [
    {
      label: "Book Slots",
      href: "/booking",
      icon: CalendarDays,
      disabled: false,
    },
    {
      label: "Booking History",
      href: "/profile",
      icon: History,
      disabled: isGuest,
    },
    {
      label: "Booking Management",
      href: "/profile",
      icon: Settings,
      disabled: isGuest,
    },
    {
      label: "Contact",
      href: "#footer",
      icon: Phone,
      disabled: false,
    },
  ]

  return (
    <div className="fixed inset-0 z-[100]">
      <button
        type="button"
        aria-label="Close drawer"
        className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <aside
        ref={panelRef}
        className="absolute right-0 top-0 h-full w-[92vw] max-w-[390px] bg-[#f8f8f8] shadow-2xl border-l border-black/10 animate-[slideIn_.25s_ease-out]"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-black/10 px-5 py-4">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-black/45">Account</p>
              <h2 className="text-2xl font-semibold text-black">{isGuest ? "Hey!" : "Welcome"}</h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/15 text-black/70 hover:bg-black/5"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="px-5 pt-5">
            {isGuest ? (
              <div className="rounded-2xl bg-white shadow-sm border border-black/10 p-4">
                <p className="text-sm font-semibold text-black">Unlock special offers & great benefits</p>
                <button
                  type="button"
                  onClick={onLogin}
                  disabled={loggingIn}
                  className="mt-4 w-full rounded-xl bg-black px-4 py-2.5 text-sm font-medium text-white hover:bg-black/90 disabled:opacity-60"
                >
                  {loggingIn ? "Signing in..." : "Login"}
                </button>
              </div>
            ) : (
              <div className="rounded-2xl bg-white shadow-sm border border-black/10 p-4">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={user.photoURL || "https://ui-avatars.com/api/?background=111111&color=ffffff&name=User"}
                    alt={user.displayName || "User"}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-black">{user.displayName || "User"}</p>
                    <p className="truncate text-xs text-black/60">{user.email}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="px-3 pt-5">
            <ul className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon
                const content = (
                  <>
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </div>
                    {item.disabled && <Lock className="h-4 w-4" />}
                  </>
                )

                if (item.disabled) {
                  return (
                    <li key={item.label}>
                      <div className="flex items-center justify-between rounded-xl px-3 py-3 text-black/40 bg-black/[0.03] cursor-not-allowed">
                        {content}
                      </div>
                    </li>
                  )
                }

                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="flex items-center justify-between rounded-xl px-3 py-3 text-black hover:bg-black/[0.05]"
                    >
                      {content}
                    </Link>
                  </li>
                )
              })}
            </ul>

            {isGuest && (
              <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs text-amber-800">
                Login to unlock booking history and manage your bookings
              </div>
            )}
          </div>

          {!isGuest && (
            <div className="mt-auto p-4">
              <button
                type="button"
                onClick={onLogout}
                disabled={loggingOut}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-100 disabled:opacity-60"
              >
                <LogOut className="h-4 w-4" />
                {loggingOut ? "Logging out..." : "Logout"}
              </button>
            </div>
          )}
        </div>
      </aside>

      <style jsx>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0%);
          }
        }
      `}</style>
    </div>
  )
}
