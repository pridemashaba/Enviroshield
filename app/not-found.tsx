import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist.",
}

export default function NotFound() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 text-center">
        <h1 className="text-4xl font-bold text-deep mb-4">Page Not Found</h1>
        <p className="text-slate-600 mb-8">The page you are looking for does not exist.</p>
        <Link
          href="/"
          className="inline-block bg-forest text-white px-6 py-3 rounded-lg hover:bg-deep transition-colors font-medium"
        >
          Return to Homepage
        </Link>
      </div>
    </section>
  )
}
