"use client"

import * as React from "react"
import { FORMSPREE_ENDPOINT } from "@/lib/constants"

export type FormErrors = Record<string, string>
export type Validator = (value: string) => string | undefined

export const required =
  (message: string): Validator =>
  (value) =>
    value ? undefined : message

export const email: Validator = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) ? undefined : "Enter a valid email address, such as name@company.co.za."

export const telephone: Validator = (value) => {
  const digits = value.replace(/\D/g, "").length
  return /^\+?[\d\s().-]+$/.test(value) && digits >= 9 && digits <= 15
    ? undefined
    : "Enter a valid telephone number, such as 081 234 5678."
}

export const notInPast: Validator = (value) => {
  const now = new Date()
  const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map((part) => String(part).padStart(2, "0"))
    .join("-")
  return value >= today ? undefined : "Choose today or a later date."
}

/** Skips the check when the field is empty. */
export const optional =
  (validator: Validator): Validator =>
  (value) =>
    value ? validator(value) : undefined

/**
 * Validates a form, posts it to Formspree and tracks its state.
 * Define `validators` outside the component, in the order the fields appear.
 */
export function useEnquiryForm(validators: Record<string, Validator[]>) {
  const [status, setStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle")
  const [errors, setErrors] = React.useState<FormErrors>({})
  // A ref blocks a second submission before the disabled button has rendered.
  const inFlight = React.useRef(false)

  const check = (name: string, data: FormData) => {
    const value = String(data.get(name) ?? "").trim()
    for (const validator of validators[name]) {
      const message = validator(value)
      if (message) return message
    }
  }

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (inFlight.current) return

    const form = event.currentTarget
    const data = new FormData(form)
    const found: FormErrors = {}
    for (const name of Object.keys(validators)) {
      const message = check(name, data)
      if (message) found[name] = message
    }
    setErrors(found)

    const [firstInvalid] = Object.keys(found)
    if (firstInvalid) {
      setStatus("idle")
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    for (const [name, value] of [...data.entries()]) {
      if (value === "") data.delete(name)
    }

    inFlight.current = true
    setStatus("submitting")
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      })
      setStatus(response.ok ? "success" : "error")
    } catch {
      setStatus("error")
    } finally {
      inFlight.current = false
    }
  }

  /** Clears or updates a message once the visitor corrects that field. */
  const onChange = (event: React.FormEvent<HTMLFormElement>) => {
    const { name } = event.target as HTMLInputElement
    if (!errors[name]) return
    const message = check(name, new FormData(event.currentTarget))
    setErrors((current) => {
      const next = { ...current }
      if (message) next[name] = message
      else delete next[name]
      return next
    })
  }

  return { status, errors, onSubmit, onChange, reset: () => setStatus("idle") }
}
