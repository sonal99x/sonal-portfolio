import { Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "../ContactForm";

export default function ContactSection({ heading = "h1" }: { heading?: "h1" | "h2" }) {
  const H = heading;
  return (
    <>
  <section id="contact" className="contact">
    <div className="container contact-grid">
      <div className="contact-info">
        <p className="eyebrow">Contact</p>
        <H className="exp-title">Let's build something <span className="hl">together</span>.</H>
        <p className="contact-lead">Have a project in mind, or looking to hire? Send me a message and I'll get back to you.</p>
      <ul className="contact-list">
        <li><Mail size={20} /><div><span>Email</span><a href="mailto:hello@sonalfernando.com">hello@sonalfernando.com</a></div></li>
        <li><Phone size={20} /><div><span>Phone</span><a href="tel:+94710978668">+94 71 097 8668</a></div></li>
        <li><MapPin size={20} /><div><span>Location</span><b>Katunayake, Sri Lanka</b></div></li>
        <li><div><span>Elsewhere</span><div className="social">
          <a href="https://github.com/sonal99x" target="_blank" rel="noreferrer" aria-label="GitHub">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>
        </a>
          <a href="https://x.com/sonalshaminda" target="_blank" rel="noreferrer" aria-label="X (Twitter)">
            <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          </a>
          <a href="https://linkedin.com/in/sonal-fernando1" target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
        </a>
          <a href="mailto:hello@sonalfernando.com" aria-label="Email">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
        </a>
        </div></div></li>
      </ul>
      </div>
      <div className="contact-card">
        <h3>Send a message</h3>
        <ContactForm />
      </div>
    </div>
  </section>
    </>
  );
}
