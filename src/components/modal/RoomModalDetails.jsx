import React from "react";
import { ShieldCheck, Check } from "lucide-react";

const RoomModalDetails = ({ room, isDaily }) => {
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

  return (
    <>
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-700">
          Space Overview
        </p>
        <p className="mt-2 text-sm sm:text-[15px] text-emerald-950/75 leading-relaxed">
          {room.description}
        </p>
      </div>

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
    </>
  );
};

export default RoomModalDetails;