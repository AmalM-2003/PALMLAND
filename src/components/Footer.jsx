import React from "react";
import { Building2 } from "lucide-react";

const FOOTER_COLUMNS = [
  {
    title: "Spaces",
    links: ["Apartments", "Private Rooms", "Studios", "Penthouses"],
  },
  {
    title: "Hosts",
    links: ["List Property", "Occupancy Tools", "Screening"],
  },
  {
    title: "Company",
    links: ["About", "Support", "Privacy", "Terms"],
  },
];

const Footer = () => {
  return (
    <footer className="bg-[#0B0F0D] text-white/70 rounded-t-[2.5rem] sm:rounded-t-[3.5rem]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#22E565] flex items-center justify-center">
                <Building2
                  className="w-4 h-4 text-[#0B0F0D]"
                  strokeWidth={2.5}
                />
              </div>
              <span className="text-xl font-bold text-white">
                Verda
                <span className="font-serif italic font-normal text-[#22E565]">
                  Living
                </span>
              </span>
            </div>
            <p className="mt-4 text-sm text-white/55 max-w-sm leading-relaxed">
              Curated apartments, studios, and private rooms built around
              clarity, aesthetics, and effortless urban living.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h4 className="text-white font-semibold mb-4">{col.title}</h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-white/55 hover:text-[#22E565] transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
          <p>© {new Date().getFullYear()} VerdaLiving. All rights reserved.</p>
          <p>Crafted with architectural precision.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;