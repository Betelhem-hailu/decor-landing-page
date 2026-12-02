import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel, services } from "./home-data";

export default function ServicesSection() {
  return (
    <section className="section services-section" id="services">
        <div className="section-topline"><SectionLabel>What we do</SectionLabel><p className="section-aside">From intimate gatherings to grand celebrations,<br className="desktop-only" /> every event is a canvas for extraordinary design.</p></div>
        <div className="title-row"><h2>Events We <em>Transform</em></h2><span className="service-note">Thoughtful details, beautifully brought together.</span></div>
        <div className="services-layout"><ol className="service-list">{services.map((service, index) => <li key={service.title} className={index === 0 ? "active" : ""}><a href={`#service-${index + 1}`}><span className="service-number">{String(index + 1).padStart(2, "0")}</span><span>{service.title}</span><ArrowUpRight size={15} /></a></li>)}</ol>
          <div className="service-feature" id="service-1"><div className="service-image"><Image src={services[0].image} alt="Outdoor wedding ceremony decor" fill sizes="(max-width: 700px) 90vw, 33vw" /></div><article className="service-caption"><h3>{services[0].title} Décor</h3><p>{services[0].description}</p></article></div>
        </div>
      </section>
  );
}
