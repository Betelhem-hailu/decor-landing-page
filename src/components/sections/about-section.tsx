import Image from "next/image";
import { SectionLabel, benefits } from "./home-data";
import Reveal from "../reveal";

export default function AboutSection() {
  return (
    <section className="section about-section" id="about">
        <div className="section-topline"><SectionLabel>Why Rama Décor</SectionLabel><p className="section-aside">We turn ordinary spaces into extraordinary<br className="desktop-only" /> experiences</p></div>
        <h2>We Don’t Just Decorate<br /><em>We Create Worlds</em></h2>
        <div className="benefit-layout">
          <div className="benefit-column">{benefits.slice(0, 2).map((benefit) => { const Icon = benefit.icon; return <Reveal key={benefit.title}><article className="benefit-card"><span className="benefit-icon"><Icon size={15} strokeWidth={1.7} /></span><h3>{benefit.title}</h3><p>{benefit.text}</p></article></Reveal>; })}</div>
          <div className="about-image">
            <Image className="about-image-main" src="/images/about-event.jpg" alt="An elegant reception set with florals and warm lighting" fill sizes="(max-width: 700px) 90vw, 25vw" />
            <Image className="about-image-couples" src="/images/couples.jpg" alt="A couple celebrating at their wedding" width={640} height={480} sizes="210px" />
          </div>
          <div className="benefit-column">{benefits.slice(2).map((benefit) => { const Icon = benefit.icon; return <Reveal key={benefit.title}><article className="benefit-card"><span className="benefit-icon"><Icon size={15} strokeWidth={1.7} /></span><h3>{benefit.title}</h3><p>{benefit.text}</p></article></Reveal>; })}</div>
        </div>
      </section>
  );
}
