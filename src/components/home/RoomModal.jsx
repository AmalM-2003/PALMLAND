import React from "react";
import { MapPin, X, Calendar } from "lucide-react";

const RoomModal = ({ room, onClose }) => {
  if (!room) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-emerald-950/60 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-[2rem] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-emerald-950/10"
      >
        <div className="relative h-56 sm:h-72">
          <img
            src={room.image}
            alt={room.title}
            className="w-full h-full object-cover"
          />
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-emerald-950/75 text-white flex items-center justify-center hover:bg-emerald-950 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                {room.type}
              </span>
              <h3 className="text-2xl font-bold text-emerald-950 mt-1">
                {room.title}
              </h3>
              <p className="text-sm text-emerald-950/60 flex items-center gap-1.5 mt-1">
                <MapPin className="w-4 h-4 text-emerald-600" />
                {room.location}
              </p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-emerald-950">
                ${room.price.toLocaleString()}
              </p>
              <p className="text-xs text-emerald-950/60">
                {room.billing === "day" ? "per day" : "per month"}
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm text-emerald-950/70 leading-relaxed">
            {room.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {room.amenities.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 rounded-full bg-emerald-50 text-xs font-semibold text-emerald-800"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-7 pt-5 border-t border-emerald-950/10 flex flex-col sm:flex-row gap-3">
            <button className="flex-1 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-md shadow-emerald-600/20">
              <Calendar className="w-4 h-4" />
              {room.billing === "day" ? "Book Daily Stay" : "Schedule Room Visit"}
            </button>
            <button
              onClick={onClose}
              className="px-6 py-3.5 rounded-full bg-emerald-950 text-white font-semibold text-sm hover:bg-emerald-900 transition-colors"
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