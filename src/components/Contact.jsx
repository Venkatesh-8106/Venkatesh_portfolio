import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import SectionHeading from '@/components/SectionHeading'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { profile } from '@/data/profile'
import { sendContactEmail } from '@/lib/sendEmail'
import { cn } from '@/lib/utils'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const initial = { user_name: '', user_email: '', subject: '', message: '' }

function validate(v) {
  const e = {}
  if (!v.user_name.trim()) e.user_name = 'Please enter your name.'
  else if (v.user_name.trim().length < 2) e.user_name = 'Name is too short.'
  if (!v.user_email.trim()) e.user_email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(v.user_email.trim())) e.user_email = 'Enter a valid email address.'
  if (!v.subject.trim()) e.subject = 'Please add a subject.'
  if (!v.message.trim()) e.message = 'Please write a message.'
  else if (v.message.trim().length < 10) e.message = 'Message should be at least 10 characters.'
  return e
}

const contactItems = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { icon: MapPin, label: 'Location', value: profile.location },
  { icon: FaGithub, label: 'GitHub', value: 'github.com/Venkatesh-8106', href: profile.github, external: true },
  { icon: FaLinkedinIn, label: 'LinkedIn', value: 'linkedin.com/in/mani-naga-venkatesh-kadiyala-9a91b6252/', href: profile.linkedin, external: true },
]

const contactListVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const contactItemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
}

const fieldBase =
  'w-full rounded-xl border bg-white/4 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition-colors focus:bg-white/6'

export default function Contact() {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('')
  const sendingRef = useRef(false) // guards against double-submits between renders

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
    if (status === 'success' || status === 'error') setStatus('idle')
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (sendingRef.current) return

    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return

    const emailData = {
      user_name: values.user_name.trim(),
      user_email: values.user_email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    }

    sendingRef.current = true
    setStatus('sending')
    setErrorMsg('')
    try {
      await sendContactEmail(emailData)
      setStatus('success') // only reached after EmailJS confirmed delivery
      setValues(initial)
    } catch (err) {
      console.error('Contact form error:', err)
      setStatus('error')
      if (err?.message === 'EMAIL_NOT_CONFIGURED') {
        setErrorMsg('The contact form is not configured. Please try again later.')
      } else {
        const detail =
          typeof err?.text === 'string' && err.text.trim()
            ? err.text.trim()
            : typeof err?.message === 'string'
              ? err.message.trim()
              : ''
        const statusCode = Number.isInteger(err?.status) ? ` (${err.status})` : ''
        setErrorMsg(
          detail
            ? `Email service error${statusCode}: ${detail}`
            : `Your message could not be sent. Please try again or email me at ${profile.email}.`,
        )
      }
    } finally {
      sendingRef.current = false
    }
  }

  const sending = status === 'sending'

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Get in touch"
          title="Let's Connect!"
          subtitle="Have an opportunity, a project idea, or just want to say hello? My inbox is open."
        />

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.div
            variants={contactListVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="space-y-4"
          >
            {contactItems.map(({ icon: Icon, label, value, href, external }) => {
              const inner = (
                <Card className="flex items-center gap-4 p-4">
                  <span className="bg-gradient-brand flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white">
                    <Icon size={19} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-xs tracking-wider text-slate-500 uppercase">
                      {label}
                    </span>
                    <span className="block truncate text-sm text-slate-200 sm:text-base">{value}</span>
                  </span>
                </Card>
              )
              return href ? (
                <motion.a
                  key={label}
                  href={href}
                  variants={contactItemVariants}
                  whileHover={{ y: -3 }}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="block"
                >
                  {inner}
                </motion.a>
              ) : (
                <motion.div key={label} variants={contactItemVariants} whileHover={{ y: -3 }}>
                  {inner}
                </motion.div>
              )
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-6 hover:border-white/9 hover:bg-white/4 sm:p-8">
              <form onSubmit={onSubmit} noValidate className="space-y-5" aria-busy={sending}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full Name" id="user_name" error={errors.user_name}>
                    <input
                      id="user_name"
                      name="user_name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      value={values.user_name}
                      onChange={onChange}
                      disabled={sending}
                      aria-invalid={Boolean(errors.user_name)}
                      className={cn(fieldBase, errors.user_name ? 'border-red-400/60' : 'border-white/10 focus:border-aqua/60')}
                    />
                  </Field>
                  <Field label="Email Address" id="user_email" error={errors.user_email}>
                    <input
                      id="user_email"
                      name="user_email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={values.user_email}
                      onChange={onChange}
                      disabled={sending}
                      aria-invalid={Boolean(errors.user_email)}
                      className={cn(fieldBase, errors.user_email ? 'border-red-400/60' : 'border-white/10 focus:border-aqua/60')}
                    />
                  </Field>
                </div>

                <Field label="Subject" id="subject" error={errors.subject}>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="What's this about?"
                    value={values.subject}
                    onChange={onChange}
                    disabled={sending}
                    aria-invalid={Boolean(errors.subject)}
                    className={cn(fieldBase, errors.subject ? 'border-red-400/60' : 'border-white/10 focus:border-aqua/60')}
                  />
                </Field>

                <Field label="Message" id="message" error={errors.message}>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Write your message..."
                    value={values.message}
                    onChange={onChange}
                    disabled={sending}
                    aria-invalid={Boolean(errors.message)}
                    className={cn(fieldBase, 'resize-y', errors.message ? 'border-red-400/60' : 'border-white/10 focus:border-aqua/60')}
                  />
                </Field>

                <Button type="submit" size="lg" disabled={sending} className="w-full sm:w-auto">
                  {sending ? (
                    <>
                      <Loader2 size={18} className="animate-spin" /> Sending...
                    </>
                  ) : (
                    <>
                      <Send size={18} /> Send Message
                    </>
                  )}
                </Button>

                <div aria-live="polite" role="status">
                  {status === 'success' && (
                    <p className="flex items-start gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-300">
                      <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                      Thank you! Your message was delivered successfully. I'll get back to you soon.
                    </p>
                  )}
                  {status === 'error' && (
                    <p className="flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300">
                      <AlertCircle size={18} className="mt-0.5 shrink-0" />
                      {errorMsg}
                    </p>
                  )}
                </div>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Field({ label, id, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-slate-300">
        {label}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  )
}
