import { useState } from "react";
import PageLoader from "./app/components/PageLoader";
import Nav from "./app/components/Nav";
import HeroCarousel from "./app/pages/HeroCarousel";
import MarqueeBand from "./app/components/MarqueeBand";
import About from "./app/pages/About";
import PersuasionBand from "./app/components/PersuasionBand";
import Services from "./app/pages/Services";
import Projects from "./app/pages/Projects";
// import Testimonials from "./app/pages/Testimonials";
import Contact from "./app/pages/Contact";
import Footer from "./app/components/Footer";
import useReveal from "./app/hooks/reveal.hook";
import WhatsAppButton from "./app/components/WhatsappButton";
// ... resto de imports

export default function App() {
  const [loaded, setLoaded] = useState(false);
  useReveal();

  return (
    <>
      <PageLoader onDone={() => setLoaded(true)} />
      <div style={{ opacity: loaded ? 1 : 0, transition: "opacity 0.6s ease" }}>
        <Nav />
        <HeroCarousel />
        <MarqueeBand />
        <About />
        <PersuasionBand />
        <Services />
        <Projects />
        {/* <Testimonials /> */}
        <Contact />
        <Footer />
        <WhatsAppButton /> {/* ← aquí */}
      </div>
    </>
  );
}
