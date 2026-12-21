"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import {
  Menu,
  X,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { MENU_LINKS, BRAND } from "@/lib/constants"

export function Header() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <div className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="h-20 flex items-center justify-between px-6 sm:px-8">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="flex items-center gap-2"
            onClick={() => setIsOpen(false)}
          >
            <Image
              src="/N.M.%20ENVIROSHIELD%20CONSULTING%20(Pty)%20Ltd%20Logo-04.png"
              alt={`${BRAND.name} logo`}
              width={128}
              height={64}
              className="h-16 w-auto"
              priority
            />
          </Link>

          <nav className="hidden md:flex items-center gap-4 text-base font-medium text-slate-600">
            {MENU_LINKS.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "transition-colors hover:text-forest",
                    isActive
                      ? "text-forest"
                      : "text-slate-600",
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsOpen((prev) => !prev)}>
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
          <Link href="/contact" className="hidden sm:block">
            <Button variant="outline" size="sm">
              Contact Us
            </Button>
          </Link>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <div className="px-6 pb-6 pt-4 space-y-4">
            {MENU_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "block px-3 py-2.5 rounded-lg text-base font-medium transition-colors",
                  pathname === link.href
                    ? "bg-light text-forest"
                    : "text-slate-600 hover:bg-slate-50",
                )}
                onClick={() => setIsOpen(false)}
              >
                {link.label} <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            ))}
            <div className="pt-4">
              <Link href="/contact">
                <Button className="w-full">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Header
