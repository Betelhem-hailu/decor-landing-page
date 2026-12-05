import { Clock3, Flower2, UsersRound, WandSparkles } from "lucide-react";

export const eventTypes = ["Weddings", "Nikah", "Birthday parties", "Graduations", "engagements", "Bridal Showers", "Anniversaries", "Baby showers", "Shemgelna", "Special events"];

export const work = [
  { image: "/images/gallery/bride-to-be.jpg", alt: "Bride to be celebration details", style: "work-wide" },
  { image: "/images/gallery/kerestena-2.jpg", alt: "Blue and peach birthday celebration", style: "work-tall h" },
  { image: "/images/about-event.jpg", alt: "A floral heart backdrop with red and white flowers", style: "work-small" },
  { image: "/images/gallery/nikah-service.jpg", alt: "A couple celebrating at their wedding", style: "work-small" },
  { image: "/images/gallery/simple-weeding.jpg", alt: "Warm wedding reception in a timber hall", style: "work-tall" },
  { image: "/images/gallery/kerestena.jpg", alt: "Colorful balloons for a birthday party", style: "work-wide" },
  { image: "/images/gallery/shemglena.jpg", alt: "Beach wedding with a sea view", style: "work-wide" },
  { image: "/images/gallery/marry-me.jpg", alt: "Guests celebrating at a garden party", style: "work-wide" },
  { image: "/images/gallery/mewecha.jpg", alt: "An evening event with soft lighting", style: "work-medium" },
];

export const services = [
  { id:"0", title: "Wedding", description: "We design weddings that feel timeless and unforgettable. From stunning floral arches and aisle styling to luxurious table settings and lighting, every detail is thoughtfully planned to match your vision.", image: "/images/gallery/wedding-service.jpg" },
  { id:"1", title: "Birthday Party", description: "Bring your celebration to life with a setting that feels every bit as special as the moment. We make room for the fun, the photos, and all your people.", image: "/images/gallery/birthday-service.jpg" },
  { id:"2", title: "Nikah", description: "Thoughtful event styling that gives your brand a warm welcome and your guests something to remember.", image: "/images/gallery/nikah-service.jpg" },
  { id:"3", title: "Anniversary", description: "A beautiful way to mark the years, the memories, and everything still to come.", image: "/images/gallery/anni-service.jpg" },
  { id:"4", title: "Baby Shower", description: "Soft details and joyful touches to welcome a little one into the world.", image: "/images/gallery/babyshower-service.jpg" },
];

export const benefits = [
  { title: "Expert Team", text: "Seasoned designers with an eye for perfection", icon: UsersRound },
  { title: "On-Time Delivery", text: "Precise setup, guaranteed on your schedule", icon: Clock3 },
  { title: "Bespoke Designs", text: "Every concept is built around your unique vision", icon: WandSparkles },
  { title: "Client-First", text: "Your satisfaction guides every decision we make", icon: Flower2 },
];

export function SectionLabel({ children }: { children: string }) {
  return <p className="section-label"><span />{children}<span /></p>;
}

