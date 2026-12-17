import React, { useState, useEffect } from "react";
import RoomModalHeader from "../components/modal/RoomModalHeader";
import RoomModalDetails from "../components/modal/RoomModalDetails";
import RoomModalEnquiryForm from "../components/modal/RoomModalEnquiryForm";
import RoomModalFooter from "../components/modal/RoomModalFooter";

const RoomModal = ({ room, onClose }) => {
  const [showBookingForm, setShowBookingForm] = useState(false);

  useEffect(() => {
    setShowBookingForm(false);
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

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#04241B]/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-[2.25rem] max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-[0_30px_80px_rgba(4,36,27,0.35)] border border-emerald-950/15"
      >
        <RoomModalHeader room={room} isDaily={isDaily} onClose={onClose} />

        <div className="p-6 sm:p-8 space-y-7">
          <RoomModalDetails room={room} isDaily={isDaily} />

          {showBookingForm && (
            <RoomModalEnquiryForm
              key={room.id}
              isDaily={isDaily}
              onCloseForm={() => setShowBookingForm(false)}
            />
          )}

          <RoomModalFooter
            isDaily={isDaily}
            onOpenForm={() => setShowBookingForm(true)}
            onClose={onClose}
          />
        </div>
      </div>
    </div>
  );
};

export default RoomModal;