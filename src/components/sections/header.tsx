"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

const navigation = [
  ["Home", "#home"],
  ["Events", "#services"],
  ["Gallery", "#gallery"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <Link href="#home" className="brand" onClick={() => setIsMenuOpen(false)}>
        <Image src="/images/logo.png" alt="" width={60} height={60} className="brand-mark" />
        <span className="brand-name">Rama <em>Decor</em></span>
      </Link>
      <nav
        className={`main-nav${isMenuOpen ? " is-open" : ""}`}
        aria-label="Main navigation"
        id="mobile-navigation"
      >
        {navigation.map(([label, href]) => (
          <Link key={href} href={href} onClick={() => setIsMenuOpen(false)}>
            {label}
          </Link>
        ))}
      </nav>
      <Link href="#contact" className="mobile-contact" onClick={() => setIsMenuOpen(false)}>
        Let&rsquo;s talk <ArrowRight size={14} />
      </Link>
      <button
        className="mobile-nav-button"
        type="button"
        aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isMenuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        {isMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </button>
    </header>
  );
}
