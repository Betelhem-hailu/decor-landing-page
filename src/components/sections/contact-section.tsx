import Image from "next/image";
import { ArrowRight, Check, Mail, MapPin, Phone } from "lucide-react";
import { SectionLabel, eventTypes } from "./home-data";
import ContactFlower from "./contact-flower";

export default function ContactSection() {
  return (
    <section className="section contact-section" id="contact">
        <div className="section-topline"><SectionLabel>Get in touch</SectionLabel><p className="section-aside">Tell us about your event and let’s start crafting an unforgettable<br className="desktop-only" /> experience together. Free consultation always included.</p></div>
        <h2>Ready to Create<br /><em>Something Magical?</em></h2>
        <div className="contact-card">
          <div className="contact-form-wrap"><ContactFlower /><h3>Contact <span className="contact-us">Us</span></h3><p className="contact-subtitle"><span className="contact-subtitle-lead">Let&rsquo;s Build</span> What Matters, Together</p>
            <form className="contact-form" action="mailto:info@ramadecor.com" method="post" encType="text/plain">
              <label className="form-group-title" htmlFor="full-name">Personal Information</label>
              <input id="full-name" name="name" placeholder="Full Name" autoComplete="name" required />
              <input type="email" name="email" placeholder="Email Address" autoComplete="email" required />
              <input type="tel" name="phone" placeholder="Phone Number" autoComplete="tel" />
              <label className="form-group-title" htmlFor="event-type">Event Information</label>
              <select id="event-type" name="event" defaultValue=""><option value="" disabled>Event Type</option>{eventTypes.map((event) => <option key={event}>{event}</option>)}</select>
              <input type="date" name="date" aria-label="Event date" />
              <textarea name="message" placeholder="Message" rows={3} />
              <button className="send-button" type="submit">Send <ArrowRight size={13} /></button>
            </form>
          </div>
          <aside className="contact-details">
            <Image src="/images/gallery/shemglena.jpg" alt="A couple celebrating at their wedding" fill sizes="(max-width: 700px) 90vw, 32vw" />
            <div className="contact-overlay" />
            <div className="contact-info"><p><Phone size={14} /><span><b>Phone</b>+254 (0) 555 123-4567<br />+254 (0) 755 987-6543</span></p><p><Mail size={14} /><span><b>Email</b>info@ramadecor.com<br />events@ramadecor.com</span></p><p><MapPin size={14} /><span><b>Address</b>123 Celebration Street<br />Event City, EC 12345</span></p></div>
            <div className="business-hours"><h4><Check size={12} /> Business Hours</h4><p>Monday – Friday: 9:00 AM – 6:00 PM<br />Saturday: 10:00 AM – 4:00 PM<br />Sunday: By Appointment</p></div>
          </aside>
        </div>
      </section>
  );
}
