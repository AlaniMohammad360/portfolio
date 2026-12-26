import { useState } from 'react'
import profile from '../data/profile'
import { Title, Socials, btn, btnMain } from '../components/ui'

const endpoint = import.meta.env.VITE_FORM_ENDPOINT
const web3Key = import.meta.env.VITE_WEB3FORMS_KEY
const fields = [['name', 'Name', 'text'], ['email', 'Email', 'email'], ['message', 'Message', 'textarea']]

function validate(v) {
  const errors = {}
  if (!v.name.trim()) errors.name = 'Enter your name.'
  if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) errors.email = 'Enter an email like you@example.com.'
  if (v.message.trim().length < 10) errors.message = 'Write at least 10 characters.'
  return errors
}

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [copied, setCopied] = useState('')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied('Email copied.')
    } catch {
      setCopied('Copy failed. Select the address and copy it.')
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const found = validate(values)
    setErrors(found)
    const firstBad = Object.keys(found)[0]
    if (firstBad) return form.elements[firstBad].focus()
    if (form.elements.botcheck.checked) return // spam trap
    if (!endpoint) return setStatus('error')

    setStatus('sending')
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...values, ...(web3Key && { access_key: web3Key }) }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || data.success === false) throw new Error('Send failed')
      setValues({ name: '', email: '', message: '' })
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="max-w-xl">
      <Title>Contact</Title>
      <p className="mb-2 flex flex-wrap items-center gap-3">
        {profile.email} <button onClick={copyEmail} className={btn}>Copy email</button>
      </p>
      <p role="status" className="mb-2 text-sm">{copied}</p>
      <Socials />
      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        {fields.map(([key, label, type]) => {
          const Tag = type === 'textarea' ? 'textarea' : 'input'
          return (
            <div key={key}>
              <label htmlFor={key} className="block font-semibold">{label}</label>
              <Tag id={key} name={key} value={values[key]}
                {...(type === 'textarea' ? { rows: 5 } : { type })}
                onChange={(e) => setValues({ ...values, [key]: e.target.value })}
                aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `${key}-error` : undefined}
                className="w-full rounded-md border border-line bg-card p-2" />
              {errors[key] && <p id={`${key}-error`} className="text-sm font-semibold">{errors[key]}</p>}
            </div>
          )
        })}
        <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />
        <button disabled={status === 'sending'} className={btnMain}>{status === 'sending' ? 'Sending…' : 'Send message'}</button>
        <p role="status">
          {status === 'success' && 'Message sent. Thank you.'}
          {status === 'error' && `Message not sent. Please email ${profile.email} instead.`}
        </p>
      </form>
    </div>
  )
}
