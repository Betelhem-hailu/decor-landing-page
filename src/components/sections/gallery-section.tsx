import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SectionLabel, work } from "./home-data";
import Reveal from "../reveal";

export default function GallerySection() {
  return (
    <section className="section gallery-section" id="gallery">
        <div className="section-topline"><SectionLabel>Our portfolio</SectionLabel><p className="section-aside">Explore our recent work and get inspired for your<br className="desktop-only" /> next event</p></div>
        <div className="title-row"><h2>Selected <em>Works</em></h2><span className="gallery-count">01 — 06</span></div>
        <div className="gallery-grid">{work.map((item, index) => 
          <Reveal key={item.image} delay={(index % 4) * 0.04}>
            <div className={`gallery-item ${item.style}`}>
              <Image src={item.image} alt={item.alt} fill sizes="(max-width: 700px) 48vw, 25vw" />
              </div></Reveal>)}
              </div>
        <div className="gallery-controls"><span>1/6</span><button aria-label="Previous gallery page" disabled><ArrowLeft size={15} /></button><button aria-label="Next gallery page"><ArrowRight size={15} /></button></div>
      </section>
  );
}
