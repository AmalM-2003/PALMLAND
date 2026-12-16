import React from "react";
import Navbar from "../components/NavBar";

import HeroSection from "../components/home/HeroSection";
import LifestyleCollections from "../components/home/LifestyleCollections";
import RoomRateSection from "../components/home/RoomRateSection";
import RoomGallerySection from "../components/home/RoomGallerySection";
import ExperienceSection from "../components/home/ExperienceSection";


import Footer from "../components/Footer";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-[#F2F5F3] text-[#0B0F0D] font-sans antialiased selection:bg-[#22E565] selection:text-[#0B0F0D]">
      <Navbar />
      <HeroSection />
      <LifestyleCollections />
      <RoomRateSection />
      <RoomGallerySection />
      <ExperienceSection />
      <Footer />
    </div>
  );
};

export default HomePage;