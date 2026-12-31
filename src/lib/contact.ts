import { siteConfig } from '@/config/siteConfig'

export interface ContactValues { name: string; email: string; phone: string; company: string; service: string; budget: string; timeline: string; subject: string; message: string }
export type ContactErrors = Partial<Record<keyof ContactValues, string>>

/** tel: link for a displayed number such as "+91-6290970530". */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`

export const emptyContact: ContactValues = { name: '', email: '', phone: '', company: '', service: '', budget: '', timeline: '', subject: '', message: '' }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Accepts an optional leading +, spaces, dots, dashes and brackets around 7 to 15 digits (the international maximum). */
const isPhone = (v: string) => /^\+?[\d\s().-]+$/.test(v) && /^\d{7,15}$/.test(v.replace(/\D/g, ''))

export function validateField(field: keyof ContactValues, value: string): string | undefined {
  const v = value.trim()
  switch (field) {
    case 'name': return v ? (v.length < 2 ? 'Please enter your full name.' : undefined) : 'Full name is required.'
    case 'email': return v ? (EMAIL_RE.test(v) ? undefined : 'Please enter a valid email address, e.g. name@company.com.') : 'Email Id is required.'
    case 'phone': return v ? (isPhone(v) ? undefined : 'Please enter a valid contact number, e.g. +91 98765 43210.') : 'Contact number is required.'
    case 'service': return v ? undefined : 'Please select a service.'
    case 'subject': return v ? undefined : 'Subject is required.'
    case 'message': return v ? (v.length < 10 ? 'Please add a little more detail (at least 10 characters).' : undefined) : 'Project description is required.'
    default: return undefined
  }
}

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  ;(Object.keys(values) as Array<keyof ContactValues>).forEach((k) => {
    const e = validateField(k, values[k])
    if (e) errors[k] = e
  })
  return errors
}

const bodyText = (v: ContactValues) =>
  `Name: ${v.name.trim()}\nEmail: ${v.email.trim()}\nContact number: ${v.phone.trim()}\nCompany / Organisation: ${v.company.trim() || '-'}\nService interested in: ${v.service}\nEstimated budget: ${v.budget || '-'}\nExpected timeline: ${v.timeline || '-'}\n\nProject description:\n${v.message.trim()}`

const enquirySubject = (v: ContactValues) => `[Website Enquiry] ${v.subject.trim()}`

/** Builds a mailto: URL addressed to the configured contact email. */
export function buildMailto(v: ContactValues): string {
  return `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(enquirySubject(v))}&body=${encodeURIComponent(bodyText(v))}`
}

const formAccessKey: string = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? ''

/** True when the form service is configured. Otherwise the form falls back to the visitor's email app. */
export const formServiceEnabled = Boolean(siteConfig.contact.formEndpoint && formAccessKey)

/**
 * Sends the enquiry through the configured form service (Web3Forms). Throws unless the service confirms it.
 * `botcheck` is the hidden spam trap: people never tick it, so a ticked value marks the message as spam.
 */
export async function submitToEndpoint(v: ContactValues, botcheck: boolean): Promise<void> {
  // Plain form data with no custom headers: Web3Forms rejects the CORS preflight that a JSON body triggers.
  const data = new FormData()
  data.append('access_key', formAccessKey)
  data.append('from_name', `${siteConfig.name} Website`)
  data.append('subject', enquirySubject(v))
  data.append('name', v.name.trim())
  data.append('email', v.email.trim())
  data.append('contact_number', v.phone.trim())
  data.append('company', v.company.trim() || '-')
  data.append('service', v.service)
  data.append('estimated_budget', v.budget || '-')
  data.append('expected_timeline', v.timeline || '-')
  data.append('project_description', v.message.trim())
  if (botcheck) data.append('botcheck', 'on')

  const res = await fetch(siteConfig.contact.formEndpoint, { method: 'POST', body: data, signal: AbortSignal.timeout(20_000) })
  const result: { success?: boolean } | null = await res.json().catch(() => null)
  if (!res.ok || !result?.success) throw new Error(`Form service responded with ${res.status}`)
}
