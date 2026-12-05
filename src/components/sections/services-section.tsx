"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel, services } from "./home-data";

export default function ServicesSection() {
 const [activeIndex, setActiveIndex] = useState(0);
 const activeService = services[activeIndex];

 return (
  <section className="section services-section" id="services">
   <div className="section-topline">
    <SectionLabel>What we do</SectionLabel>
    <p className="section-aside">
     From intimate gatherings to grand celebrations,
     <br className="desktop-only" /> every event is a canvas for extraordinary
     design.
    </p>
   </div>
   <div className="title-row">
    <h2>Events We <em>Transform</em></h2>
    <span className="service-note">Thoughtful details, beautifully brought together.</span>
   </div>
   <div className="services-layout">
    <ol className="service-list" aria-label="Choose a service">
     {services.map((service, index) => (
      <li key={service.id} className={activeIndex === index ? "active" : ""}>
       <button
        type="button"
        aria-pressed={activeIndex === index}
        onClick={() => setActiveIndex(index)}
       >
        <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
        <span>{service.title}</span>
        <ArrowUpRight size={15} aria-hidden="true" />
       </button>
      </li>
     ))}
    </ol>
    <div className="service-feature" id={`service-${activeService.id}`} key={activeService.id}>
     <div className="service-image">
      <Image
       src={activeService.image}
       alt={`${activeService.title} event decor`}
       fill
       sizes="(max-width: 700px) 90vw, 33vw"
      />
     </div>
     <article className="service-caption" aria-live="polite">
      <h3>{activeService.title} D&eacute;cor</h3>
      <p>{activeService.description}</p>
     </article>
    </div>
   </div>
  </section>
 );
}