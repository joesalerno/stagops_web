import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { siteLinks } from './siteLinks'
import { TinaMarkdown } from 'tinacms/dist/rich-text'
import { useTinaDocument } from './content/tina'

const fallbackSite = {
  logo: 'STAGOPS',
  copyright: 'Copyright © 2026 STAGOPS. All rights reserved.',
  facebook: 'https://www.facebook.com/stagops/',
  instagram: 'https://www.instagram.com/stagops/',
  links: siteLinks.map(([label, href]) => ({ label, href })),
}

export function SocialLinks({ facebook, instagram }) {
  return <div className="social"><a href={facebook} aria-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.7 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5H17V3.9c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 4V10H8.3v3h2.6v8h2.8Z" /></svg></a><a href={instagram} aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4" /><circle cx="12" cy="12" r="4" /><circle cx="17.4" cy="6.7" r="1" className="instagram-dot" /></svg></a></div>
}

export function Header() {
  const [open, setOpen] = useState(false)
  const site = useTinaDocument('site', 'site.json', fallbackSite)
  useEffect(() => {
    document.body.classList.toggle('menu-is-open', open)
    return () => document.body.classList.remove('menu-is-open')
  }, [open])
  const menuItems = site.links.map(({ label, href }) => href.startsWith('/') ? <Link key={label} to={href} onClick={() => setOpen(false)}>{label}</Link> : <a key={label} href={href} target="_blank" rel="noreferrer">{label}</a>)
  return <header className={open ? 'menu-open' : ''}><Link className="logo" to="/">{site.logo}</Link><nav className="desktop-menu">{menuItems}</nav><div className="header-social"><SocialLinks facebook={site.facebook} instagram={site.instagram} /></div><button className="menu-button" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}><i /><i /></button>{open && <nav className="menu">{menuItems}<SocialLinks facebook={site.facebook} instagram={site.instagram} /></nav>}</header>
}

export function Signup() {
  const endpoint = import.meta.env.VITE_SIGNUP_FORM_URL || ''
  const [status, setStatus] = useState({ state: 'idle', message: '' })

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const email = new FormData(form).get('email')?.toString().trim()
    if (!email) return
    if (!endpoint) {
      setStatus({ state: 'info', message: 'Newsletter signup is not connected yet. Email info@stagops.com to join updates.' })
      return
    }
    setStatus({ state: 'submitting', message: '' })
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (!response.ok) throw new Error('Request failed')
      form.reset()
      setStatus({ state: 'success', message: 'Thanks for signing up!' })
    } catch {
      setStatus({ state: 'error', message: 'Could not subscribe right now. Please email info@stagops.com.' })
    }
  }

  return <form className="signup" onSubmit={handleSubmit}>
    <p>Sign up to receive news and updates.</p>
    <input name="email" aria-label="Email Address" type="email" placeholder="Email Address" required disabled={status.state === 'submitting'} />
    <button type="submit" disabled={status.state === 'submitting'}>{status.state === 'submitting' ? 'Sending...' : 'Sign Up'}</button>
    {status.message && <p className={`form-status form-status-${status.state}`} role="status">{status.message}</p>}
  </form>
}
export function Footer() { const site = useTinaDocument('site', 'site.json', fallbackSite); return <footer><SocialLinks facebook={site.facebook} instagram={site.instagram} /><Signup /><small>{site.copyright || fallbackSite.copyright}</small></footer> }
export function Layout({ children }) { return <><Header />{children}<Footer /></> }
export function Page({ title, children, light = false, contentPath, after, className = '' }) {
  const content = useTinaDocument('page', contentPath, null)
  const pageIsLight = content?.theme === 'light' || light
  return <main className={`page ${pageIsLight ? 'page-light' : ''}${className ? ` ${className}` : ''}`}>{(content?.title || title) && <h1>{content?.title || title}</h1>}{content?.body ? <TinaMarkdown content={content.body} /> : children}{after}</main>
}
