import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import { Cursor } from "@/components/Cursor";
import { Grain } from "@/components/Grain";
import { Navbar } from "@/components/Navbar";
import { Preloader } from "@/components/Preloader";
import { SmoothScroll } from "@/components/SmoothScroll";
import { IntroProvider } from "@/lib/intro";
import { profile } from "@/data/profile";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const siteUrl = profile.siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: profile.seo.title,
  description: profile.seo.description,
  keywords: [
    "Soyemi Mujeeb",
    "YinkaTheDev",
    "full-stack developer Nigeria",
    "mobile app developer Lagos",
    "React Native developer",
    "Next.js developer",
    "iOS Android developer Nigeria",
    "freelance developer Africa",
  ],
  authors: [{ name: profile.fullName, url: siteUrl }],
  creator: profile.fullName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteUrl,
    siteName: profile.brand,
    title: profile.seo.title,
    description: profile.seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: profile.seo.title,
    description: profile.seo.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

const bootstrapScript = `(function(){var d=document.documentElement;d.classList.add("js");var skip=false;try{var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;var seen=sessionStorage.getItem("ytd:intro")==="seen";skip=reduced||seen;}catch(e){}if(skip){d.classList.add("intro-skip","intro-done");}else{d.classList.add("is-loading");setTimeout(function(){if(!d.classList.contains("intro-done")){d.classList.remove("is-loading");d.classList.add("intro-skip","intro-done");}},8000);}})();`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  alternateName: profile.brand,
  jobTitle: "Full-Stack & Mobile App Developer",
  url: siteUrl,
  image: `${siteUrl}${profile.portrait}`,
  email: `mailto:${profile.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lagos",
    addressCountry: profile.country,
  },
  nationality: profile.country,
  sameAs: profile.socials.map((social) => social.href),
  knowsAbout: [
    "Web Development",
    "Mobile Application Development",
    "React",
    "Next.js",
    "React Native",
    "TypeScript",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrument.variable} ${jetbrains.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-void text-ink">
        <script dangerouslySetInnerHTML={{ __html: bootstrapScript }} />
        <IntroProvider>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <SmoothScroll />
          <Navbar />
          {children}
          <Preloader />
          <Cursor />
          <Grain />
        </IntroProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
