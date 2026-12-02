import { Clock3, Flower2, UsersRound, WandSparkles } from "lucide-react";

export const eventTypes = ["Weddings", "Corporate events", "Birthday parties", "Anniversaries", "Baby showers", "Shengena", "Special occasions"];

export const work = [
  { image: "/images/gallery/bride-to-be.jpg", alt: "Bride to be celebration details", style: "work-wide" },
  { image: "/images/about-event.JPG", alt: "Blue and peach birthday celebration", style: "work-tall h" },
  { image: "/images/gallery/bridal-table.jpg", alt: "A floral bridal table setting", style: "work-small" },
  { image: "/images/gallery/white-wedding.jpg", alt: "White wedding ceremony details", style: "work-small" },
  { image: "/images/gallery/wedding-reception.jpg", alt: "Warm wedding reception in a timber hall", style: "work-tall" },
  { image: "/images/gallery/kerestena.JPG", alt: "Colorful balloons for a birthday party", style: "work-wide" },
  { image: "/images/gallery/beach-wedding.jpg", alt: "Beach wedding with a sea view", style: "work-wide" },
  { image: "/images/gallery/garden-party.jpg", alt: "Guests celebrating at a garden party", style: "work-wide" },
  { image: "/images/gallery/evening-event.jpg", alt: "An evening event with soft lighting", style: "work-medium" },
];

export const services = [
  { title: "Wedding", description: "We design weddings that feel timeless and unforgettable. From stunning floral arches and aisle styling to luxurious table settings and lighting, every detail is thoughtfully planned to match your vision.", image: "/images/services/wedding.jpg" },
  { title: "Birthday Party", description: "Bring your celebration to life with a setting that feels every bit as special as the moment. We make room for the fun, the photos, and all your people.", image: "/images/services/birthday.jpg" },
  { title: "Corporate Events", description: "Thoughtful event styling that gives your brand a warm welcome and your guests something to remember.", image: "/images/services/corporate.jpg" },
  { title: "Anniversary", description: "A beautiful way to mark the years, the memories, and everything still to come.", image: "/images/services/anniversary.jpg" },
  { title: "Baby Shower", description: "Soft details and joyful touches to welcome a little one into the world.", image: "/images/services/baby-shower.jpg" },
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

