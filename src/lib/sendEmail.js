import emailjs from '@emailjs/browser'

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export const isEmailConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY)

/**
 * Sends the contact form through EmailJS.
 * Resolves ONLY when EmailJS confirms delivery (HTTP 200 / "OK").
 * Throws on any other outcome, so the UI can never show a fake success.
 *
 * Template variables (must match your EmailJS template):
 *   {{user_name}} {{user_email}} {{subject}} {{message}}
 */
export async function sendContactEmail({ user_name, user_email, subject, message }) {
  if (!isEmailConfigured) {
    throw new Error('EMAIL_NOT_CONFIGURED')
  }

  const res = await emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    { user_name, user_email, subject, message },
    { publicKey: PUBLIC_KEY },
  )

  if (res.status !== 200) {
    throw new Error(`EmailJS responded with status ${res.status}`)
  }
  return res
}
