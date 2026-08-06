import { Page } from '../site'

export default function Contact() {
  const form = <form className="contact">
    <input placeholder="Name" required />
    <input placeholder="Email" type="email" required />
    <input placeholder="Subject" required />
    <textarea placeholder="Message" rows="6" required />
    <button type="submit">Submit</button>
  </form>
  return <Page contentPath="contact.md" title="Contact us." after={form}>
    <p>We can be reached by email at <a href="mailto:info@stagops.com">info@stagops.com</a>, or by PM/DM on Facebook or Instagram.</p>
  </Page>
}
