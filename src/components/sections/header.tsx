import Link from "next/link";
import { ArrowRight, Flower2, Menu } from "lucide-react";

export default function Header() {
  return (
    <header className="site-header">
        <Link href="#home" className="brand"><Flower2 size={17} strokeWidth={2.1} /><span>Rama Decor</span></Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="#home">Home</Link><Link href="#services">Events</Link><Link href="#gallery">Gallery</Link><Link href="#about">About</Link><Link href="#contact">Contact</Link>
        </nav>
        <Link href="#contact" className="mobile-contact">Let’s talk <ArrowRight size={14} /></Link>
        <button className="mobile-nav-button" aria-label="Open navigation"><Menu size={20} /></button>
      </header>
  );
}
