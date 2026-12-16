import React from "react";
import { ArrowUpRight, MapPin, BedDouble, Bath, Maximize } from "lucide-react";

const CategoryRoomsGrid = ({ details, rooms, onSelectRoom }) => {
  return (
    <section className="mt-14">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-600">
            Prasnthi Inn · {details.billing}
          </p>
          <h2 className="mt-1 text-3xl sm:text-4xl font-bold tracking-tight text-emerald-950">
            All {details.title}{" "}
            <span className="font-serif italic font-normal text-emerald-600">
              {details.titleAccent}
            </span>
          </h2>
        </div>

        <span className="text-xs sm:text-sm font-semibold text-emerald-950/55">
          Showing {rooms.length} rooms
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map((item) => (
          <article
            key={item.id}
            onClick={() => onSelectRoom(item)}
            className="group cursor-pointer bg-white rounded-[2rem] overflow-hidden border border-emerald-950/10 shadow-[0_6px_24px_rgba(6,78,59,0.04)] hover:shadow-[0_20px_48px_rgba(6,78,59,0.12)] transition-all duration-500 flex flex-col"
          >
            <div className="relative h-60 w-full overflow-hidden bg-emerald-950">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/55 via-transparent to-transparent" />

              <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-emerald-950/75 backdrop-blur-md text-white text-xs font-medium flex items-center gap-1.5">
                <span
                  className={`w-2 h-2 rounded-full ${
                    item.urgent ? "bg-amber-400" : "bg-emerald-400"
                  }`}
                />
                {item.status}
              </span>

              <div className="absolute bottom-4 left-4 px-4 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-emerald-950 shadow-sm">
                <span className="text-base font-bold">
                  ${item.price}
                </span>
                <span className="text-xs text-emerald-900/60">
                  {" "}
                  /{item.billing}
                </span>
              </div>
            </div>

            <div className="p-6 flex flex-col justify-between flex-1">
              <div>
                <h3 className="text-lg font-bold text-emerald-950 group-hover:text-emerald-700 transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-emerald-950/60 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                  {item.location}
                </p>
                <p className="mt-3 text-xs sm:text-sm text-emerald-950/65 leading-relaxed line-clamp-2">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="text-[11px] font-medium text-emerald-900/75 bg-emerald-50/80 px-2.5 py-1 rounded-lg"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-emerald-950/10 flex items-center justify-between">
                <div className="flex items-center gap-3.5 text-xs font-medium text-emerald-950/65">
                  <span className="flex items-center gap-1">
                    <BedDouble className="w-4 h-4 text-emerald-700" />
                    {item.beds}
                  </span>
                  <span className="flex items-center gap-1">
                    <Bath className="w-4 h-4 text-emerald-700" />
                    {item.baths}
                  </span>
                  <span className="flex items-center gap-1">
                    <Maximize className="w-3.5 h-3.5 text-emerald-700" />
                    {item.sqft} ft²
                  </span>
                </div>

                <span className="w-9 h-9 rounded-full bg-emerald-950 text-white flex items-center justify-center group-hover:bg-emerald-600 transition-colors">
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default CategoryRoomsGrid;