"use client"

import * as React from "react"
import {
  FormFooter,
  FormSuccess,
  RadioField,
  SelectField,
  TextField,
  TextareaField,
} from "@/components/site/form-fields"
import { INDUSTRY_LIST, SERVICE_LIST } from "@/lib/site-content"
import { email, notInPast, optional, required, telephone, useEnquiryForm } from "@/lib/use-enquiry-form"

const SERVICE_OPTIONS = [...SERVICE_LIST.map((service) => service.title), "Compliance Support", "Other"]
const INDUSTRY_OPTIONS = [...INDUSTRY_LIST.map((industry) => industry.name), "Other"]
const CONTACT_METHOD_OPTIONS = ["Email", "Phone", "Either"]

const VALIDATORS = {
  fullName: [required("Enter your full name.")],
  company: [required("Enter your company or organisation.")],
  email: [required("Enter your email address."), email],
  phone: [required("Enter your telephone number."), telephone],
  service: [required("Select the service you need.")],
  industry: [required("Select your industry.")],
  location: [required("Enter the location of the work.")],
  description: [required("Describe what you need.")],
  contactMethod: [required("Choose how you would like us to contact you.")],
  preferredDate: [optional(notInPast)],
}

export function QuoteFormClient() {
  const { status, errors, onSubmit, onChange, reset } = useEnquiryForm(VALIDATORS)
  const formRef = React.useRef<HTMLFormElement>(null)

  // Links such as /request-quote?service=Environmental+Health preselect an option.
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    for (const name of ["service", "industry"]) {
      const select = formRef.current?.elements.namedItem(name)
      const value = params.get(name)
      if (value && select instanceof HTMLSelectElement && [...select.options].some((o) => o.value === value)) {
        select.value = value
      }
    }
  }, [])

  if (status === "success") {
    return <FormSuccess againLabel="Send Another Request" onReset={reset} />
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      onChange={onChange}
      noValidate
      aria-label="Request a quote"
      className="space-y-10 rounded border border-slate-200 bg-white p-5 sm:p-8 lg:p-10"
    >
      <FormGroup title="Your details">
        <div className="grid gap-6 sm:grid-cols-2">
          <TextField label="Full name" name="fullName" autoComplete="name" required error={errors.fullName} />
          <TextField
            label="Company or organisation"
            name="company"
            autoComplete="organization"
            required
            error={errors.company}
          />
          <TextField label="Email" name="email" type="email" autoComplete="email" required error={errors.email} />
          <TextField label="Telephone" name="phone" type="tel" autoComplete="tel" required error={errors.phone} />
        </div>
      </FormGroup>

      <FormGroup title="Your requirements">
        <div className="grid gap-6 sm:grid-cols-2">
          <SelectField label="Service required" name="service" options={SERVICE_OPTIONS} required error={errors.service} />
          <SelectField label="Industry" name="industry" options={INDUSTRY_OPTIONS} required error={errors.industry} />
        </div>
        <TextField
          label="Location"
          name="location"
          hint="The town, city or site where the work is needed."
          required
          error={errors.location}
        />
        <TextareaField
          label="Description of requirements"
          name="description"
          hint="Include any specific concerns, site details or deadlines."
          required
          error={errors.description}
        />
      </FormGroup>

      <FormGroup title="Contact preferences">
        <RadioField
          label="Preferred contact method"
          name="contactMethod"
          options={CONTACT_METHOD_OPTIONS}
          required
          error={errors.contactMethod}
        />
        <div className="sm:max-w-xs">
          <TextField
            label="Preferred consultation date"
            name="preferredDate"
            type="date"
            hint="We will confirm availability with you."
            error={errors.preferredDate}
          />
        </div>
      </FormGroup>

      <FormFooter status={status} label="Submit Request" />
    </form>
  )
}

function FormGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-6">
      <h2 className="border-b border-slate-200 pb-3 text-xl font-semibold text-navy">{title}</h2>
      {children}
    </div>
  )
}
