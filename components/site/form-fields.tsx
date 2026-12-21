"use client"

import * as React from "react"
import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react"
import { COMPANY_CONTACT } from "@/lib/constants"
import { cn } from "@/lib/utils"

const controlClass =
  "block w-full rounded border bg-white px-3.5 text-base text-navy transition-colors placeholder:text-slate-500 hover:border-slate-600"

interface FieldProps {
  label: string
  name: string
  error?: string
  hint?: string
  required?: boolean
}

function FieldFrame({
  label,
  error,
  hint,
  required,
  children,
}: FieldProps & { children: (props: React.AriaAttributes & { id: string; className: string }) => React.ReactNode }) {
  // Next.js can keep the previous page hidden in the document, so ids must be unique across forms.
  const id = React.useId()
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ")
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-navy">
        {label}
        {!required && <span className="font-normal text-slate-600"> (optional)</span>}
      </label>
      {children({
        id,
        className: cn(controlClass, error ? "border-red-700" : "border-slate-400"),
        "aria-required": required,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": describedBy || undefined,
      })}
      {hint && (
        <p id={`${id}-hint`} className="mt-2 text-sm text-slate-600">
          {hint}
        </p>
      )}
      <FieldError id={`${id}-error`} error={error} />
    </div>
  )
}

function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null
  return (
    <p id={id} className="mt-2 flex gap-2 text-sm font-medium text-red-700">
      <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      {error}
    </p>
  )
}

export function TextField({
  type = "text",
  autoComplete,
  ...field
}: FieldProps & { type?: "text" | "email" | "tel" | "date"; autoComplete?: string }) {
  return (
    <FieldFrame {...field}>
      {({ className, ...props }) => (
        <input
          {...props}
          name={field.name}
          type={type}
          autoComplete={autoComplete}
          className={cn(className, "h-12")}
        />
      )}
    </FieldFrame>
  )
}

export function TextareaField({ rows = 6, ...field }: FieldProps & { rows?: number }) {
  return (
    <FieldFrame {...field}>
      {({ className, ...props }) => (
        <textarea {...props} name={field.name} rows={rows} className={cn(className, "py-3 leading-relaxed")} />
      )}
    </FieldFrame>
  )
}

export function SelectField({ options, ...field }: FieldProps & { options: string[] }) {
  return (
    <FieldFrame {...field}>
      {({ className, ...props }) => (
        <select {...props} name={field.name} defaultValue="" className={cn(className, "h-12")}>
          <option value="" disabled>
            Select an option
          </option>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      )}
    </FieldFrame>
  )
}

export function RadioField({ label, name, options, error }: FieldProps & { options: string[] }) {
  const errorId = React.useId()
  return (
    <fieldset
      role="radiogroup"
      aria-required="true"
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? errorId : undefined}
    >
      <legend className="mb-2 text-sm font-semibold text-navy">{label}</legend>
      <div className="grid gap-3 sm:grid-cols-3">
        {options.map((option) => (
          <label
            key={option}
            className="flex min-h-12 cursor-pointer items-center gap-3 rounded border border-slate-400 bg-white px-4 text-navy transition-colors hover:border-slate-600 has-checked:border-brand has-checked:bg-brand-tint"
          >
            <input
              type="radio"
              name={name}
              value={option}
              className="h-4 w-4 accent-brand"
            />
            {option}
          </label>
        ))}
      </div>
      <FieldError id={errorId} error={error} />
    </fieldset>
  )
}

export function FormFooter({ status, label }: { status: string; label: string }) {
  const isSubmitting = status === "submitting"
  return (
    <div className="space-y-5">
      <p className="text-sm leading-relaxed text-slate-600">
        <span className="font-semibold text-navy">Privacy: </span>
        we use these details to respond to your enquiry. The form is processed by Formspree, our form provider. Please
        do not include medical or other sensitive personal information. To ask about your information, email{" "}
        <a href={`mailto:${COMPANY_CONTACT.email}`} className="wrap-anywhere text-brand underline underline-offset-2">
          {COMPANY_CONTACT.email}
        </a>
        .
      </p>
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded bg-brand px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:bg-slate-600 sm:w-auto"
      >
        {isSubmitting && <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" />}
        {isSubmitting ? "Sending…" : label}
      </button>
      <div role="alert">
        {status === "error" && (
          <p className="rounded border border-red-300 bg-red-50 p-4 leading-relaxed text-red-800">
            Your message was not sent. Your details are still in the form, so please try again. You can also email us at{" "}
            <a href={`mailto:${COMPANY_CONTACT.email}`} className="wrap-anywhere font-semibold underline">
              {COMPANY_CONTACT.email}
            </a>
            .
          </p>
        )}
      </div>
    </div>
  )
}

export function FormSuccess({ againLabel, onReset }: { againLabel: string; onReset: () => void }) {
  const headingRef = React.useRef<HTMLHeadingElement>(null)

  // The form has been replaced, so move focus to the confirmation.
  React.useEffect(() => headingRef.current?.focus(), [])

  return (
    <div className="rounded border border-slate-200 bg-white p-7 lg:p-10" role="status">
      <CircleCheck className="h-12 w-12 text-brand" aria-hidden="true" />
      <h2 ref={headingRef} tabIndex={-1} className="mt-5 text-2xl font-semibold text-navy outline-none!">
        Thank you for your enquiry
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        We have received your message and will get back to you.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-7 inline-flex min-h-12 items-center justify-center rounded border border-navy/25 px-6 py-3 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-mist"
      >
        {againLabel}
      </button>
    </div>
  )
}
