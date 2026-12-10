'use server'

import { checkBotId } from 'botid/server'
import { sendContactSubmission } from '../../email/sendContactSubmission'
import { getClientIp, isRateLimited } from '../../utils/rateLimit'
import { contactSchema, ContactFormValues } from '../../schemas/contact.schema'

const MAX_PER_HOUR = 3
const DIRECT_CONTACT = 'email pam@saltwaterbookkeeping.com or call (978) 660-2798'

type SubmitResult = { success: true } | { success: false; error: string }

export async function submitContactForm(input: ContactFormValues): Promise<SubmitResult> {
  // Honeypot: the hidden "website" field is only filled in by bots. Pretend it worked.
  if (input.website) return { success: true }

  // Vercel BotID verdict (always human in local development)
  const verification = await checkBotId()
  if (verification.isBot) {
    return { success: false, error: `We couldn't verify your submission. Please ${DIRECT_CONTACT}.` }
  }

  const parsed = contactSchema.safeParse(input)
  if (!parsed.success) return { success: false, error: 'Please check the form and try again.' }

  const ipAddress = await getClientIp()
  if (isRateLimited(`contact:${ipAddress}`, MAX_PER_HOUR, 60 * 60 * 1000)) {
    return {
      success: false,
      error: `Too many messages sent. Please try again later, or ${DIRECT_CONTACT}.`
    }
  }

  const sent = await sendContactSubmission({ ...parsed.data, submittedAt: new Date() })
  if (!sent) {
    return {
      success: false,
      error: `Sorry, your message couldn't be sent. Please ${DIRECT_CONTACT}.`
    }
  }

  return { success: true }
}
