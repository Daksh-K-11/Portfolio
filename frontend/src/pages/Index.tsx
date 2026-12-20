import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import ClientWork from "@/components/ClientWork";
import Achievements from "@/components/Achievements";
import Skills from "@/components/Skills";
import Testimonials from "@/components/Testimonials";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="relative min-h-screen">
    <a
      href="#work"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
    >
      Skip to content
    </a>
    <Navbar />
    <main>
      <Hero />
      <Stats />
      <Projects />
      <Experience />
      <ClientWork />
      <Achievements />
      <Skills />
      <Testimonials />
      <Services />
      <Contact />
    </main>
    <Footer />
  </div>
);

export default Index;
