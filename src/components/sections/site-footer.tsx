import Link from "next/link";
import { Flower2, Instagram, Phone } from "lucide-react";
import { services } from "./home-data";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
        <div className="footer-main"><div className="footer-brand-column"><Link href="#home" className="brand"><Flower2 size={17} /><span>Rama Decor</span></Link><p>Creating unforgettable moments<br />through extraordinary event<br />decoration. Every space, a masterpiece.</p><div className="social-links"><Link href="#contact" aria-label="Instagram"><Instagram size={15} /></Link><Link href="#contact" aria-label="Facebook">f</Link><Link href="#contact" aria-label="Twitter">♥</Link><Link href="#contact" aria-label="YouTube">▶</Link></div></div>
          <div className="footer-column"><h3>Quick Links</h3><Link href="#home">Home</Link><Link href="#services">Events</Link><Link href="#gallery">Gallery</Link><Link href="#about">About</Link><Link href="#contact">Contact</Link></div>
          <div className="footer-column"><h3>Services</h3>{services.map((service) => <Link key={service.title} href="#services">{service.title === "Birthday Party" ? "Birthday Parties" : service.title}</Link>)}<Link href="#services">Special Occasions</Link></div>
          <div className="footer-cta"><h3>Ready to begin?</h3><p>Let’s turn your vision into an extraordinary experience.</p><Link href="#contact" className="footer-call">Call Us Now <Phone size={12} /></Link></div>
        </div>
        <div className="footer-bottom"><span>© 2024 Rama Decor. All rights reserved.</span><div><Link href="#contact">Privacy Policy</Link><Link href="#contact">Terms of Service</Link></div></div>
      </footer>
  );
}
