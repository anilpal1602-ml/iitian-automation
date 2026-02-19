import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ExpertiseGrid from "../components/ExpertiseGrid";
import Benefits from "../components/Benefits";
import Services from "../components/Services";
import AboutTeam from "../components/AboutTeam";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { MessageCircle } from "lucide-react";

export default function Home() {
  return (
    <div className="bg-bg">
      <div className="mx-auto w-full max-w-[1200px]">
        <Navbar />
        <main className="md:pt-20">
          <Hero />
          <ExpertiseGrid />
          <Benefits />
          <AboutTeam />
          <Services />
          <Contact />
        </main>
        <a
          href="#contact"
          className="fixed bottom-6 right-6 z-[60] inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-deepBlue/50 text-white shadow-soft backdrop-blur md:hidden"
          aria-label="Contact"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
        <Footer />
      </div>
    </div>
  );
}
