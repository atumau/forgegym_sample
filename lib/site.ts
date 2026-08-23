export const site = {
  name: "FORGE",
  legalName: "FORGE Athletic Club",
  tagline: "Forge Your Limits",
  description:
    "FORGE Athletic Club is a high-performance training floor in Mahoba — elite coaching, competition-grade iron, and programming built around the body in front of us. Book a free consultation.",
  url: (() => {
    const raw = process.env.NEXT_PUBLIC_SITE_URL || "https://forge.club";
    try {
      return new URL(raw).origin;
    } catch {
      return "https://forge.club";
    }
  })(),
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY || "+91 98765 43210",
  phoneTel: process.env.NEXT_PUBLIC_PHONE_TEL || "+919876543210",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210",
  email: process.env.NEXT_PUBLIC_EMAIL || "desk@forge.club",
  hrEmail: process.env.NEXT_PUBLIC_HR_EMAIL || "coaches@forge.club",
  address: {
    line1: "12 Civil Lines",
    line2: "Mahoba, Uttar Pradesh 210427",
    country: "India",
    mapsQuery: "Civil Lines, Mahoba, Uttar Pradesh",
  },
  hours: {
    weekdays: "Mon–Sat · 05:30–22:00",
    sunday: "Sunday · Closed",
  },
  socials: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM || "https://instagram.com",
    youtube: process.env.NEXT_PUBLIC_YOUTUBE || "https://youtube.com",
  },
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;

export const mapsEmbedSrc =
  process.env.NEXT_PUBLIC_MAPS_EMBED ||
  "https://maps.google.com/maps?q=Civil%20Lines%2C%20Mahoba%2C%20Uttar%20Pradesh&z=15&output=embed";

export function waLink(message?: string) {
  const text = encodeURIComponent(
    message ||
      "Hi FORGE — I want to book a free consultation and start training.",
  );
  return `https://wa.me/${site.whatsapp}?text=${text}`;
}
