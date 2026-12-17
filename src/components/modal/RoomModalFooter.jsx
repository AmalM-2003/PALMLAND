import React from "react";
import { Calendar, PhoneCall, ArrowUpRight } from "lucide-react";

const RoomModalFooter = ({ isDaily, onOpenForm, onClose }) => {
  return (
    <div className="pt-4 border-t border-emerald-950/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
      <button
        type="button"
        onClick={onOpenForm}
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
  );
};

export default RoomModalFooter;