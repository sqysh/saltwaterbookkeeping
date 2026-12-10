import { Resend } from 'resend'

let client: Resend | null = null

// Created on first use so a missing key fails the send, not the whole page import
export const getResend = () => {
  if (!process.env.RESEND_API_KEY) throw new Error('RESEND_API_KEY is not set')
  client ??= new Resend(process.env.RESEND_API_KEY)
  return client
}
