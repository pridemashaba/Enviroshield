"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { ButtonLink } from "@/components/site/button-link"
import { BRAND, NAV_LINKS } from "@/lib/constants"
import { cn } from "@/lib/utils"

const LINKS = NAV_LINKS.filter((link) => link.href !== "/request-quote")

export function SiteHeader() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = React.useState(false)
  const toggleRef = React.useRef<HTMLButtonElement>(null)
  const close = () => setIsOpen(false)

  React.useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [isOpen])

  // A service detail page also highlights "Our Services".
  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`))
  const ariaCurrent = (href: string) => (pathname === href ? ("page" as const) : undefined)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-20 max-w-[90rem] items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="shrink-0" onClick={close}>
          <Image
            src="/N.M.%20ENVIROSHIELD%20CONSULTING%20(Pty)%20Ltd%20Logo-04.png"
            alt={`${BRAND.name} home`}
            width={128}
            height={64}
            className="h-16 w-auto"
            loading="eager"
          />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={ariaCurrent(link.href)}
                  className={cn(
                    "flex h-20 items-center border-y-2 border-t-transparent px-2.5 text-sm font-medium transition-colors hover:text-brand",
                    isActive(link.href) ? "border-b-brand text-brand" : "border-b-transparent text-slate-700",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <ButtonLink href="/request-quote" onClick={close} className="hidden sm:inline-flex">
            Request a Quote
          </ButtonLink>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-12 w-12 items-center justify-center rounded text-navy transition-colors hover:bg-mist xl:hidden"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-slate-200 bg-white shadow-lg xl:hidden"
      >
        <ul className="px-5 py-3 sm:px-8">
          {LINKS.map((link) => (
            <li key={link.href} className="border-b border-slate-100">
              <Link
                href={link.href}
                aria-current={ariaCurrent(link.href)}
                onClick={close}
                className={cn(
                  "flex min-h-12 items-center border-l-4 px-3 text-base font-medium transition-colors hover:text-brand",
                  isActive(link.href) ? "border-l-brand bg-brand-tint text-brand" : "border-l-transparent text-slate-700",
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="py-4 sm:hidden">
            <ButtonLink href="/request-quote" onClick={close} className="flex w-full">
              Request a Quote
            </ButtonLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}
