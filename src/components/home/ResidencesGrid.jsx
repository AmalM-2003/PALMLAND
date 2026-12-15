import React, { useState } from "react";
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  Heart,
  ArrowUpRight,
  Star,
  X,
  Calendar,
} from "lucide-react";
import LISTINGS from "../../data/homeListing";
import FILTERS from "../../data/filters";

const ResidencesGrid = () => {
  const [selectedType, setSelectedType] = useState("All");
  const [savedIds, setSavedIds] = useState([101]);
  const [activeModal, setActiveModal] = useState(null);

  const toggleSave = (id, e) => {
    e.stopPropagation();
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredListings =
    selectedType === "All"
      ? LISTINGS
      : LISTINGS.filter((item) => item.type === selectedType);

  return (
    <section
      id="residences"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24"
    >
      {/* Header & Filter Pills */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#154A36]">
            Handpicked Listings
          </p>
          <h2 className="mt-1 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0F0D]">
            Featured{" "}
            <span className="font-serif italic font-normal text-[#154A36]">
              Residences
            </span>
          </h2>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {FILTERS.map((filter) => {
            const active = selectedType === filter;
            return (
              <button
                key={filter}
                onClick={() => setSelectedType(filter)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all ${
                  active
                    ? "bg-[#0F2A20] text-[#22E565] shadow-md"
                    : "bg-white text-[#4A5852] border border-[#0F2A20]/10 hover:border-[#0F2A20]/30 hover:text-[#0B0F0D]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredListings.map((item, index) => {
          const isFeatured = index === 0 && filteredListings.length > 2;
          const isSaved = savedIds.includes(item.id);

          return (
            <article
              key={item.id}
              onClick={() => setActiveModal(item)}
              className={`group cursor-pointer bg-white rounded-[2rem] overflow-hidden border border-[#0F2A20]/[0.08] shadow-[0_6px_24px_rgb(15,42,32,0.04)] hover:shadow-[0_20px_48px_rgb(15,42,32,0.12)] transition-all duration-500 flex flex-col ${
                isFeatured ? "lg:col-span-2 lg:flex-row" : ""
              }`}
            >
              {/* Image */}
              <div
                className={`relative overflow-hidden ${
                  isFeatured ? "h-72 lg:h-auto lg:w-[56%]" : "h-64 w-full"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3 py-1.5 rounded-full bg-[#0B0F0D]/75 backdrop-blur-md text-white text-xs font-medium flex items-center gap-1.5">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        item.urgent ? "bg-[#F06A54]" : "bg-[#22E565]"
                      }`}
                    />
                    {item.status}
                  </span>

                  <button
                    onClick={(e) => toggleSave(item.id, e)}
                    aria-label="Bookmark listing"
                    className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center hover:scale-110 transition-transform shadow-sm"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isSaved
                          ? "fill-[#F06A54] text-[#F06A54]"
                          : "text-[#0B0F0D]"
                      }`}
                    />
                  </button>
                </div>

                <div className="absolute bottom-4 left-4 px-4 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[#0B0F0D] shadow-sm">
                  <span className="text-base font-bold">
                    ${item.price.toLocaleString()}
                  </span>
                  <span className="text-xs text-[#55645E]"> /mo</span>
                </div>
              </div>

              {/* Content */}
              <div
                className={`p-6 flex flex-col justify-between flex-1 ${
                  isFeatured ? "lg:p-8" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#154A36] bg-[#E8F5ED] px-3 py-1 rounded-full">
                      {item.type}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-bold text-[#0B0F0D]">
                      <Star className="w-3.5 h-3.5 fill-[#22E565] text-[#22E565]" />
                      {item.rating.toFixed(2)}
                    </span>
                  </div>

                  <h3
                    className={`mt-3 font-bold text-[#0B0F0D] group-hover:text-[#154A36] transition-colors ${
                      isFeatured ? "text-2xl" : "text-lg"
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p className="mt-1 text-sm text-[#55645E] flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#154A36] shrink-0" />
                    {item.location}
                  </p>

                  {isFeatured && (
                    <p className="mt-4 text-sm text-[#4D5B55] leading-relaxed">
                      {item.description}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.amenities.map((amenity) => (
                      <span
                        key={amenity}
                        className="text-[11px] font-medium text-[#3C4944] bg-[#F2F5F3] px-2.5 py-1 rounded-lg"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#0F2A20]/10 flex items-center justify-between">
                  <div className="flex items-center gap-3.5 text-xs font-medium text-[#4A5852]">
                    <span className="flex items-center gap-1">
                      <BedDouble className="w-4 h-4 text-[#0F2A20]" />
                      {item.beds}
                    </span>
                    <span className="flex items-center gap-1">
                      <Bath className="w-4 h-4 text-[#0F2A20]" />
                      {item.baths}
                    </span>
                    <span className="flex items-center gap-1">
                      <Maximize className="w-3.5 h-3.5 text-[#0F2A20]" />
                      {item.sqft} ft²
                    </span>
                  </div>

                  <span className="w-9 h-9 rounded-full bg-[#0F2A20] text-[#22E565] flex items-center justify-center group-hover:bg-[#22E565] group-hover:text-[#0B0F0D] transition-colors">
                    <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Quick-View Modal */}
      {activeModal && (
        <div
          onClick={() => setActiveModal(null)}
          className="fixed inset-0 z-50 bg-[#0B0F0D]/70 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[2rem] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#0F2A20]/10"
          >
            <div className="relative h-56 sm:h-72">
              <img
                src={activeModal.image}
                alt={activeModal.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setActiveModal(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#0B0F0D]/75 text-white flex items-center justify-center hover:bg-[#0B0F0D] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#154A36]">
                    {activeModal.type}
                  </span>
                  <h3 className="text-2xl font-bold text-[#0B0F0D] mt-1">
                    {activeModal.title}
                  </h3>
                  <p className="text-sm text-[#55645E] flex items-center gap-1.5 mt-1">
                    <MapPin className="w-4 h-4 text-[#154A36]" />
                    {activeModal.location}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-[#0B0F0D]">
                    ${activeModal.price.toLocaleString()}
                  </p>
                  <p className="text-xs text-[#55645E]">per month</p>
                </div>
              </div>

              <p className="mt-4 text-sm text-[#4D5B55] leading-relaxed">
                {activeModal.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {activeModal.amenities.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-full bg-[#F2F5F3] text-xs font-semibold text-[#0F2A20]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-7 pt-5 border-t border-[#0F2A20]/10 flex flex-col sm:flex-row gap-3">
                <button className="flex-1 py-3.5 rounded-full bg-[#22E565] hover:bg-[#1BD45A] text-[#0B0F0D] font-bold text-sm flex items-center justify-center gap-2 transition-colors">
                  <Calendar className="w-4 h-4" />
                  Schedule Instant Tour
                </button>
                <button
                  onClick={() => setActiveModal(null)}
                  className="px-6 py-3.5 rounded-full bg-[#0F2A20] text-white font-semibold text-sm hover:bg-[#173D2F] transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ResidencesGrid;