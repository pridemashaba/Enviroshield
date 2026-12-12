"use client"

import * as React from "react"
import { FORMSPREE_ENDPOINT } from "@/lib/constants"

interface FieldProps {
  label: string
  name: string
  type?: string
  required?: boolean
  placeholder?: string
  as?: "textarea"
  rows?: number
}

export function ContactFormClient() {
  const [status, setStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("submitting")

    const formData = new FormData(e.currentTarget as HTMLFormElement)

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      })

      if (response.ok) {
        setStatus("success")
        ;(e.currentTarget as HTMLFormElement).reset()
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
  }

  if (status === "success") {
    return (
      <div className="space-y-6 p-8 rounded-xl border border-slate-200 bg-white shadow-sm text-center">
        <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 mx-auto mb-6">
          <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </div>
        <h2 className="text-xl font-bold text-deep mb-3">Thank you for your enquiry</h2>
        <p className="text-slate-600 mb-6">
          We have received your message and will get back to you shortly.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="button-submit"
        >
          Send Another Message
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 p-8 rounded-xl border border-slate-200 bg-white shadow-sm"
      noValidate
    >
      <div className="grid md:grid-cols-2 gap-6">
        <Field label="Full name" name="fullName" required />
        <Field label="Email address" name="email" type="email" required />
      </div>
      <Field label="Phone number" name="phone" type="tel" />
      <Field label="Company or organisation" name="company" />
      <Field
        label="Message"
        name="message"
        as="textarea"
        rows={5}
        required
        placeholder="How can we help you?"
      />
      <button type="submit" className="button-submit w-full">
        Send Message
      </button>
      {status === "error" && (
        <p className="text-xs text-red-600 text-center mb-4">
          Something went wrong. Please try again or email us directly.
        </p>
      )}
    </form>
  )
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  as,
  rows,
}: FieldProps) {
  const Common = {
    className: "flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-forest focus:border-forest",
    required,
    "aria-required": required,
  } as const

  if (as === "textarea") {
    return (
      <div className="space-y-2">
        <label htmlFor={name} className="block text-sm font-medium text-slate-700">
          {label}
        </label>
        <textarea id={name} name={name} rows={rows} placeholder={placeholder} {...Common} />
      </div>
    )
  }

  return (
    <div className="space-y-2">
      <label htmlFor={name} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input id={name} name={name} type={type} placeholder={placeholder} {...Common} />
    </div>
  )
}
