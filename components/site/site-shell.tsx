import { Inter } from "next/font/google"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import { cn } from "@/lib/utils"

const inter = Inter({ subsets: ["latin"], display: "swap" })

/** Header, footer and typography for every page except the homepage. */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className={cn(inter.className, "site flex min-h-screen flex-col bg-white text-slate-700")}>
      <a
        href="#main-content"
        className="sr-only z-[60] rounded bg-white font-semibold text-navy focus:not-sr-only focus:fixed! focus:left-4 focus:top-4 focus:px-4! focus:py-3!"
      >
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="flex-1 scroll-mt-20 outline-none!">
        {children}
      </main>
      <SiteFooter />
    </div>
  )
}
