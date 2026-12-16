import React, { useState } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import LISTINGS from "../../data/homeListing";
import RoomModal from "./RoomModal";
import LoginModal from "./LoginModal";

const INITIAL_LIMIT = 3;




const GalleryTile = ({ item, onSelect, className = "" }) => (
  <article
    onClick={() => onSelect(item)}
    className={`group relative cursor-pointer rounded-[1.75rem] overflow-hidden bg-emerald-950 ${className}`}
  >
    <img
      src={item.image}
      alt={item.title}
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/80 via-emerald-950/15 to-transparent" />

    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-emerald-950/75 backdrop-blur-md text-white text-[11px] font-medium flex items-center gap-1.5">
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          item.urgent ? "bg-amber-400" : "bg-emerald-400"
        }`}
      />
      {item.status}
    </span>

    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
          {item.type}
        </p>
        <h3 className="text-base sm:text-lg font-bold text-white truncate">
          {item.title}
        </h3>
      </div>

      <span className="w-9 h-9 rounded-full bg-white/90 text-emerald-950 group-hover:bg-emerald-500 group-hover:text-white flex items-center justify-center shrink-0 transition-all duration-300 group-hover:rotate-45">
        <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
      </span>
    </div>
  </article>
);

const RoomGallerySection = () => {
  const [activeRoom, setActiveRoom] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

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
      setLoginOpen(true);
    }
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setShowAll(true);
    setLoginOpen(false);
  };

  return (
    <section
      id="residences"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24"
    >
      {/* <div className="flex items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-600">
            Room Lookbook
          </p>
          <h2 className="mt-1 text-3xl sm:text-4xl font-bold tracking-tight text-emerald-950">
            Inside the{" "}
            <span className="font-serif italic font-normal text-emerald-600">
              rooms
            </span>
          </h2>
        </div>

        <span className="text-xs font-semibold text-emerald-950/55">
          Showing {visibleListings.length} of {LISTINGS.length} rooms
        </span>
      </div> */}

      {primaryTile && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <GalleryTile
            item={primaryTile}
            onSelect={setActiveRoom}
            className="lg:col-span-7 h-72 sm:h-96 lg:h-[460px]"
          />

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            {sideTiles.map((item) => (
              <GalleryTile
                key={item.id}
                item={item}
                onSelect={setActiveRoom}
                className="h-56 lg:h-[220px]"
              />
            ))}
          </div>
        </div>
      )}

      {extraTiles.length > 0 && (
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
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

      {hiddenCount > 0 && (
        <div className="relative mt-6 rounded-[1.75rem] overflow-hidden border border-emerald-950/10 bg-white/60 p-4 sm:p-6">
          <div
            aria-hidden="true"
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 blur-[6px] opacity-45 scale-[0.98] pointer-events-none select-none"
          >
            {lockedPreview.map((item) => (
              <div
                key={item.id}
                className="h-36 sm:h-40 rounded-2xl overflow-hidden bg-emerald-950"
              >
                <img
                  src={item.image}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/80 to-white/45 flex flex-col items-center justify-center text-center px-6">
            <div className="w-10 h-10 rounded-full bg-emerald-950 text-emerald-400 flex items-center justify-center shadow-md mb-2.5">
              <Lock className="w-4 h-4" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-emerald-950">
              +{hiddenCount} more room photos locked
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-emerald-950/65 max-w-sm">
              {isLoggedIn
                ? "Expand to view the remaining rooms in this property."
                : "Sign in to view all room photos and check availability."}
            </p>
            <button
              type="button"
              onClick={handleShowMore}
              className="mt-4 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-all shadow-md shadow-emerald-600/20"
            >
              {!isLoggedIn && <Lock className="w-4 h-4" />}
              Show More Photos
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {isLoggedIn && showAll && LISTINGS.length > INITIAL_LIMIT && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setShowAll(false)}
            className="px-6 py-2.5 rounded-full bg-white border border-emerald-950/15 text-xs sm:text-sm font-semibold text-emerald-950 hover:bg-emerald-50 transition-colors"
          >
            Show Fewer Photos
          </button>
        </div>
      )}

      <RoomModal room={activeRoom} onClose={() => setActiveRoom(null)} />
      <LoginModal
        isOpen={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSuccess={handleLoginSuccess}
      />
    </section>
  );
};

export default RoomGallerySection;