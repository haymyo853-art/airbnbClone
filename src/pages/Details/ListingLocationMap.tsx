import { useEffect, useMemo, useState } from "react";
import {
  Home,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  Search,
  X,
} from "lucide-react";
import type { ListingItem } from "../../types/ListingType";

interface ListingLocationMapProps {
  selectedItem: ListingItem;
  note?: string;
}

const CITY_INFO: Record<string, { fullLabel: string; querySuffix: string }> = {
  bangkok: {
    fullLabel: "Krung Thep Maha Nakhon, Thailand",
    querySuffix: "Bangkok, Thailand",
  },
  chiangmai: {
    fullLabel: "Chang Wat Chiang Mai, Thailand",
    querySuffix: "Chiang Mai, Thailand",
  },
  pattaya: {
    fullLabel: "Bang Lamung District, Chon Buri, Thailand",
    querySuffix: "Pattaya, Thailand",
  },
  paris: {
    fullLabel: "Île-de-France, France",
    querySuffix: "Paris, France",
  },
  manila: {
    fullLabel: "Metro Manila, Philippines",
    querySuffix: "Manila, Philippines",
  },
  montreal: {
    fullLabel: "Quebec, Canada",
    querySuffix: "Montreal, Canada",
  },
  sydney: {
    fullLabel: "New South Wales, Australia",
    querySuffix: "Sydney, Australia",
  },
  tokyo: {
    fullLabel: "Tokyo, Japan",
    querySuffix: "Tokyo, Japan",
  },
};

const PARIS_IDS = new Set([
  "staycity-la-defense",
  "hotel-acadia",
  "hotel-apollinaire",
  "bb-malakoff",
  "atelier-montparnasse",
  "hotel-madeleine",
  "hotel-lorette",
  "hotel-astotel",
]);

const getCityKey = (id: string): keyof typeof CITY_INFO => {
  const normalizedId = id.toLowerCase();
  if (PARIS_IDS.has(normalizedId)) return "paris";

  const idPrefix = normalizedId.split("-")[0] ?? "";
  if (idPrefix in CITY_INFO) {
    return idPrefix as keyof typeof CITY_INFO;
  }

  return "bangkok";
};

export const ListingLocationMap = ({
  selectedItem,
  note = "Exact location will be provided after booking.",
}: ListingLocationMapProps) => {
  const { resolvedLabel, resolvedQuery } = useMemo(() => {
    const cityKey = getCityKey(selectedItem.id);
    const city = CITY_INFO[cityKey];

    const label = selectedItem.locationLabel?.trim() || city.fullLabel;
    const query =
      cityKey === "paris"
        ? `${selectedItem.id.replace(/-/g, " ")}, ${city.querySuffix}`
        : city.querySuffix;

    return { resolvedLabel: label, resolvedQuery: query };
  }, [selectedItem.id, selectedItem.locationLabel]);

  const [searchText, setSearchText] = useState("");
  const [activeQuery, setActiveQuery] = useState(resolvedQuery);
  const [zoom, setZoom] = useState(14);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    setActiveQuery(resolvedQuery);
    setSearchText("");
    setZoom(14);
  }, [resolvedQuery]);

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    activeQuery
  )}&z=${zoom}&output=embed`;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchText.trim();
    setActiveQuery(
      trimmed ? `${trimmed} near ${resolvedQuery}` : resolvedQuery
    );
  };

  const handleClear = () => {
    setSearchText("");
    setActiveQuery(resolvedQuery);
  };

  return (
    <section
      id="location"
      aria-label="Where you'll be"
      className="  pt-12"
    >
      <h2 className="text-[22px] font-medium leading-[26px] text-[rgb(34,34,34)]">
        Where you&apos;ll be
      </h2>
      <p className="mt-6 text-[16px] font-[400] leading-[20px] text-[rgb(34,34,34)]">
        {resolvedLabel}
      </p>

      <div
        className={`relative mt-6 overflow-hidden rounded-2xl border border-gray-200 bg-[#e5e3df] transition-[height] duration-300 ${
          isExpanded ? "h-[600px]" : "h-[460px] sm:h-[490px]"
        }`}
      >
        <iframe
          key={mapSrc}
          title={`Map of ${resolvedLabel}`}
          src={mapSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
        />

        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="flex h-48 w-48 items-center justify-center rounded-full border border-[#222222]/20 bg-[#222222]/15 sm:h-52 sm:w-52">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#222222] text-white shadow-lg ring-4 ring-white/80">
              <Home className="h-5 w-5" />
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSearchSubmit}
          className="absolute left-4 top-4 z-10 w-64 sm:w-72"
        >
          <div className="flex items-center gap-2.5 rounded-full bg-white px-4 py-3 shadow-[0_4px_16px_rgba(0,0,0,0.14)] ring-1 ring-black/5 focus-within:ring-[#222222]">
            <Search
              className="h-4 w-4 shrink-0 text-[#222222]"
              strokeWidth={2.2}
            />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Explore dining"
              aria-label="Explore dining"
              className="w-full bg-transparent text-[14px] text-[#222222] placeholder-[#6c6c6c] focus:outline-none"
            />
            {searchText && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={handleClear}
                className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-gray-200 text-[#222222] hover:bg-gray-300"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
        </form>

        <div className="absolute right-4 top-4 z-10 flex flex-col gap-2.5">
          <button
            type="button"
            aria-label={isExpanded ? "Exit full screen map" : "Expand map"}
            onClick={() => setIsExpanded((v) => !v)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-white text-[#222222] shadow-[0_2px_10px_rgba(0,0,0,0.14)] hover:bg-gray-50"
          >
            {isExpanded ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </button>

          <div className="flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_2px_10px_rgba(0,0,0,0.14)]">
            <button
              type="button"
              aria-label="Zoom in"
              onClick={() => setZoom((z) => Math.min(18, z + 1))}
              className="flex h-10 w-10 cursor-pointer items-center justify-center border-b border-gray-200 text-[#222222] hover:bg-gray-50"
            >
              <Plus className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Zoom out"
              onClick={() => setZoom((z) => Math.max(10, z - 1))}
              className="flex h-10 w-10 cursor-pointer items-center justify-center text-[#222222] hover:bg-gray-50"
            >
              <Minus className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <p className="mt-5 text-[16px]  font-[400] leading-5 text-[rgb(34,34,34)]">{note}</p>
    </section>
  );
};

export default ListingLocationMap;