import About from "@/components/About";
import CaseStudies from "@/components/CaseStudies";
import Connect from "@/components/Connect";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SmoothScroll from "@/components/SmoothScroll";
import Stats from "@/components/Stats";
import TechnicalSkills from "@/components/TechSkills";
import { AnimationProvider } from "@/components/landing-animation/AnimationProvider";
import LandingAnimation from "@/components/landing-animation/LandingAnimation";

export default function Home() {
  return (
    <SmoothScroll>
      <AnimationProvider>
        <div id="top">
          <Header />
          <main className="page">
            <Hero />
            <Stats />
            <About />
            <CaseStudies />
            <Connect />
            <Experience />
            <TechnicalSkills />
            <Contact />
            <Footer />
          </main>
        </div>
        <LandingAnimation />
      </AnimationProvider>
    </SmoothScroll>
  );
}
