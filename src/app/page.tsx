import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, Clock3,
  Flower2, Instagram, Mail, MapPin, Menu, Phone, UsersRound, WandSparkles,
} from "lucide-react";
import Reveal from "../components/reveal";

const eventTypes = ["Weddings", "Corporate events", "Birthday parties", "Anniversaries", "Baby showers", "Shengena", "Special occasions"];

const work = [
  { image: "/images/gallery/bride-to-be.jpg", alt: "Bride to be celebration details", style: "work-wide" },
  { image: "/images/gallery/blue-birthday.jpg", alt: "Blue and peach birthday celebration", style: "work-tall" },
  { image: "/images/gallery/bridal-table.jpg", alt: "A floral bridal table setting", style: "work-small" },
  { image: "/images/gallery/white-wedding.jpg", alt: "White wedding ceremony details", style: "work-small" },
  { image: "/images/gallery/wedding-reception.jpg", alt: "Warm wedding reception in a timber hall", style: "work-tall" },
  { image: "/images/gallery/balloon-party.jpg", alt: "Colorful balloons for a birthday party", style: "work-wide" },
  { image: "/images/gallery/beach-wedding.jpg", alt: "Beach wedding with a sea view", style: "work-wide" },
  { image: "/images/gallery/garden-party.jpg", alt: "Guests celebrating at a garden party", style: "work-wide" },
  { image: "/images/gallery/evening-event.jpg", alt: "An evening event with soft lighting", style: "work-medium" },
];

const services = [
  { title: "Wedding", description: "We design weddings that feel timeless and unforgettable. From stunning floral arches and aisle styling to luxurious table settings and lighting, every detail is thoughtfully planned to match your vision.", image: "/images/services/wedding.jpg" },
  { title: "Birthday Party", description: "Bring your celebration to life with a setting that feels every bit as special as the moment. We make room for the fun, the photos, and all your people.", image: "/images/services/birthday.jpg" },
  { title: "Corporate Events", description: "Thoughtful event styling that gives your brand a warm welcome and your guests something to remember.", image: "/images/services/corporate.jpg" },
  { title: "Anniversary", description: "A beautiful way to mark the years, the memories, and everything still to come.", image: "/images/services/anniversary.jpg" },
  { title: "Baby Shower", description: "Soft details and joyful touches to welcome a little one into the world.", image: "/images/services/baby-shower.jpg" },
];

const benefits = [
  { title: "Expert Team", text: "Seasoned designers with an eye for perfection", icon: UsersRound },
  { title: "On-Time Delivery", text: "Precise setup, guaranteed on your schedule", icon: Clock3 },
  { title: "Bespoke Designs", text: "Every concept is built around your unique vision", icon: WandSparkles },
  { title: "Client-First", text: "Your satisfaction guides every decision we make", icon: Flower2 },
];

function SectionLabel({ children }: { children: string }) {
  return <p className="section-label"><span />{children}<span /></p>;
}

export default function Home() {
  return (
    <main id="home">
      <header className="site-header">
        <Link href="#home" className="brand"><Flower2 size={17} strokeWidth={2.1} /><span>Rama Decor</span></Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="#home">Home</Link><Link href="#services">Events</Link><Link href="#gallery">Gallery</Link><Link href="#about">About</Link><Link href="#contact">Contact</Link>
        </nav>
        <Link href="#contact" className="mobile-contact">Let’s talk <ArrowRight size={14} /></Link>
        <button className="mobile-nav-button" aria-label="Open navigation"><Menu size={20} /></button>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <Image src="/images/hero-wedding.jpg" alt="A beautifully styled Rama Decor wedding reception" fill priority sizes="(max-width: 700px) 100vw, 90vw" className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <Reveal><h1 id="hero-title">We Transform<br />Moments Into<br />Art</h1></Reveal>
          <div className="hero-bottom"><p>Expert decoration services for weddings, corporate<br className="desktop-only" /> events, birthdays, and every celebration in between.</p><div className="hero-actions"><Link href="#contact" className="pill-button pill-white"><span className="circle-arrow"><ArrowRight size={13} /></span> Let’s Talk</Link><Link href="#gallery" className="pill-button pill-glass">View Our Work</Link></div></div>
        </div>
        <a href="#about" className="hero-scroll" aria-label="Scroll to about Rama Decor"><ArrowDown size={15} /></a>
      </section>

      <div className="event-ticker" aria-label="Our event services">{[...eventTypes, ...eventTypes].map((event, index) => <span key={`${event}-${index}`}>{event}<i>✦</i></span>)}</div>

      <section className="section about-section" id="about">
        <div className="section-topline"><SectionLabel>Why Rama Décor</SectionLabel><p className="section-aside">We turn ordinary spaces into extraordinary<br className="desktop-only" /> experiences</p></div>
        <h2>We Don’t Just Decorate<br /><em>We Create Worlds</em></h2>
        <div className="benefit-layout">
          <div className="benefit-column">{benefits.slice(0, 2).map((benefit) => { const Icon = benefit.icon; return <Reveal key={benefit.title}><article className="benefit-card"><span className="benefit-icon"><Icon size={15} strokeWidth={1.7} /></span><h3>{benefit.title}</h3><p>{benefit.text}</p></article></Reveal>; })}</div>
          <div className="about-image"><Image src="/images/about-event.jpg" alt="An elegant reception set with florals and warm lighting" fill sizes="(max-width: 700px) 90vw, 25vw" /></div>
          <div className="benefit-column">{benefits.slice(2).map((benefit) => { const Icon = benefit.icon; return <Reveal key={benefit.title}><article className="benefit-card"><span className="benefit-icon"><Icon size={15} strokeWidth={1.7} /></span><h3>{benefit.title}</h3><p>{benefit.text}</p></article></Reveal>; })}</div>
        </div>
      </section>

      <section className="section gallery-section" id="gallery">
        <div className="section-topline"><SectionLabel>Our portfolio</SectionLabel><p className="section-aside">Explore our recent work and get inspired for your<br className="desktop-only" /> next event</p></div>
        <div className="title-row"><h2>Selected <em>Works</em></h2><span className="gallery-count">01 — 06</span></div>
        <div className="gallery-grid">{work.map((item, index) => <Reveal key={item.image} delay={(index % 4) * 0.04}><div className={`gallery-item ${item.style}`}><Image src={item.image} alt={item.alt} fill sizes="(max-width: 700px) 48vw, 25vw" /></div></Reveal>)}</div>
        <div className="gallery-controls"><span>1/6</span><button aria-label="Previous gallery page" disabled><ArrowLeft size={15} /></button><button aria-label="Next gallery page"><ArrowRight size={15} /></button></div>
      </section>

      <section className="section services-section" id="services">
        <div className="section-topline"><SectionLabel>What we do</SectionLabel><p className="section-aside">From intimate gatherings to grand celebrations,<br className="desktop-only" /> every event is a canvas for extraordinary design.</p></div>
        <div className="title-row"><h2>Events We <em>Transform</em></h2><span className="service-note">Thoughtful details, beautifully brought together.</span></div>
        <div className="services-layout"><ol className="service-list">{services.map((service, index) => <li key={service.title} className={index === 0 ? "active" : ""}><a href={`#service-${index + 1}`}><span className="service-number">{String(index + 1).padStart(2, "0")}</span><span>{service.title}</span><ArrowUpRight size={15} /></a></li>)}</ol>
          <div className="service-feature" id="service-1"><div className="service-image"><Image src={services[0].image} alt="Outdoor wedding ceremony decor" fill sizes="(max-width: 700px) 90vw, 33vw" /></div><article className="service-caption"><h3>{services[0].title} Décor</h3><p>{services[0].description}</p></article></div>
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="section-topline"><SectionLabel>Get in touch</SectionLabel><p className="section-aside">Tell us about your event and let’s start crafting an unforgettable<br className="desktop-only" /> experience together. Free consultation always included.</p></div>
        <h2>Ready to Create<br /><em>Something Magical?</em></h2>
        <div className="contact-card">
          <div className="contact-form-wrap"><span className="contact-flower">✿</span><h3>Contact Us</h3><p className="contact-subtitle">Let’s Build What Matters, Together</p>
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
            <Image src="/images/contact-studio.jpg" alt="Rama Decor studio details" fill sizes="(max-width: 700px) 90vw, 32vw" />
            <div className="contact-overlay" />
            <div className="contact-info"><p><Phone size={14} /><span><b>Phone</b>+254 (0) 555 123-4567<br />+254 (0) 755 987-6543</span></p><p><Mail size={14} /><span><b>Email</b>info@ramadecor.com<br />events@ramadecor.com</span></p><p><MapPin size={14} /><span><b>Address</b>123 Celebration Street<br />Event City, EC 12345</span></p></div>
            <div className="business-hours"><h4><Check size={12} /> Business Hours</h4><p>Monday – Friday: 9:00 AM – 6:00 PM<br />Saturday: 10:00 AM – 4:00 PM<br />Sunday: By Appointment</p></div>
          </aside>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-main"><div className="footer-brand-column"><Link href="#home" className="brand"><Flower2 size={17} /><span>Rama Decor</span></Link><p>Creating unforgettable moments<br />through extraordinary event<br />decoration. Every space, a masterpiece.</p><div className="social-links"><Link href="#contact" aria-label="Instagram"><Instagram size={15} /></Link><Link href="#contact" aria-label="Facebook">f</Link><Link href="#contact" aria-label="Twitter">♥</Link><Link href="#contact" aria-label="YouTube">▶</Link></div></div>
          <div className="footer-column"><h3>Quick Links</h3><Link href="#home">Home</Link><Link href="#services">Events</Link><Link href="#gallery">Gallery</Link><Link href="#about">About</Link><Link href="#contact">Contact</Link></div>
          <div className="footer-column"><h3>Services</h3>{services.map((service) => <Link key={service.title} href="#services">{service.title === "Birthday Party" ? "Birthday Parties" : service.title}</Link>)}<Link href="#services">Special Occasions</Link></div>
          <div className="footer-cta"><h3>Ready to begin?</h3><p>Let’s turn your vision into an extraordinary experience.</p><Link href="#contact" className="footer-call">Call Us Now <Phone size={12} /></Link></div>
        </div>
        <div className="footer-bottom"><span>© 2024 Rama Decor. All rights reserved.</span><div><Link href="#contact">Privacy Policy</Link><Link href="#contact">Terms of Service</Link></div></div>
      </footer>
    </main>
  );
}
