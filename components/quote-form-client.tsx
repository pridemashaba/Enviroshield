"use client"

import * as React from "react"
import { useFormStatus } from "react-dom"
import { FORMSPREE_ENDPOINT } from "@/lib/constants"

const SERVICE_OPTIONS = [
  "Occupational Health & Safety",
  "Environmental Health",
  "Training & Capacity Building",
  "Compliance Support",
  "Other",
]

const INDUSTRY_OPTIONS = [
  "Manufacturing & Industrial",
  "Construction & Engineering",
  "Mining & Resources",
  "Healthcare & Medical",
  "Education & Training",
  "Government & Public Sector",
  "Other",
]

const CONTACT_METHOD_OPTIONS = ["Email", "Phone", "Either"]

export function QuoteFormClient({
  serviceOptions = SERVICE_OPTIONS,
  industryOptions = INDUSTRY_OPTIONS,
  contactMethodOptions = CONTACT_METHOD_OPTIONS,
}: {
  serviceOptions?: string[]
  industryOptions?: string[]
  contactMethodOptions?: string[]
}) {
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
      <div className="max-w-2xl mx-auto text-center py-20">
        <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 mx-auto mb-6">
          <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </div>
        <h2 className="text-2xl font-bold text-deep mb-3">Thank you for your enquiry</h2>
        <p className="text-slate-600 mb-8">
          We have received your message and will get back to you shortly.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="button-submit"
        >
          Send Another Request
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl mx-auto space-y-6"
      noValidate
    >
      <div className="grid md:grid-cols-2 gap-6">
        <TextField label="Full name" name="fullName" required />
        <TextField label="Company or organisation" name="company" required />
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <TextField label="Email address" name="email" type="email" required />
        <TextField label="Phone number" name="phone" type="tel" required />
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <SelectField label="Service required" name="service" options={serviceOptions} required />
        <SelectField label="Industry" name="industry" options={industryOptions} required />
      </div>
      <div>
        <LabelField label="Location" name="location" required />
      </div>
      <div>
        <TextareaField
          label="Description of requirements"
          name="description"
          rows={5}
          required
          placeholder="Please describe your requirements, including any specific concerns, site details or timeline."
        />
      </div>
      <div>
        <RadioField
          label="Preferred contact method"
          name="contactMethod"
          options={contactMethodOptions}
          required
        />
      </div>
      <div className="pt-4">
        <SubmitButton status={status}>
          {status === "submitting" ? "Sending…" : "Submit Request"}
        </SubmitButton>
      </div>
      {status === "error" && (
        <p className="text-xs text-red-600 text-center mb-4">
          Something went wrong. Please try again or email us directly.
        </p>
      )}
    </form>
  )
}

function SubmitButton({ children, status }: { children: React.ReactNode; status: string }) {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending || status === "submitting"}
      className="button-submit"
    >
      {children}
    </button>
  )
}

function TextField({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string
  name: string
  type?: string
  required?: boolean
  placeholder?: string
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-forest focus:border-forest"
        aria-required={required}
      />
    </div>
  )
}

function SelectField({
  label,
  name,
  options,
  required,
}: {
  label: string
  name: string
  options: string[]
  required?: boolean
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <select
        id={name}
        name={name}
        required={required}
        className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-forest focus:border-forest"
        aria-required={required}
      >
        <option value="" disabled>
          Select an option
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  )
}

function LabelField({
  label,
  name,
  required,
}: {
  label: string
  name: string
  required?: boolean
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        id={name}
        name={name}
        required={required}
        className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-forest focus:border-forest"
        aria-required={required}
      />
    </div>
  )
}

function TextareaField({
  label,
  name,
  rows,
  required,
  placeholder,
}: {
  label: string
  name: string
  rows: number
  required?: boolean
  placeholder?: string
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        rows={rows}
        required={required}
        placeholder={placeholder}
        className="h-32 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-forest focus:border-forest"
        aria-required={required}
      />
    </div>
  )
}

function RadioField({
  label,
  name,
  options,
  required,
}: {
  label: string
  name: string
  options: string[]
  required?: boolean
}) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-slate-700">{label}</label>
      <div className="grid md:grid-cols-3 gap-4">
        {options.map((opt) => (
          <label key={opt} className="flex items-center gap-2 p-3 rounded-lg border border-slate-200 bg-white cursor-pointer hover:border-forest transition-colors">
            <input
              type="radio"
              name={name}
              value={opt}
              required={required}
              className="h-4 w-4 text-forest border-slate-300 focus:ring-forest"
            />
            {opt}
          </label>
        ))}
      </div>
    </div>
  )
}
