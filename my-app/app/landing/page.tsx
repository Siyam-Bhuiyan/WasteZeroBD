import { Nav } from "./sections/Nav";
import { Hero } from "./sections/Hero";
import { Marquee } from "./sections/Marquee";
import { HowItWorks } from "./sections/HowItWorks";
import { Features } from "./sections/Features";
import { Impact } from "./sections/Impact";
import { Testimonials } from "./sections/Testimonials";
import { Footer } from "./sections/Footer";
import { RevealObserver } from "./sections/Reveal";

export default function LandingPage() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Marquee />
        <HowItWorks />
        <Features />
        <Impact />
        <Testimonials />
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
