import React, { useEffect, useState } from "react"
import { AlertTriangle, X } from "lucide-react"
import { useAuth } from "../lib/auth"

// ── Edit these to change or switch off the notice ────────────────────────────
// Set SERVICE_NOTICE.enabled = false (and redeploy) once LUNA is back.
// Change `id` to make the notice show again for people who already dismissed it.
export const SERVICE_NOTICE = {
  enabled: true,
  id: "luna-outage-2026-12",
  title: "Delays to offers and COEs",
  message:
    "Our student management system (LUNA) is currently experiencing an outage. " +
    "Because offers and COEs are created in LUNA, the issuing of offers and COEs may be delayed until the system is restored.",
  detail:
    "Your applications are safe. You can continue to submit applications, upload documents and send messages as normal, " +
    "and we will process everything as soon as LUNA is back online. Thank you for your patience.",
}

export function ServiceNotice() {
  const { user, isStaff } = useAuth()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    // Agents and direct students only: never shown to Holmes staff
    if (!SERVICE_NOTICE.enabled || !user || isStaff) return
    try {
      if (sessionStorage.getItem("dismissed_notice") === SERVICE_NOTICE.id) return
    } catch { /* storage unavailable: just show it */ }
    setOpen(true)
  }, [user, isStaff])

  const close = () => {
    setOpen(false)
    try { sessionStorage.setItem("dismissed_notice", SERVICE_NOTICE.id) } catch { /* ignore */ }
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-notice-title"
      onClick={close}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-white shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1.5 bg-amber-500" />
        <button
          onClick={close}
          aria-label="Close"
          className="absolute right-3 top-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-10 w-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
            </div>
            <h2 id="service-notice-title" className="text-lg font-semibold text-slate-900">
              {SERVICE_NOTICE.title}
            </h2>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed mb-3">{SERVICE_NOTICE.message}</p>
          <p className="text-sm text-slate-500 leading-relaxed mb-5">{SERVICE_NOTICE.detail}</p>
          <div className="flex items-center justify-between gap-3">
            <a href="mailto:admissions@holmes.edu.au" className="text-xs text-red-700 hover:underline">
              Questions? admissions@holmes.edu.au
            </a>
            <button
              onClick={close}
              className="px-5 py-2 rounded-lg bg-red-800 hover:bg-red-900 text-white text-sm font-medium transition-colors"
            >
              Got it
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
