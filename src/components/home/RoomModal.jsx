import React, { useState, useEffect } from "react";
import {
  MapPin,
  X,
  Calendar,
  BedDouble,
  Bath,
  Maximize,
  Clock,
  ShieldCheck,
  Check,
  PhoneCall,
  ArrowUpRight,
} from "lucide-react";

const RoomModal = ({ room, onClose }) => {
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [visitDate, setVisitDate] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setShowBookingForm(false);
    setSubmitted(false);
    setVisitDate("");
    setGuestPhone("");
  }, [room]);

  useEffect(() => {
    if (!room) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [room, onClose]);

  if (!room) return null;

  const isDaily = room.billing === "day";

  const stayHighlights = isDaily
    ? [
        "No security deposit required for daily stays",
        "Pay strictly per day with zero platform or agent fees",
        "Flexible check-in and easy day-by-day extensions",
      ]
    : [
        "Zero brokerage — direct agreement with property owner",
        "1-month refundable security deposit with 15-day notice",
        "Move-in ready with dedicated work setup & Wi-Fi",
      ];

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    if (!guestPhone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#04241B]/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-[2.25rem] max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-[0_30px_80px_rgba(4,36,27,0.35)] border border-emerald-950/15"
      >
        {/* Top Hero Image Banner */}
        <div className="relative h-64 sm:h-80 w-full bg-emerald-950">
          <img
            src={room.image}
            alt={room.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#04241B]/95 via-[#04241B]/30 to-black/25" />

          {/* Top Bar: Status, Category & Close */}
          <div className="absolute top-4 left-4 right-4 sm:top-5 sm:left-5 sm:right-5 flex items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-emerald-950 text-xs font-bold shadow-sm">
                <span
                  className={`w-2 h-2 rounded-full ${
                    room.urgent ? "bg-amber-500" : "bg-emerald-500 animate-pulse"
                  }`}
                />
                {room.status || "Available Now"}
              </span>

              <span className="px-3.5 py-1.5 rounded-full bg-[#04241B]/75 backdrop-blur-md border border-white/15 text-emerald-200 text-xs font-semibold">
                {room.type}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="w-10 h-10 rounded-full bg-[#04241B]/80 hover:bg-[#04241B] border border-white/15 text-white flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Bottom Image Overlay: Title, Location & Price */}
          <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-7 sm:right-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight">
                {room.title}
              </h3>
              <p className="text-xs sm:text-sm text-emerald-100/80 flex items-center gap-1.5 mt-1.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                {room.location}
              </p>
            </div>

            <div className="self-start sm:self-end px-4 py-2.5 rounded-2xl bg-white/12 backdrop-blur-xl border border-white/15 text-left sm:text-right shrink-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-300">
                {isDaily ? "Daily Tariff" : "Monthly Rent"}
              </p>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight leading-none mt-1">
                ${room.price.toLocaleString()}
                <span className="text-xs font-normal text-emerald-100/70">
                  {" "}
                  /{isDaily ? "day" : "month"}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* 4-Column Architectural Specs Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-emerald-950/10 divide-y sm:divide-y-0 sm:divide-x divide-emerald-950/10 bg-[#F6FAF8]">
          <div className="px-5 py-4 flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-white border border-emerald-950/10 text-emerald-700 flex items-center justify-center shrink-0">
              <BedDouble className="w-4 h-4" />
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-950/45">
                Bedrooms
              </p>
              <p className="text-xs sm:text-sm font-bold text-emerald-950">
                {room.beds || 1} {room.beds > 1 ? "Beds" : "Bedroom"}
              </p>
            </div>
          </div>

          <div className="px-5 py-4 flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-white border border-emerald-950/10 text-emerald-700 flex items-center justify-center shrink-0">
              <Bath className="w-4 h-4" />
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-950/45">
                Bathroom
              </p>
              <p className="text-xs sm:text-sm font-bold text-emerald-950">
                {room.baths || 1} Attached
              </p>
            </div>
          </div>

          <div className="px-5 py-4 flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-white border border-emerald-950/10 text-emerald-700 flex items-center justify-center shrink-0">
              <Maximize className="w-4 h-4" />
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-950/45">
                Floor Area
              </p>
              <p className="text-xs sm:text-sm font-bold text-emerald-950">
                {room.sqft ? `${room.sqft} ft²` : "220 ft²"}
              </p>
            </div>
          </div>

          <div className="px-5 py-4 flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-white border border-emerald-950/10 text-emerald-700 flex items-center justify-center shrink-0">
              <Clock className="w-4 h-4" />
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-950/45">
                Stay Plan
              </p>
              <p className="text-xs sm:text-sm font-bold text-emerald-950">
                {isDaily ? "Daily Stay" : "Monthly Stay"}
              </p>
            </div>
          </div>
        </div>

        {/* Main Content Body */}
        <div className="p-6 sm:p-8 space-y-7">
          {/* Overview */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-700">
              Space Overview
            </p>
            <p className="mt-2 text-sm sm:text-[15px] text-emerald-950/75 leading-relaxed">
              {room.description}
            </p>
          </div>

          {/* Amenities Grid */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-700 mb-3">
              Included Amenities
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {room.amenities.map((tag) => (
                <div
                  key={tag}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F6FAF8] border border-emerald-950/[0.07] text-xs sm:text-sm font-medium text-emerald-950"
                >
                  <span className="w-5 h-5 rounded-full bg-emerald-600/15 text-emerald-700 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" strokeWidth={3} />
                  </span>
                  <span className="truncate">{tag}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Transparent Terms & Direct Owner Card */}
          <div className="rounded-2xl bg-[#F4FAF6] border border-emerald-950/10 p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-900">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Direct Owner Terms
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white border border-emerald-950/10 text-[11px] font-bold text-emerald-800">
                0% Brokerage
              </span>
            </div>

            <ul className="space-y-2">
              {stayHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-emerald-950/75"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Expandable Quick Request Strip */}
          {showBookingForm && (
            <div className="rounded-2xl bg-[#04241B] text-white p-5 border border-emerald-800/40">
              {submitted ? (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                      <Check className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white">
                        {isDaily ? "Stay Enquiry Received" : "Visit Request Sent"}
                      </p>
                      <p className="text-xs text-emerald-200/75">
                        The property owner will reach out to {guestPhone} shortly.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowBookingForm(false)}
                    className="text-xs font-semibold text-emerald-300 hover:text-white self-start sm:self-center cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleRequestSubmit} className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                      {isDaily
                        ? "Quick Daily Stay Enquiry"
                        : "Schedule a Direct Room Visit"}
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowBookingForm(false)}
                      className="text-xs text-emerald-200/60 hover:text-white cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="date"
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      required
                      className="px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400"
                    />
                    <input
                      type="tel"
                      placeholder="Your phone / WhatsApp"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      required
                      className="px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 text-xs sm:text-sm text-white placeholder:text-emerald-100/45 focus:outline-none focus:border-emerald-400"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-emerald-950 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                    >
                      Confirm Request
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* Action Footer */}
          <div className="pt-4 border-t border-emerald-950/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setShowBookingForm(true);
              }}
              className="flex-1 py-3.5 px-6 rounded-full bg-emerald-950 hover:bg-emerald-800 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shadow-md shadow-emerald-950/15 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-emerald-400" />
              <span>{isDaily ? "Book Daily Stay" : "Schedule Room Visit"}</span>
              <ArrowUpRight className="w-4 h-4 text-emerald-400" />
            </button>

            <a
              href="tel:+919876543210"
              className="py-3.5 px-5 rounded-full bg-[#F2F7F4] hover:bg-emerald-100/80 border border-emerald-950/10 text-emerald-950 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-emerald-700" />
              <span>Call Owner</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="py-3.5 px-5 rounded-full border border-emerald-950/15 hover:bg-emerald-950/5 text-emerald-950/75 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomModal;