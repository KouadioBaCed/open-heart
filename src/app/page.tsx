import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ScrollToTop } from "@/components/layout/scroll-to-top";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Actions } from "@/components/sections/actions";
import { Impact } from "@/components/sections/impact";
import { Projects } from "@/components/sections/projects";
import { Gallery } from "@/components/sections/gallery";
import { Testimonials } from "@/components/sections/testimonials";
import { Partners } from "@/components/sections/partners";
import { CtaBand } from "@/components/sections/cta-band";
import { Contact } from "@/components/sections/contact";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="contenu">
        <Hero />
        <About />
        <Actions />
        <Impact />
        <Projects />
        <Gallery />
        <Testimonials />
        <Partners />
        <CtaBand />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
