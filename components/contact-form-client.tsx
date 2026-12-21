"use client"

import { FormFooter, FormSuccess, TextField, TextareaField } from "@/components/site/form-fields"
import { email, optional, required, telephone, useEnquiryForm } from "@/lib/use-enquiry-form"

const VALIDATORS = {
  fullName: [required("Enter your full name.")],
  email: [required("Enter your email address."), email],
  phone: [optional(telephone)],
  message: [required("Enter your message.")],
}

export function ContactFormClient() {
  const { status, errors, onSubmit, onChange, reset } = useEnquiryForm(VALIDATORS)

  if (status === "success") {
    return <FormSuccess againLabel="Send Another Message" onReset={reset} />
  }

  return (
    <form
      onSubmit={onSubmit}
      onChange={onChange}
      noValidate
      aria-labelledby="contact-form-heading"
      className="space-y-6 rounded border border-slate-200 bg-white p-5 sm:p-8 lg:p-10"
    >
      <h2 id="contact-form-heading" className="text-2xl font-semibold tracking-tight text-navy">
        Send us a message
      </h2>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Full name" name="fullName" autoComplete="name" required error={errors.fullName} />
        <TextField label="Email" name="email" type="email" autoComplete="email" required error={errors.email} />
        <TextField label="Telephone" name="phone" type="tel" autoComplete="tel" error={errors.phone} />
        <TextField label="Company or organisation" name="company" autoComplete="organization" />
      </div>
      <TextareaField label="Message" name="message" required error={errors.message} />
      <FormFooter status={status} label="Send Message" />
    </form>
  )
}
