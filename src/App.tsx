import { useEffect } from "react";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import FeaturedProperties from "./components/FeaturedProperties";
import FeaturedShowcase from "./components/FeaturedShowcase";
import OurApproach from "./components/OurApproach";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  // Smooth-scroll to a section when the hash changes or on initial load
  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash;
      if (hash) {
        const element = document.getElementById(hash.slice(1));
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    };

    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, []);

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      <Navigation />
      <Hero />
      <FeaturedProperties />
      <FeaturedShowcase />
      <OurApproach />
      <Services />
      <Contact />
      <Footer />
    </div>
  );
}
