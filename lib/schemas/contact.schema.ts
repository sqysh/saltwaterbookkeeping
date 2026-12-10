import { z } from 'zod'
import { servicesData } from '@/lib/constants/services.constants'

export const SERVICE_OPTIONS = servicesData.map((service) => service.title)

// Shared by the contact form (client) and submitContactForm (server).
export const contactSchema = z.object({
  firstName: z.string().trim().min(1, 'First name is required.').max(100),
  lastName: z.string().trim().min(1, 'Last name is required.').max(100),
  email: z.email('Please enter a valid email address.').max(254),
  phoneNumber: z.string().trim().max(40).optional(),
  businessName: z.string().trim().max(200).optional(),
  service: z
    .union([z.enum(SERVICE_OPTIONS as [string, ...string[]]), z.literal('')])
    .optional(),
  message: z
    .string()
    .trim()
    .min(10, 'Please tell us a little more (at least 10 characters).')
    .max(5000, 'Message must be under 5000 characters.')
})

// The form also carries the honeypot field, which the server checks before parsing.
export const contactFormSchema = contactSchema.extend({
  website: z.string().optional()
})

export type ContactInput = z.output<typeof contactSchema>
export type ContactFormValues = z.input<typeof contactFormSchema>
