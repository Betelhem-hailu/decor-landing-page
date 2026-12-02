import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import Reveal from "../reveal";

export default function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
        <Image src="/images/hero-wedding.jpg" alt="A beautifully styled Rama Decor wedding reception" fill priority sizes="(max-width: 700px) 100vw, 90vw" className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <Reveal><h1 id="hero-title">Shine In Every <br />Detail</h1></Reveal>
          <div className="hero-bottom"><p>Expert decoration services for weddings, corporate<br className="desktop-only" /> events, birthdays, and every celebration in between.</p><div className="hero-actions"><Link href="#contact" className="pill-button pill-white"><span className="circle-arrow"><ArrowRight size={13} /></span> Let’s Talk</Link><Link href="#gallery" className="pill-button pill-glass">View Our Work</Link></div></div>
        </div>
        <a href="#about" className="hero-scroll" aria-label="Scroll to about Rama Decor"><ArrowDown size={15} /></a>
      </section>
  );
}
