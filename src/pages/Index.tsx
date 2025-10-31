import { useState, useEffect } from "react";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import Gallery from "@/components/Gallery";
import Pricing from "@/components/Pricing";
import AreasServed from "@/components/AreasServed";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  const [showPreloader, setShowPreloader] = useState(true);

  return (
    <>
      {showPreloader && <Preloader onComplete={() => setShowPreloader(false)} />}
      {!showPreloader && (
        <div className="min-h-screen">
          <Navbar />
          <Hero />
          <About />
          <Services />
          <WhyChooseUs />
          <Gallery />
          <Pricing />
          <AreasServed />
          <Contact />
          <Footer />
        </div>
      )}
    </>
  );
};

export default Index;
