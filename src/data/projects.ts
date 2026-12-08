export type Platform = "WEB" | "MOBILE" | "WEB + MOBILE";
export type ProjectFilter = "web" | "mobile";

export interface Project {
  id: string;
  number: string;
  title: string;
  description: string;
  platform: Platform;
  year: string;
  tech: string[];
  image: string;
  imageAlt: string;
  liveUrl: string;
  appStore?: string;
  googlePlay?: string;
}

export const projects: Project[] = [
  {
    id: "dexter-driving",
    number: "01",
    title: "Dexter Driving School",
    description:
      "Client website for a Lagos driving school — course listings, enrolment flow and an admin-ready booking pipeline.",
    platform: "WEB",
    year: "2025",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity"],
    image: "/images/work/driving.jpg",
    imageAlt:
      "Dexter Driving School website — homepage screenshot",
    liveUrl: "https://dexter-driving-school.vercel.app/",
  },
  {
    id: "campusplug",
    number: "02",
    title: "CampusPlug",
    description:
      "Hyper-local campus marketplace for Nigerian university students — buy, sell and rent within walking distance.",
    platform: "WEB + MOBILE",
    year: "2025",
    tech: ["Next.js", "React Native", "Expo", "Paystack"],
    image: "/images/work/campusplug.jpg",
    imageAlt:
      "CampusPlug campus marketplace app and web interface — screenshot placeholder",
    liveUrl: "https://campus-five-rho.vercel.app/",
    appStore: "https://apps.apple.com/app/id0000000000",
    googlePlay: "https://play.google.com/store/apps/details?id=com.example.app",
  },
  {
    id: "studio-vilella",
    number: "03",
    title: "Studio Vilella",
    description:
      "Women's fashion e-commerce store — curated collections, lookbooks and a mobile-first checkout.",
    platform: "WEB",
    year: "2024",
    tech: ["Next.js", "Shopify", "Tailwind CSS", "Framer Motion"],
    image: "/images/work/studio.jpg",
    imageAlt:
      "Studio Vilella women's fashion store — homepage screenshot",
    liveUrl: "https://www.studiovillela.online/",
  },
  {
    id: "mercycare-hospital",
    number: "04",
    title: "MercyCare Hospital",
    description:
      "Hospital website with departments, doctor profiles, health packages and online appointment booking.",
    platform: "WEB",
    year: "2025",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    image: "/images/work/hospital.jpg",
    imageAlt:
      "MercyCare Hospital website — homepage screenshot",
    liveUrl: "https://mercy-hospitals.vercel.app/",
  },
  {
    id: "embata-spa",
    number: "05",
    title: "Embata Spa",
    description:
      "Massage therapy booking site — services, pricing, testimonials and 24/7 appointment requests.",
    platform: "WEB",
    year: "2025",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Resend"],
    image: "/images/work/spa.jpg",
    imageAlt: "Embata Spa massage therapy website — homepage screenshot",
    liveUrl: "https://embata-spa.vercel.app/",
  },
  {
    id: "alabs-global-concept",
    number: "06",
    title: "Alabs Global Concept",
    description:
      "Solar and CCTV company site — services, product catalogue, solar calculator and quote requests for Abuja.",
    platform: "WEB",
    year: "2025",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    image: "/images/work/solar.png",
    imageAlt:
      "Alabs Global Concept solar and CCTV website — homepage screenshot",
    liveUrl: "https://alabsglobalconcept.vercel.app/",
  },
  {
    id: "voicebridge",
    number: "07",
    title: "VoiceBridge",
    description:
      "TTS and STT web app — speech synthesis, live dictation, file transcription and round-trip accuracy analysis.",
    platform: "WEB",
    year: "2025",
    tech: ["Next.js", "Drizzle ORM", "Neon Postgres", "TypeScript"],
    image: "/images/work/voice.png",
    imageAlt: "VoiceBridge text-to-speech and speech-to-text app — screenshot",
    liveUrl: "https://voice-to-text-chi-cyan.vercel.app/",
  },
];

export const projectFilters: { id: "all" | ProjectFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
];

export function matchesFilter(
  project: Project,
  filter: "all" | ProjectFilter,
): boolean {
  if (filter === "all") return true;
  if (filter === "web") {
    return project.platform === "WEB" || project.platform === "WEB + MOBILE";
  }
  return project.platform === "MOBILE" || project.platform === "WEB + MOBILE";
}
