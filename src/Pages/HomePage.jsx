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
   <div className="min-h-screen bg-transparent text-[#1F181A] flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <LifestyleCollections />
        <RoomRateSection />
        <RoomGallerySection />
        <ExperienceSection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;