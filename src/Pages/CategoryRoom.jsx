import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import CATEGORY_DETAILS from "../data/categoryDetails";
import LISTINGS from "../data/homeListing";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";
import RoomModal from "../components/home/RoomModal";
import CategoryHero from "../components/category/CategoryHero";
import CategoryDetailsSection from "../components/category/CategoryDetailsSection";
import CategoryRoomsGrid from "../components/category/CategoryRoomsGrid";
import CategoryLocationSection from "../components/category/CategoryLocationSection";

const CategoryRoomsPage = ({ category = "private-rooms" }) => {
  const navigate = useNavigate();
  const [activeRoom, setActiveRoom] = useState(null);

  const details = CATEGORY_DETAILS[category] || CATEGORY_DETAILS["private-rooms"];
  const rooms = LISTINGS.filter((room) => room.type === details.type);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [category]);

  const handleSwitch = () => navigate(details.oppositePath);

  return (
    <div className="min-h-screen bg-[#F7FAF8] text-emerald-950">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-24">
        <CategoryHero
          details={details}
          roomCount={rooms.length}
          onSwitch={handleSwitch}
        />

        <CategoryDetailsSection details={details} />

        <CategoryRoomsGrid
          details={details}
          rooms={rooms}
          onSelectRoom={setActiveRoom}
        />

        <CategoryLocationSection details={details} />
      </main>

      <Footer />
      <RoomModal room={activeRoom} onClose={() => setActiveRoom(null)} />
    </div>
  );
};

export default CategoryRoomsPage;