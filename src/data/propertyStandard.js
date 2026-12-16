import React from "react";
import {
  BedDouble,
  Bath,
  Wifi,
  Wind,
  Car,
  ShieldCheck,
} from "lucide-react";


const PROPERTY_STANDARD = {
  area: "Greenwood Avenue",
  monthlyRate: "$650",
  dailyRate: "$35",
  features: [
    { icon: BedDouble, label: "Queen Bed" },
    { icon: Bath, label: "Attached Bath" },
    { icon: Wind, label: "Air Conditioned" },
    { icon: Wifi, label: "High-Speed Wi-Fi" },
    { icon: Car, label: "Free Parking" },
    { icon: ShieldCheck, label: "24/7 Secure Entry" },
  ],
};

export default PROPERTY_STANDARD;