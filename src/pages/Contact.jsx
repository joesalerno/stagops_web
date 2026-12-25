import { useEffect, useState } from 'react'
import { Page } from '../site'

export default function Contact() {
  const endpoint = import.meta.env.VITE_CONTACT_FORM_URL || ''
  const [status, setStatus] = useState({ state: 'idle', message: '' })

  useEffect(() => {
    document.title = 'Contact Us — STAGOPS'
    return () => { document.title = 'STAGOPS' }
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    if (!endpoint) {
      const subject = encodeURIComponent(data.subject || 'STAGOPS Inquiry')
      const body = encodeURIComponent(`From: ${data.firstName} ${data.lastName} <${data.email}>\n\n${data.message}`)
      window.location.href = `mailto:info@stagops.com?subject=${subject}&body=${body}`
      setStatus({ state: 'info', message: 'Opening your email client to send this message to info@stagops.com.' })
      return
    }
    setStatus({ state: 'submitting', message: '' })
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error('Request failed')
      form.reset()
      setStatus({ state: 'success', message: 'Thanks for reaching out! Your message has been sent.' })
    } catch {
      setStatus({ state: 'error', message: 'Could not send right now. Please email info@stagops.com directly.' })
    }
  }

  return <Page title={null} className="contact-page">
    <div className="contact-layout">
      <div className="contact-info">
        <h3>Contact us.</h3>
        <p>We can be reached in several ways-</p>
        <p>1) Fill out the form to the right;<br />or</p>
        <p>2) send us an email any time at<br /><a href="mailto:info@stagops.com">info@stagops.com</a><br />or<br />3) PM/DM us on facebook/stagops or @stagops on IG</p>
      </div>
      <form className="contact" onSubmit={handleSubmit}>
        <fieldset className="contact-name">
          <legend>Name</legend>
          <label>
            <span>First Name <em>(required)</em></span>
            <input name="firstName" required disabled={status.state === 'submitting'} />
          </label>
          <label>
            <span>Last Name <em>(required)</em></span>
            <input name="lastName" required disabled={status.state === 'submitting'} />
          </label>
        </fieldset>
        <label>
          <span>Email <em>(required)</em></span>
          <input name="email" type="email" required disabled={status.state === 'submitting'} />
        </label>
        <label>
          <span>Subject <em>(required)</em></span>
          <input name="subject" required disabled={status.state === 'submitting'} />
        </label>
        <label>
          <span>Message <em>(required)</em></span>
          <textarea name="message" rows="6" required disabled={status.state === 'submitting'} />
        </label>
        <button type="submit" disabled={status.state === 'submitting'}>{status.state === 'submitting' ? 'Sending...' : 'Submit'}</button>
        {status.message && <p className={`form-status form-status-${status.state}`} role="status">{status.message}</p>}
      </form>
    </div>
  </Page>
}
