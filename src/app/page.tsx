import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Toolkit } from "@/components/Toolkit";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <About />
        <Work />
        <Toolkit />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
