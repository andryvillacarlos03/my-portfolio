import { useState } from 'react'
import Button from '../common/Button'
import Input from '../common/Input'
import Toast from '../common/Toast'

const empty = { name: '', email: '', subject: '', message: '' }

// onSubmit(values) should return a promise, e.g. an Axios POST to /contact
export default function ContactForm({ onSubmit }) {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)
  const [toast, setToast] = useState(null)

  const field = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (e) => setValues({ ...values, [name]: e.target.value }),
  })

  function validate() {
    const found = {}
    if (!values.name.trim()) found.name = 'Enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(values.email)) found.email = 'Enter a valid email address.'
    if (!values.message.trim()) found.message = 'Enter a message.'
    return found
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const found = validate()
    setErrors(found)
    setToast(null)
    if (Object.keys(found).length) return

    setSending(true)
    try {
      await onSubmit(values)
      setValues(empty)
      setToast({ type: 'success', message: 'Message sent.' })
    } catch (err) {
      // Laravel returns 422 with { errors: { field: ['message'] } }
      const server = err.response?.data?.errors
      if (server) {
        setErrors(Object.fromEntries(Object.entries(server).map(([k, v]) => [k, v[0]])))
      }
      setToast({ type: 'error', message: 'Message not sent. Please check the form and try again.' })
    } finally {
      setSending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full max-w-3xl space-y-4">
      <Input label="Name" autoComplete="name" {...field('name')} />
      <Input label="Email" type="email" autoComplete="email" {...field('email')} />
      <Input label="Subject (optional)" {...field('subject')} />
      <Input label="Message" multiline {...field('message')} />
      <p className="text-sm text-[#A9B6D3]">Your details are used only to reply to your inquiry.</p>
      <Button type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send message'}</Button>
      <Toast {...toast} onClose={() => setToast(null)} />
    </form>
  )
}