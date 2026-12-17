import React, { useEffect } from "react";
import AboutHero from "../components/about/AboutHero";
import MissionVisionSection from "../components/about/MissionVisionSection";
import OurStorySection from "../components/about/OurStorySection";
import AboutCtaBanner from "../components/about/AboutCtaBanner";
import Footer from "../components/Footer";

const AboutPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen bg-[#F7FAF8] text-emerald-950 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AboutHero />
        <MissionVisionSection />
        <OurStorySection />
        <AboutCtaBanner />
        {/* <Footer /> */}
      </div>
    </main>
  );
};

export default AboutPage;