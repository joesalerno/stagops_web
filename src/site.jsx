import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { siteLinks } from './siteLinks'

export function SocialLinks() {
  return <div className="social"><a href="https://www.facebook.com/stagops/" aria-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.7 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5H17V3.9c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 4V10H8.3v3h2.6v8h2.8Z" /></svg></a><a href="https://www.instagram.com/stagops/" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4" /><circle cx="12" cy="12" r="4" /><circle cx="17.4" cy="6.7" r="1" className="instagram-dot" /></svg></a></div>
}

export function Header() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    document.body.classList.toggle('menu-is-open', open)
    return () => document.body.classList.remove('menu-is-open')
  }, [open])
  const menuItems = siteLinks.map(([label, href]) => href.startsWith('/') ? <Link key={label} to={href} onClick={() => setOpen(false)}>{label}</Link> : <a key={label} href={href} target="_blank" rel="noreferrer">{label}</a>)
  return <header className={open ? 'menu-open' : ''}><Link className="logo" to="/">STAGOPS</Link><nav className="desktop-menu">{menuItems}</nav><div className="header-social"><SocialLinks /></div><button className="menu-button" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}><i /><i /></button>{open && <nav className="menu">{menuItems}<SocialLinks /></nav>}</header>
}

export function Signup() { return <form className="signup" onSubmit={(event) => event.preventDefault()}><p>Sign up to receive news and updates.</p><input aria-label="Email Address" type="email" placeholder="Email Address" required /><button type="submit">Sign Up</button></form> }
export function Footer() { return <footer><SocialLinks /><Signup /><small>Copyright © 2026 STAGOPS. All rights reserved.</small></footer> }
export function Layout({ children }) { return <><Header />{children}<Footer /></> }
export function Page({ title, children, light = false }) { return <main className={`page ${light ? 'page-light' : ''}`}><h1>{title}</h1>{children}</main> }
