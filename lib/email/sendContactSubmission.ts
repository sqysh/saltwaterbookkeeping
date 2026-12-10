import { getResend } from './resend'
import {
  ContactSubmissionEmailProps,
  contactSubmissionSubject,
  contactSubmissionTemplate,
  contactSubmissionText
} from './templates/contact-submission.template'

// Returns whether the email went out. Submissions aren't stored anywhere else yet,
// so the caller must tell the visitor when this fails rather than drop the lead.
export async function sendContactSubmission(
  submission: ContactSubmissionEmailProps,
  to: string = process.env.RESEND_TO_EMAIL ?? 'pam@saltwaterbookkeeping.com'
): Promise<boolean> {
  try {
    if (!process.env.RESEND_FROM_EMAIL) throw new Error('RESEND_FROM_EMAIL is not set')

    const { error } = await getResend().emails.send({
      from: `Saltwater Bookkeeping Website <${process.env.RESEND_FROM_EMAIL}>`,
      to,
      // Hitting Reply goes straight to the person who filled out the form
      replyTo: submission.email,
      subject: contactSubmissionSubject(submission),
      html: contactSubmissionTemplate(submission),
      text: contactSubmissionText(submission)
    })
    // Resend reports API failures in the result instead of throwing
    if (error) throw new Error(`${error.name}: ${error.message}`)
    return true
  } catch (error) {
    console.error('Failed to send contact submission email', error)
    return false
  }
}
