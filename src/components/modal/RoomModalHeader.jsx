import React from "react";
import { MapPin, X, BedDouble, Bath, Maximize, Clock } from "lucide-react";

const RoomModalHeader = ({ room, isDaily, onClose }) => {
  const specs = [
    {
      icon: BedDouble,
      label: "Bedrooms",
      value: `${room.beds || 1} ${room.beds > 1 ? "Beds" : "Bedroom"}`,
    },
    {
      icon: Bath,
      label: "Bathroom",
      value: `${room.baths || 1} Attached`,
    },
    {
      icon: Maximize,
      label: "Floor Area",
      value: room.sqft ? `${room.sqft} ft²` : "220 ft²",
    },
    {
      icon: Clock,
      label: "Stay Plan",
      value: isDaily ? "Daily Stay" : "Monthly Stay",
    },
  ];

  return (
    <>
      <div className="relative h-64 sm:h-80 w-full bg-emerald-950">
        <img
          src={room.image}
          alt={room.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#04241B]/95 via-[#04241B]/30 to-black/25" />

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

      <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-emerald-950/10 divide-y sm:divide-y-0 sm:divide-x divide-emerald-950/10 bg-[#F6FAF8]">
        {specs.map(({ icon: Icon, label, value }) => (
          <div key={label} className="px-5 py-4 flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-white border border-emerald-950/10 text-emerald-700 flex items-center justify-center shrink-0">
              <Icon className="w-4 h-4" />
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-950/45">
                {label}
              </p>
              <p className="text-xs sm:text-sm font-bold text-emerald-950">
                {value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default RoomModalHeader;