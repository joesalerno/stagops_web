import { useEffect } from 'react'
import { Page } from '../site'

export default function Contact() {
  useEffect(() => {
    document.title = 'Contact Us — STAGOPS'
    return () => { document.title = 'STAGOPS' }
  }, [])
  return <Page title={null} className="contact-page">
    <div className="contact-layout">
      <div className="contact-info">
        <h3>Contact us.</h3>
        <p>We can be reached in several ways-</p>
        <p>1) Fill out the form to the right;<br />or</p>
        <p>2) send us an email any time at<br /><a href="mailto:info@stagops.com">info@stagops.com</a><br />or<br />3) PM/DM us on facebook/stagops or @stagops on IG</p>
      </div>
      <form className="contact" onSubmit={(event) => event.preventDefault()}>
        <fieldset className="contact-name">
          <legend>Name</legend>
          <label>
            <span>First Name <em>(required)</em></span>
            <input name="firstName" required />
          </label>
          <label>
            <span>Last Name <em>(required)</em></span>
            <input name="lastName" required />
          </label>
        </fieldset>
        <label>
          <span>Email <em>(required)</em></span>
          <input name="email" type="email" required />
        </label>
        <label>
          <span>Subject <em>(required)</em></span>
          <input name="subject" required />
        </label>
        <label>
          <span>Message <em>(required)</em></span>
          <textarea name="message" rows="6" required />
        </label>
        <button type="submit">Submit</button>
      </form>
    </div>
  </Page>
}
