import { Header } from "@/components/layout/header"
import FooterWrapper from "@/components/layout/footer-wrapper"

/**
 * The homepage keeps its own header and footer, so changes to the internal
 * pages in app/(site) cannot affect how it looks or behaves.
 */
export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <FooterWrapper />
    </>
  )
}
