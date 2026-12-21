import { inter } from "@/components/site/fonts"
import { SiteHeader } from "@/components/site/site-header"
import FooterWrapper from "@/components/layout/footer-wrapper"
import { cn } from "@/lib/utils"

/**
 * The homepage uses the same navbar as the internal pages. The rest of the
 * page keeps its own design and footer.
 */
export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* "contents" adds no box, so the navbar still sticks to the top of the page. */}
      <div className={cn(inter.className, "site contents")}>
        <SiteHeader />
      </div>
      <main>{children}</main>
      <FooterWrapper />
    </>
  )
}
