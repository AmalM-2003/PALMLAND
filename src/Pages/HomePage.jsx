import React, { useState } from "react";
import {
  Search,
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  Heart,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
  KeyRound,
  Star,
  X,
  Check,
  Building2,
  Calendar,
  Menu,
  ChevronRight,
  Clock,
} from "lucide-react";

const HERO_SHOWCASE = [
  {
    id: 1,
    tag: "Editor's Pick",
    title: "The Canopy Glass Loft",
    location: "Botanical District · 2 Bed",
    price: "$1,950",
    rating: "4.96",
    status: "Available Today",
    urgent: false,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: 2,
    tag: "High Demand",
    title: "Atrium Minimalist Suite",
    location: "Northside Promenade · Studio",
    price: "$1,320",
    rating: "4.92",
    status: "1 Unit Left",
    urgent: true,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: 3,
    tag: "Move-In Ready",
    title: "Timber & Light Private Room",
    location: "Greenwood Terrace · Private Room",
    price: "$820",
    rating: "4.89",
    status: "Utilities Included",
    urgent: false,
    image:
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=85",
  },
];

const LIFESTYLE_TILES = [
  {
    name: "Apartments",
    count: "420+ spaces",
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Private Rooms",
    count: "310+ spaces",
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Studios",
    count: "185+ spaces",
    image:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Penthouses",
    count: "64+ spaces",
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=600&q=80",
  },
];

const LISTINGS = [
  {
    id: 101,
    title: "The Emerald Courtyard Residence",
    location: "Arts District, Downtown",
    type: "Apartments",
    price: 1950,
    beds: 2,
    baths: 2,
    sqft: 1180,
    rating: 4.96,
    status: "Available Now",
    urgent: false,
    amenities: ["Floor-to-Ceiling Glass", "Private Terrace", "Smart Lock"],
    description:
      "Sun-drenched architectural two-bedroom apartment overlooking a landscaped inner courtyard, complete with bespoke cabinetry and gigabit fiber.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 102,
    title: "Nordic Oak Private Room",
    location: "Greenwood Heights",
    type: "Private Rooms",
    price: 790,
    beds: 1,
    baths: 1,
    sqft: 340,
    rating: 4.88,
    status: "1 Room Left",
    urgent: true,
    amenities: ["All Bills Included", "En-Suite Bath", "Work Desk"],
    description:
      "Quiet, sunlit private suite inside a curated co-living villa. Designed for remote professionals with acoustic insulation and weekly housekeeping.",
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 103,
    title: "Solstice Open-Plan Studio",
    location: "Midtown East",
    type: "Studios",
    price: 1280,
    beds: 1,
    baths: 1,
    sqft: 560,
    rating: 4.91,
    status: "Available Now",
    urgent: false,
    amenities: ["Furnished", "Gym Access", "Pet Friendly"],
    description:
      "Minimalist urban studio with warm timber floors, concealed storage walls, and direct elevator access to a rooftop garden lounge.",
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 104,
    title: "Skyline Pavilion Penthouse",
    location: "Westside Marina",
    type: "Penthouses",
    price: 2850,
    beds: 3,
    baths: 2,
    sqft: 1640,
    rating: 5.0,
    status: "Rare Find",
    urgent: true,
    amenities: ["Panoramic View", "2 Parking Spots", "Concierge"],
    description:
      "Elevated corner residence with wrap-around terrace, chef-grade island kitchen, and unobstructed sunset views across the skyline.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 105,
    title: "Botanica Minimalist Room",
    location: "Tech Park Avenue",
    type: "Private Rooms",
    price: 860,
    beds: 1,
    baths: 1,
    sqft: 380,
    rating: 4.85,
    status: "Available Now",
    urgent: false,
    amenities: ["High-Speed Wi-Fi", "Balcony", "Laundry"],
    description:
      "Calm private bedroom featuring natural linen textures, a dedicated ergonomic desk nook, and a shared chef's kitchen.",
    image:
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=900&q=80",
  },
];

const FILTERS = ["All", "Apartments", "Private Rooms", "Studios", "Penthouses"];

export default function HomePage() {
  const [heroIdx, setHeroIdx] = useState(0);
  const [selectedType, setSelectedType] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [savedIds, setSavedIds] = useState([101]);
  const [activeModal, setActiveModal] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  const activeHero = HERO_SHOWCASE[heroIdx];

  const toggleSave = (id, e) => {
    if (e) e.stopPropagation();
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredListings = LISTINGS.filter((item) => {
    const matchType = selectedType === "All" || item.type === selectedType;
    const matchQuery =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchType && matchQuery;
  });

  return (
    <div className="min-h-screen bg-[#F2F5F3] text-[#0B0F0D] font-sans antialiased selection:bg-[#22E565] selection:text-[#0B0F0D]">
      {/* ================= FLOATING PILL NAVIGATION ================= */}
      <div className="sticky top-0 z-40 px-4 sm:px-6 lg:px-8 pt-4">
        <header className="max-w-7xl mx-auto bg-white/80 backdrop-blur-xl border border-[#0F2A20]/10 rounded-full px-4 sm:px-6 h-16 flex items-center justify-between shadow-[0_8px_30px_rgb(15,42,32,0.06)]">
          {/* Brand */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-full bg-[#0F2A20] flex items-center justify-center group-hover:bg-[#22E565] transition-colors duration-300">
              <Building2 className="w-4 h-4 text-[#22E565] group-hover:text-[#0B0F0D] transition-colors" />
            </div>
            <span className="text-lg font-bold tracking-tight text-[#0B0F0D]">
              Verda<span className="font-serif italic font-medium text-[#154A36]">Living</span>
            </span>
          </a>

          {/* Center Links */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { label: "Residences", href: "#residences" },
              { label: "Collections", href: "#collections" },
              { label: "Why Us", href: "#experience" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-4 py-2 rounded-full text-sm font-medium text-[#3C4944] hover:text-[#0B0F0D] hover:bg-[#0F2A20]/5 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="hidden md:flex items-center gap-2.5">
            <button className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-[#0F2A20] bg-[#E8F2EC] hover:bg-[#DCEBE2] transition-colors">
              <Heart className="w-3.5 h-3.5 fill-[#0F2A20]" />
              Saved ({savedIds.length})
            </button>
            <button className="px-5 py-2.5 rounded-full bg-[#0B0F0D] text-white text-xs font-semibold hover:bg-[#22E565] hover:text-[#0B0F0D] transition-all duration-300">
              List a Space
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="md:hidden w-10 h-10 rounded-full bg-[#0F2A20]/5 flex items-center justify-center text-[#0B0F0D]"
            aria-label="Toggle navigation"
          >
            {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </header>

        {/* Mobile Drawer */}
        {mobileMenu && (
          <div className="md:hidden mt-2 max-w-7xl mx-auto bg-white rounded-3xl p-4 border border-[#0F2A20]/10 shadow-xl space-y-2">
            {["Residences", "Collections", "Why Us"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={() => setMobileMenu(false)}
                className="block px-4 py-2.5 rounded-2xl text-sm font-medium text-[#0B0F0D] hover:bg-[#F2F5F3]"
              >
                {item}
              </a>
            ))}
            <button className="w-full py-3 rounded-2xl bg-[#0F2A20] text-[#22E565] text-sm font-semibold">
              List a Space
            </button>
          </div>
        )}
      </div>

      {/* ================= EDITORIAL ASYMMETRIC HERO ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 lg:pt-12 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-4">
            <div>
              {/* Live Indicator Pill */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#0F2A20]/10 shadow-sm mb-7">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22E565] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#22E565]" />
                </span>
                <span className="text-xs font-semibold text-[#154A36] tracking-wide">
                  2,400+ Curated Rooms & Apartments
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl xl:text-[3.75rem] font-bold tracking-tight text-[#0B0F0D] leading-[1.06]">
                Architectural stays for{" "}
                <span className="font-serif italic font-normal text-[#154A36]">
                  effortless
                </span>{" "}
                city living.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#4D5B55] max-w-xl leading-relaxed">
                Skip the cluttered listings. Book verified design-forward
                apartments, sunlit studios, and turnkey private rooms with
                flexible monthly leases.
              </p>

              {/* Sculpted Search Bar */}
              <div className="mt-9 bg-white p-2 rounded-[1.75rem] border border-[#0F2A20]/10 shadow-[0_14px_40px_rgb(15,42,32,0.08)] flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <div className="flex-1 flex items-center gap-3 px-4 py-2.5">
                  <Search className="w-5 h-5 text-[#154A36] shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search neighborhood, loft, or room..."
                    className="w-full bg-transparent text-sm text-[#0B0F0D] placeholder-[#7B8A84] focus:outline-none"
                  />
                </div>
                <div className="hidden sm:block w-px h-8 bg-[#0F2A20]/10" />
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="px-4 py-2.5 bg-transparent text-sm font-medium text-[#0B0F0D] focus:outline-none cursor-pointer"
                >
                  {FILTERS.map((f) => (
                    <option key={f} value={f}>
                      {f === "All" ? "All Spaces" : f}
                    </option>
                  ))}
                </select>
                <a
                  href="#residences"
                  className="px-7 py-3.5 rounded-[1.35rem] bg-[#22E565] hover:bg-[#1BD45A] text-[#0B0F0D] font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md shadow-[#22E565]/25"
                >
                  Explore
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
                </a>
              </div>
            </div>

            {/* Bottom Micro-Stats Strip */}
            <div className="mt-10 pt-7 border-t border-[#0F2A20]/10 grid grid-cols-3 gap-4">
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-[#0B0F0D]">
                  0%
                </p>
                <p className="text-xs text-[#55645E] mt-0.5">
                  Brokerage Fee
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-[#0B0F0D]">
                  15m
                </p>
                <p className="text-xs text-[#55645E] mt-0.5">
                  Digital Lease Sign
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-[#0B0F0D] flex items-center gap-1">
                  4.9
                  <Star className="w-4 h-4 fill-[#22E565] text-[#22E565]" />
                </p>
                <p className="text-xs text-[#55645E] mt-0.5">
                  Resident Rating
                </p>
              </div>
            </div>
          </div>

          {/* Right Interactive Architectural Frame */}
          <div className="lg:col-span-6 relative">
            <div className="relative h-[460px] sm:h-[540px] lg:h-full min-h-[500px] rounded-[2.5rem] overflow-hidden bg-[#0F2A20] shadow-[0_24px_60px_rgb(15,42,32,0.18)] group">
              <img
                key={activeHero.id}
                src={activeHero.image}
                alt={activeHero.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Atmospheric Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F0D]/85 via-[#0B0F0D]/15 to-transparent" />

              {/* Top Floating Status Pill */}
              <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
                <span className="px-4 py-1.5 rounded-full bg-[#0B0F0D]/70 backdrop-blur-xl border border-white/15 text-xs font-medium text-white flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      activeHero.urgent ? "bg-[#F06A54]" : "bg-[#22E565]"
                    }`}
                  />
                  {activeHero.status}
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white/95 text-[#0B0F0D] text-xs font-bold flex items-center gap-1 shadow-sm">
                  <Star className="w-3.5 h-3.5 fill-[#22E565] text-[#22E565]" />
                  {activeHero.rating}
                </span>
              </div>

              {/* Bottom Obsidian Glass Spotlight Card + Thumbnail Switcher */}
              <div className="absolute bottom-5 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="bg-[#0B0F0D]/75 backdrop-blur-xl border border-white/15 rounded-3xl p-5 text-white max-w-xs">
                  <span className="text-[11px] uppercase tracking-widest text-[#22E565] font-semibold">
                    {activeHero.tag}
                  </span>
                  <h2 className="mt-1 text-lg font-bold leading-snug">
                    {activeHero.title}
                  </h2>
                  <p className="text-xs text-white/70 mt-0.5 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#22E565]" />
                    {activeHero.location}
                  </p>
                  <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-xl font-bold text-white">
                        {activeHero.price}
                      </span>
                      <span className="text-xs text-white/60"> /mo</span>
                    </div>
                    <a
                      href="#residences"
                      className="w-8 h-8 rounded-full bg-[#22E565] text-[#0B0F0D] flex items-center justify-center hover:scale-110 transition-transform"
                      aria-label="Inspect property"
                    >
                      <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
                    </a>
                  </div>
                </div>

                {/* Interactive Showcase Switcher */}
                <div className="flex items-center gap-2 bg-[#0B0F0D]/70 backdrop-blur-xl p-2 rounded-2xl border border-white/15 self-start sm:self-end">
                  {HERO_SHOWCASE.map((item, idx) => (
                    <button
                      key={item.id}
                      onClick={() => setHeroIdx(idx)}
                      className={`relative w-12 h-12 rounded-xl overflow-hidden transition-all ${
                        heroIdx === idx
                          ? "ring-2 ring-[#22E565] scale-105 opacity-100"
                          : "opacity-55 hover:opacity-90"
                      }`}
                      aria-label={`View ${item.title}`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= VISUAL LIFESTYLE COLLECTIONS ================= */}
      <section
        id="collections"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20"
      >
        <div className="flex items-end justify-between mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#154A36]">
              Browse by Space
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-[#0B0F0D]">
              Tailored to how you live
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {LIFESTYLE_TILES.map((tile) => {
            const isSelected = selectedType === tile.name;
            return (
              <button
                key={tile.name}
                onClick={() => {
                  setSelectedType(isSelected ? "All" : tile.name);
                  document
                    .getElementById("residences")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`group relative h-40 sm:h-48 rounded-[1.75rem] overflow-hidden text-left transition-all duration-300 ${
                  isSelected
                    ? "ring-2 ring-[#22E565] ring-offset-2 ring-offset-[#F2F5F3]"
                    : "hover:-translate-y-1"
                }`}
              >
                <img
                  src={tile.image}
                  alt={tile.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F0D]/85 via-[#0F2A20]/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      {tile.name}
                    </h3>
                    <p className="text-xs text-white/75">{tile.count}</p>
                  </div>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                      isSelected
                        ? "bg-[#22E565] text-[#0B0F0D]"
                        : "bg-white/15 backdrop-blur-md text-white group-hover:bg-[#22E565] group-hover:text-[#0B0F0D]"
                    }`}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ================= ASYMMETRIC BENTO RESIDENCES GRID ================= */}
      <section
        id="residences"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24"
      >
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

          {/* Minimal Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((filter) => {
              const active = selectedType === filter;
              return (
                <button
                  key={filter}
                  onClick={() => setSelectedType(filter)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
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

        {filteredListings.length === 0 ? (
          <div className="bg-white rounded-[2rem] p-14 text-center border border-[#0F2A20]/10">
            <p className="text-lg font-semibold text-[#0B0F0D]">
              No spaces found matching your search.
            </p>
            <button
              onClick={() => {
                setSelectedType("All");
                setSearchQuery("");
              }}
              className="mt-4 px-6 py-2.5 rounded-full bg-[#22E565] text-[#0B0F0D] text-sm font-bold"
            >
              Show All Spaces
            </button>
          </div>
        ) : (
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
                  {/* Image Container */}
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

                    {/* Top Badges */}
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

                    {/* Floating Price Pill */}
                    <div className="absolute bottom-4 left-4 px-4 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[#0B0F0D] shadow-sm">
                      <span className="text-base font-bold">
                        ${item.price.toLocaleString()}
                      </span>
                      <span className="text-xs text-[#55645E]"> /mo</span>
                    </div>
                  </div>

                  {/* Details Container */}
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

                      {/* Amenity Tags */}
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

                    {/* Specs + Quick Action */}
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
        )}
      </section>

      {/* ================= FRAMED DEEP FOREST & OBSIDIAN EXPERIENCE ================= */}
      <section
        id="experience"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24"
      >
        <div className="relative rounded-[2.5rem] bg-gradient-to-br from-[#0F2A20] via-[#0D2119] to-[#0B0F0D] text-white p-8 sm:p-12 lg:p-16 overflow-hidden shadow-2xl">
          {/* Ambient Glow */}
          <div className="absolute -top-28 -right-24 w-96 h-96 bg-[#22E565]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-32 left-1/3 w-80 h-80 bg-[#22E565]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-[#22E565]">
                <Sparkles className="w-3.5 h-3.5" />
                The Verda Standard
              </span>
              <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
                Designed to feel like home before you even{" "}
                <span className="font-serif italic font-normal text-[#22E565]">
                  unpack.
                </span>
              </h2>
              <p className="mt-4 text-white/70 text-base leading-relaxed">
                Every listing is vetted in person for natural light, build
                quality, and honest pricing—paired with digital lease protection
                and instant move-in support.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  {
                    icon: ShieldCheck,
                    title: "Protected Escrow Deposits",
                    desc: "Your security deposit stays protected until 48 hours after move-in.",
                  },
                  {
                    icon: Clock,
                    title: "Same-Day Live Video Tours",
                    desc: "Walk through any apartment live with a local host from your phone.",
                  },
                  {
                    icon: KeyRound,
                    title: "Smart Keyless Check-In",
                    desc: "Arrive on your schedule with digital access codes ready on day one.",
                  },
                ].map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div
                      key={feature.title}
                      className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:bg-white/[0.07] transition-colors"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#22E565]/15 text-[#22E565] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white">
                          {feature.title}
                        </h3>
                        <p className="text-xs text-white/65 mt-0.5 leading-relaxed">
                          {feature.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Elevated Glass Card */}
            <div className="lg:col-span-6">
              <div className="bg-[#0B0F0D]/80 backdrop-blur-xl border border-white/15 rounded-[2rem] p-6 sm:p-8 shadow-2xl">
                <div className="flex items-center justify-between pb-5 border-b border-white/10">
                  <div>
                    <p className="text-xs text-white/55 uppercase tracking-wider font-semibold">
                      Transparent Monthly Breakdown
                    </p>
                    <h3 className="text-xl font-bold mt-1">
                      Zero Surprise Fees
                    </h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#22E565]/15 text-[#22E565] text-xs font-bold">
                    All-Inclusive Option
                  </span>
                </div>

                <div className="py-6 space-y-4 text-sm">
                  {[
                    { label: "Verified Monthly Rent", value: "$1,280", included: true },
                    { label: "High-Speed Fiber Wi-Fi", value: "Included", included: true },
                    { label: "24/7 Maintenance Concierge", value: "Included", included: true },
                    { label: "Brokerage / Agent Commission", value: "$0", included: true },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between"
                    >
                      <span className="text-white/75 flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#22E565]/20 text-[#22E565] flex items-center justify-center">
                          <Check className="w-3 h-3" strokeWidth={3} />
                        </span>
                        {row.label}
                      </span>
                      <span className="font-semibold text-white">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-white/55">
                      Have a property to host?
                    </p>
                    <p className="text-sm font-semibold text-white">
                      Guaranteed rent & verified tenants.
                    </p>
                  </div>
                  <button className="px-6 py-3 rounded-full bg-[#22E565] hover:bg-[#1BD45A] text-[#0B0F0D] text-xs font-bold transition-colors whitespace-nowrap">
                    Become a Host
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ROUNDED OBSIDIAN FOOTER ================= */}
      <footer className="bg-[#0B0F0D] text-white/70 rounded-t-[2.5rem] sm:rounded-t-[3.5rem]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#22E565] flex items-center justify-center">
                  <Building2 className="w-4 h-4 text-[#0B0F0D]" strokeWidth={2.5} />
                </div>
                <span className="text-xl font-bold text-white">
                  Verda<span className="font-serif italic font-normal text-[#22E565]">Living</span>
                </span>
              </div>
              <p className="mt-4 text-sm text-white/55 max-w-sm leading-relaxed">
                Curated apartments, studios, and private rooms built around
                clarity, aesthetics, and effortless urban living.
              </p>
            </div>

            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
              {[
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
              ].map((col) => (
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

      {/* ================= QUICK-VIEW PROPERTY MODAL ================= */}
      {activeModal && (
        <div
          onClick={() => setActiveModal(null)}
          className="fixed inset-0 z-50 bg-[#0B0F0D]/70 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[2rem] max-w-2xl w-full overflow-hidden shadow-2xl border border-[#0F2A20]/10"
          >
            <div className="relative h-64 sm:h-72">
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
              <div className="absolute bottom-4 left-4 px-4 py-1.5 rounded-full bg-[#0B0F0D]/80 backdrop-blur-md text-white text-xs font-semibold flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full ${
                    activeModal.urgent ? "bg-[#F06A54]" : "bg-[#22E565]"
                  }`}
                />
                {activeModal.status}
              </div>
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
    </div>
  );
}