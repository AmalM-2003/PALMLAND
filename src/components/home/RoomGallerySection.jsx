import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowUpRight, Lock, Images } from "lucide-react";
import LISTINGS from "../../data/homeListing";
import RoomModal from "../RoomModal";

const INITIAL_LIMIT = 3;

const GalleryTile = ({ item, onSelect, className = "" }) => (
  <article
    onClick={() => onSelect(item)}
    className={`group relative cursor-pointer rounded-[1.75rem] overflow-hidden bg-[#F5EEF0] border border-[#6D4C56]/12 shadow-[0_12px_32px_rgba(109,76,86,0.07)] ${className}`}
  >
    <img
      src={item.image}
      alt={item.title}
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
    />

    {/* Light, subtle bottom lift instead of a heavy dark vignette */}
    <div className="absolute inset-0 bg-gradient-to-t from-[#2D1F23]/30 via-transparent to-white/10 pointer-events-none" />

    {/* Light Frosted Status Pill */}
    <span className="absolute top-3.5 left-3.5 px-3 py-1.5 rounded-full bg-white/92 backdrop-blur-md border border-white/80 text-[#3C2D32] text-[11px] font-semibold flex items-center gap-1.5 shadow-sm">
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          item.urgent ? "bg-amber-500" : "bg-[#6D4C56]"
        }`}
      />
      {item.status}
    </span>

    {/* Light Frosted Ivory Info Plaque */}
    <div className="absolute bottom-3.5 left-3.5 right-3.5 rounded-2xl bg-white/92 backdrop-blur-md border border-white/80 p-3.5 flex items-center justify-between gap-3 shadow-[0_10px_28px_rgba(31,24,26,0.08)] group-hover:bg-white transition-colors duration-300">
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6D4C56]">
          {item.type}
        </p>
        <h3 className="text-sm sm:text-base font-bold text-[#1F181A] truncate mt-0.5">
          {item.title}
        </h3>
      </div>

      <span className="w-9 h-9 rounded-full bg-[#F5EEF0] border border-[#6D4C56]/12 text-[#6D4C56] group-hover:bg-[#6D4C56] group-hover:text-white flex items-center justify-center shrink-0 transition-all duration-300 group-hover:rotate-45">
        <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
      </span>
    </div>
  </article>
);

const RoomGallerySection = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [activeRoom, setActiveRoom] = useState(null);
  const [isLoggedIn] = useState(() =>
    Boolean(localStorage.getItem("prasnthi_user"))
  );
  const [showAll, setShowAll] = useState(
    () =>
      Boolean(localStorage.getItem("prasnthi_user")) &&
      Boolean(location.state?.unlockGallery)
  );

  useEffect(() => {
    if (isLoggedIn && location.state?.unlockGallery) {
      setShowAll(true);
      document
        .getElementById("residences")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  }, [isLoggedIn, location.state]);

  const visibleListings =
    isLoggedIn && showAll ? LISTINGS : LISTINGS.slice(0, INITIAL_LIMIT);

  const primaryTile = visibleListings[0];
  const sideTiles = visibleListings.slice(1, 3);
  const extraTiles = visibleListings.slice(3);

  const lockedPreview = LISTINGS.slice(INITIAL_LIMIT, INITIAL_LIMIT + 3);
  const hiddenCount = LISTINGS.length - visibleListings.length;

  const handleShowMore = () => {
    if (isLoggedIn) {
      setShowAll(true);
    } else {
      navigate("/login", {
        state: { from: location.pathname, unlockGallery: true },
      });
    }
  };

  return (
    <section
      id="residences"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20"
    >
      <div className="relative overflow-hidden rounded-[2.25rem] bg-white border border-[#6D4C56]/12 p-5 sm:p-8 lg:p-10 shadow-[0_20px_55px_rgba(109,76,86,0.07)]">
        {/* Soft Blush Light Accents */}
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#F5EEF0]/90 blur-2xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#EFE5E8]/70 blur-3xl pointer-events-none"
        />

        {/* Light Editorial Header */}
        <div className="relative z-10 flex flex-wrap items-end justify-between gap-4 pb-6 mb-7 border-b border-[#6D4C56]/10">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F5EEF0] border border-[#6D4C56]/12 text-[11px] font-bold uppercase tracking-[0.18em] text-[#6D4C56]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#6D4C56]" />
              Room Lookbook
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#1F181A]">
              Inside the{" "}
              <span className="font-serif italic font-normal text-[#6D4C56]">
                rooms
              </span>
            </h2>
          </div>

          <span className="px-4 py-1.5 rounded-full bg-[#F7F2F3] border border-[#6D4C56]/10 text-xs font-semibold text-[#5E5054]">
            Showing {visibleListings.length} of {LISTINGS.length} rooms
          </span>
        </div>

        {/* Main Gallery Grid */}
        {primaryTile && (
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5">
            <GalleryTile
              item={primaryTile}
              onSelect={setActiveRoom}
              className="lg:col-span-7 h-72 sm:h-96 lg:h-[450px]"
            />

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
              {sideTiles.map((item) => (
                <GalleryTile
                  key={item.id}
                  item={item}
                  onSelect={setActiveRoom}
                  className="h-56 lg:h-[215px]"
                />
              ))}
            </div>
          </div>
        )}

        {/* Extra Unlocked Tiles */}
        {extraTiles.length > 0 && (
          <div className="relative z-10 mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {extraTiles.map((item) => (
              <GalleryTile
                key={item.id}
                item={item}
                onSelect={setActiveRoom}
                className="h-64"
              />
            ))}
          </div>
        )}

        {/* Airy Frosted Show More / Locked Strip */}
        {hiddenCount > 0 && (
          <div className="relative z-10 mt-6 rounded-[1.75rem] overflow-hidden border border-[#6D4C56]/12 bg-[#F7F2F3] p-4 sm:p-6">
            <div
              aria-hidden="true"
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 blur-[6px] opacity-40 scale-[0.98] pointer-events-none select-none"
            >
              {lockedPreview.map((item) => (
                <div
                  key={item.id}
                  className="h-36 sm:h-40 rounded-2xl overflow-hidden bg-[#EFE5E8]"
                >
                  <img
                    src={item.image}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-white/95 via-[#FAF6F7]/85 to-[#F7F2F3]/50 flex flex-col items-center justify-center text-center px-6">
              <div className="w-11 h-11 rounded-full bg-white border border-[#6D4C56]/15 text-[#6D4C56] flex items-center justify-center shadow-sm mb-2.5">
                {isLoggedIn ? (
                  <Images className="w-4 h-4" />
                ) : (
                  <Lock className="w-4 h-4" />
                )}
              </div>

              <h3 className="text-base sm:text-lg font-bold text-[#1F181A]">
                {isLoggedIn
                  ? `+${hiddenCount} more room photos`
                  : `+${hiddenCount} more room photos locked`}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#706367] max-w-sm">
                {isLoggedIn
                  ? "Expand to view the remaining rooms in this property."
                  : "Sign in to view all room photos and check availability."}
              </p>

              <button
                type="button"
                onClick={handleShowMore}
                className="mt-4 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#6D4C56] hover:bg-[#543841] text-white text-sm font-semibold transition-all shadow-md shadow-[#6D4C56]/20 cursor-pointer"
              >
                {!isLoggedIn && <Lock className="w-3.5 h-3.5 text-[#EAD6DC]" />}
                {isLoggedIn ? "Show More Photos" : "Sign In to View More"}
                <ArrowUpRight className="w-4 h-4 text-[#EAD6DC]" />
              </button>
            </div>
          </div>
        )}

        {/* Light Collapse Button */}
        {isLoggedIn && showAll && LISTINGS.length > INITIAL_LIMIT && (
          <div className="relative z-10 mt-7 text-center">
            <button
              type="button"
              onClick={() => setShowAll(false)}
              className="px-6 py-2.5 rounded-full bg-[#F7F2F3] hover:bg-[#EFE5E8] border border-[#6D4C56]/15 text-xs sm:text-sm font-semibold text-[#3C2D32] transition-colors cursor-pointer"
            >
              Show Fewer Photos
            </button>
          </div>
        )}
      </div>

      <RoomModal room={activeRoom} onClose={() => setActiveRoom(null)} />
    </section>
  );
};

export default RoomGallerySection;