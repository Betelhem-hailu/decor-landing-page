import Link from "next/link";
import Image from "next/image";
import { Phone } from "lucide-react";
import { services } from "./home-data";

export default function SiteFooter() {
 return (
  <footer className="site-footer">
   <div className="footer-main">
    <div className="footer-brand-column">
     <Link href="#home" className="brand">
      <Image src="/images/logo.png" alt="" width={38} height={38} className="brand-mark" />
      <span className="brand-name">Rama <em>Decor</em></span>
     </Link>
     <p>
      Creating unforgettable moments
      <br />
      through extraordinary event
      <br />
      decoration. Every space, a masterpiece.
     </p>
     <div className="social-links">
      <Link href="https://www.instagram.com/rama.decorandflower" target="_blank" aria-label="Instagram"><Image src="/icons/instagram.svg" alt="" width={18} height={18} /></Link>
      <Link href="https://t.me/ramadecorandflowerr" target="_blank" aria-label="Telegram"><Image src="/icons/telegram.svg" alt="" width={18} height={18} /></Link>
      <Link href="https://www.tiktok.com/@rama.decor_" target="_blank" aria-label="TikTok"><Image src="/icons/tiktok.svg" alt="" width={18} height={18} /></Link>
     </div>
    </div>
    <div className="footer-column">
     <h3>Quick Links</h3>
     <Link href="#home">Home</Link>
     <Link href="#services">Events</Link>
     <Link href="#gallery">Gallery</Link>
     <Link href="#about">About</Link>
     <Link href="#contact">Contact</Link>
    </div>
    <div className="footer-column">
     <h3>Services</h3>
     {services.map((service) => (
      <Link key={service.title} href="#services">
       {service.title === "Birthday Party" ? "Birthday Parties" : service.title}
      </Link>
     ))}
     <Link href="#services">Special Occasions</Link>
    </div>
    <div className="footer-cta">
     <h3>Ready to begin?</h3>
     <p>Let’s turn your vision into an extraordinary experience.</p>
     <Link href="#contact" className="footer-call">
      Call Us Now <Phone size={12} />
     </Link>
    </div>
   </div>
   <div className="footer-bottom">
    <span>© 2026 Rama Decor. All rights reserved.</span>
    <div>
     <Link href="#contact">Privacy Policy</Link>
     <Link href="#contact">Terms of Service</Link>
    </div>
   </div>
  </footer>
 );
}
