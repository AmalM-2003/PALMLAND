import LISTINGS from "../../data/homeListing";
import PROPERTY_STANDARD from "../../data/propertyStandard";

const RoomRatesSection = () => {
  return (
    <section
      id="rates"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-8 sm:pb-10"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-600">
            {PROPERTY_STANDARD.area} · {LISTINGS.length} Identical Units
          </p>
          <h2 className="mt-1.5 text-3xl sm:text-4xl font-bold tracking-tight text-emerald-950">
            One rate, every{" "}
            <span className="font-serif italic font-normal text-emerald-600">
              comfort
            </span>
          </h2>
          <p className="mt-2 text-sm text-emerald-950/60 max-w-md">
            Every room shares the same layout, amenities, and transparent
            pricing—pick your stay duration below.
          </p>
        </div>

        <div className="inline-flex items-stretch divide-x divide-white/15 rounded-[1.5rem] bg-emerald-950 text-white shadow-[0_14px_34px_rgba(6,78,59,0.16)] self-start lg:self-auto">
          <div className="px-5 sm:px-6 py-3.5">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-emerald-400">
              Monthly Room
            </p>
            <p className="mt-0.5 text-xl sm:text-2xl font-bold tracking-tight">
              {PROPERTY_STANDARD.monthlyRate}
              <span className="text-xs font-normal text-emerald-100/60">
                {" "}
                /mo
              </span>
            </p>
          </div>
          <div className="px-5 sm:px-6 py-3.5">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-emerald-400">
              Daily House Room
            </p>
            <p className="mt-0.5 text-xl sm:text-2xl font-bold tracking-tight">
              {PROPERTY_STANDARD.dailyRate}
              <span className="text-xs font-normal text-emerald-100/60">
                {" "}
                /day
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="mt-7 py-4 border-y border-emerald-950/10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-3 gap-x-4">
        {PROPERTY_STANDARD.features.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-emerald-950/80"
          >
            <span className="w-7 h-7 rounded-full bg-emerald-100/80 text-emerald-700 flex items-center justify-center shrink-0">
              <Icon className="w-3.5 h-3.5" />
            </span>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RoomRatesSection;