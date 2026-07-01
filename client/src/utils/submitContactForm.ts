import { contactConfig } from '../data/site'

type ContactPayload = Record<string, string>

export async function submitContactForm(data: ContactPayload): Promise<Response> {
  const apiUrl = import.meta.env.VITE_CONTACT_API_URL as string | undefined

  if (apiUrl) {
    return fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
  }

  if (import.meta.env.DEV) {
    return fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
  }

  return fetch(
    `https://formsubmit.co/ajax/${encodeURIComponent(contactConfig.recipientEmail)}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...data,
        _subject: `Website enquiry from ${data.name}`,
        _captcha: 'false',
        _template: 'table',
      }),
    },
  )
}
