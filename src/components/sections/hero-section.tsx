import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import Reveal from "../reveal";

export default function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
        <video
          className="hero-image"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/gallery/marry-me.jpg"
          aria-hidden="true"
        >
          <source src="/video/marry-me.mp4" type="video/mp4" />
        </video>
        <div className="hero-shade" />
        <div className="hero-content">
          <Reveal><h1 id="hero-title">Shine In Every <br />Detail</h1></Reveal>
          <div className="hero-bottom"><p>Expert decoration services for weddings, corporate<br className="desktop-only" /> events, birthdays, and every celebration in between.</p><div className="hero-actions"><Link href="#contact" className="pill-button pill-white"><span className="circle-arrow"><ArrowRight size={13} /></span> Let’s Talk</Link><Link href="#gallery" className="pill-button pill-glass">View Our Work</Link></div></div>
        </div>
        <a href="#about" className="hero-scroll" aria-label="Scroll to about Rama Decor"><ArrowDown size={15} /></a>
      </section>
  );
}
