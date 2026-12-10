'use client'

import React, { ReactNode, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { submitContactForm } from '@/lib/actions/contact-submission/submitContactForm'
import {
  contactFormSchema,
  ContactFormValues,
  SERVICE_OPTIONS
} from '@/lib/schemas/contact.schema'
import { Check } from 'lucide-react'

const initialForm: ContactFormValues = {
  firstName: '',
  lastName: '',
  email: '',
  phoneNumber: '',
  businessName: '',
  service: '',
  message: '',
  website: ''
}

const inputClass =
  'w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-white placeholder:text-subtle transition-colors duration-200 focus:border-aqua focus:outline-none aria-invalid:border-red-400'

const Field = ({
  id,
  label,
  required,
  error,
  children
}: {
  id: keyof ContactFormValues
  label: string
  required?: boolean
  error?: string
  children: ReactNode
}) => (
  <div>
    <label
      htmlFor={id}
      className="block mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted"
    >
      {label}
      {required && (
        <span aria-hidden="true" className="text-aqua">
          {' '}
          *
        </span>
      )}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-red-400">
        {error}
      </p>
    )}
  </div>
)

const ContactForm = () => {
  const [error, setError] = useState<string | null>(null)
  const [sentTo, setSentTo] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: initialForm
  })

  const onSubmit = async (values: ContactFormValues) => {
    setError(null)
    const result = await submitContactForm(values)
    if (result.success) {
      setSentTo(values.firstName)
      reset(initialForm)
    } else {
      setError(result.error)
    }
  }

  // Wires an input to react-hook-form plus its error message for screen readers
  const fieldProps = (name: keyof ContactFormValues) => ({
    id: name,
    ...register(name),
    'aria-invalid': !!errors[name],
    'aria-describedby': errors[name] ? `${name}-error` : undefined
  })

  if (sentTo !== null) {
    return (
      <div role="status" className="flex flex-col items-center text-center py-12">
        <div className="bg-aqua-gradient w-14 h-14 rounded-full flex items-center justify-center mb-6">
          <Check className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-2xl font-bold mb-2">Thanks, {sentTo}!</h3>
        <p className="font-body text-muted max-w-sm mb-8">
          Your message is on its way to Pam. She&apos;ll be in touch soon.
        </p>
        <button
          type="button"
          onClick={() => setSentTo(null)}
          className="text-sm font-semibold text-aqua hover:text-white transition-colors"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Contact form"
      className="flex flex-col gap-5"
    >
      {/* Honeypot: hidden from people, filled in by bots */}
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="website">Website</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field id="firstName" label="First name" required error={errors.firstName?.message}>
          <input
            type="text"
            autoComplete="given-name"
            placeholder="Jane"
            aria-required="true"
            className={inputClass}
            {...fieldProps('firstName')}
          />
        </Field>
        <Field id="lastName" label="Last name" required error={errors.lastName?.message}>
          <input
            type="text"
            autoComplete="family-name"
            placeholder="Smith"
            aria-required="true"
            className={inputClass}
            {...fieldProps('lastName')}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field id="email" label="Email" required error={errors.email?.message}>
          <input
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-required="true"
            className={inputClass}
            {...fieldProps('email')}
          />
        </Field>
        <Field id="phoneNumber" label="Phone" error={errors.phoneNumber?.message}>
          <input
            type="tel"
            autoComplete="tel"
            placeholder="(555) 555-5555"
            className={inputClass}
            {...fieldProps('phoneNumber')}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field id="businessName" label="Business name" error={errors.businessName?.message}>
          <input
            type="text"
            autoComplete="organization"
            placeholder="Optional"
            className={inputClass}
            {...fieldProps('businessName')}
          />
        </Field>
        <Field id="service" label="What do you need help with?" error={errors.service?.message}>
          <select className={`${inputClass} appearance-none`} {...fieldProps('service')}>
            <option value="">Not sure yet</option>
            {SERVICE_OPTIONS.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field id="message" label="Message" required error={errors.message?.message}>
        <textarea
          rows={5}
          placeholder="Tell Pam a little about your business and what you're looking for..."
          aria-required="true"
          className={`${inputClass} resize-none`}
          {...fieldProps('message')}
        />
      </Field>

      {error && (
        <p role="alert" className="text-sm text-red-400">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-aqua py-3.5 text-sm font-semibold text-background transition-colors duration-200 hover:bg-aqua-strong hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua focus-visible:ring-offset-2 focus-visible:ring-offset-elevated disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Sending…' : 'Send Message'}
      </button>
    </form>
  )
}

export default ContactForm
