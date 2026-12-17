import React, { useState } from "react";
import { Check } from "lucide-react";

const RoomModalEnquiryForm = ({ isDaily, onCloseForm }) => {
  const [visitDate, setVisitDate] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!guestPhone.trim()) return;
    setSubmitted(true);
  };

  return (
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
            onClick={onCloseForm}
            className="text-xs font-semibold text-emerald-300 hover:text-white self-start sm:self-center cursor-pointer"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              {isDaily
                ? "Quick Daily Stay Enquiry"
                : "Schedule a Direct Room Visit"}
            </p>
            <button
              type="button"
              onClick={onCloseForm}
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
  );
};

export default RoomModalEnquiryForm;