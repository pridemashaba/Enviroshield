"use client"

import Link from "next/link"
import { useSyncExternalStore } from "react"
import { inter } from "@/components/site/fonts"
import { COOKIE_NOTICE_COOKIE } from "@/lib/constants"
import { cn } from "@/lib/utils"

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365

const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function isDismissed() {
  return document.cookie.split("; ").some((entry) => entry.startsWith(`${COOKIE_NOTICE_COOKIE}=`))
}

function dismiss() {
  const secure = window.location.protocol === "https:" ? "; Secure" : ""
  document.cookie = `${COOKIE_NOTICE_COOKIE}=dismissed; Max-Age=${ONE_YEAR_SECONDS}; Path=/; SameSite=Lax${secure}`
  listeners.forEach((listener) => listener())
}

/**
 * A short notice at the bottom of the screen saying the site uses only an
 * essential cookie. It is not rendered on the server (the server snapshot is
 * "dismissed"), so it never delays the page or shifts its layout.
 */
export function CookieNotice() {
  const dismissed = useSyncExternalStore(subscribe, isDismissed, () => true)
  if (dismissed) return null

  return (
    <section
      aria-label="Cookie notice"
      className={cn(
        inter.className,
        "fixed inset-x-3 bottom-3 z-50 rounded-lg border border-white/15 bg-deep p-5 text-sm text-slate-200 shadow-2xl sm:inset-x-auto sm:left-6 sm:bottom-6 sm:max-w-md",
      )}
    >
      <p className="leading-relaxed">
        <span className="font-semibold text-white">Cookies: </span>
        this website uses one essential cookie, to remember that you have closed this notice. We do not use advertising
        or tracking cookies.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button
          type="button"
          onClick={dismiss}
          className="min-h-11 rounded bg-gold px-5 font-semibold text-deep transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          OK
        </button>
        <Link
          href="/cookie-policy"
          className="py-2 font-medium text-white underline underline-offset-4 hover:text-gold"
        >
          Read our Cookie Policy
        </Link>
      </div>
    </section>
  )
}
