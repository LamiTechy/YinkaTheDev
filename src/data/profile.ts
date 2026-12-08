export const profile = {
  brand: "YinkaTheDev",
  fullName: "Soyemi Mujeeb",
  role: "Full-Stack & Mobile App Developer",
  roleShort: "Full-stack & mobile app developer",
  location: "Lagos, Nigeria",
  locationShort: "Lagos, NG",
  timezone: "Africa/Lagos",
  country: "Nigeria",

  tagline: "I build fast, polished websites and mobile apps for Africa and beyond.",
  intro:
    "I design and ship fast, polished products — web apps, marketing sites and iOS/Android apps — for clients across Nigeria and beyond.",

  statement: [
    { text: "I'm " },
    { text: "Soyemi Mujeeb", accent: true },
    { text: ", but online I go by " },
    { text: "YinkaTheDev", accent: true },
    { text: ". I build " },
    { text: "fast, polished", accent: true },
    { text: " websites, web apps and mobile apps for " },
    { text: "Africa and beyond", accent: true },
    { text: " — through client work and my own products, with web and mobile treated as equal halves of the same craft." },
  ],

  projectsShipped: 24,
  yearsBuilding: 4,

  email: "soyemimujeeb1@gmail.com",
  whatsapp: "https://wa.me/2349035394011",
  portrait: "/images/portrait.jpg",
  portraitAlt:
    "Soyemi Mujeeb (YinkaTheDev), full-stack and mobile app developer in Lagos, Nigeria",

  socials: [
    { label: "GitHub", href: "https://github.com/LamiTechy" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/soyemi-mujeeb-7766aa33b/" },
    { label: "X", href: "https://x.com/hiscode_dev" },
  ],

  howIWork:
    "Small scope, sharp execution. I prototype early, ship in weeks not months, and stay close to the people using what I build.",

  marquee: [
    "Mobile Apps",
    "Web Apps",
    "iOS & Android",
    "E-commerce",
    "AI Products",
    "Fintech",
    "Built in Nigeria",
  ],

  seo: {
    title: "Soyemi Mujeeb (YinkaTheDev) | Full-Stack & Mobile App Developer",
    description:
      "Soyemi Mujeeb, also known as YinkaTheDev, is a full-stack and mobile app developer in Nigeria building fast, polished web apps and iOS/Android apps for Africa and beyond.",
  },

  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://yinka-the-dev.vercel.app",
} as const;

export type Profile = typeof profile;
