import { useEffect, useState } from "react";
import ListingCarousel from "./ListingCarousel";
import { parisHotels } from "../types/HotelType";
import { pattayaHomes } from "../types/PattayaType";
import { bangkokHomes } from "../types/BangkokType";
import { manilaHomes } from "../types/ManilaType";
import { chiangMaiStays } from "../types/ChiangMaiType";
import { tokyoHomes } from "../types/TokyoType";
import { montrealStays } from "../types/MontrealType";
import { sydneyHomes } from "../types/SydneyType";
import ListingDetail from "./Details/ListingDetail";
import type { ListingItem } from "../types/ListingType";

const sections = [
  {
    heading: "Great hotels in Paris",
    subtitle: "Plus, get Airbnb credit when you stay at a featured hotel.",
    items: parisHotels,
    onSeeAll: () => console.log("See all Paris"),
  },
  {
    heading: "Places to stay in Pattaya",
    items: pattayaHomes,
    onSeeAll: () => console.log("See all Pattaya"),
  },
  {
    heading: "Popular homes in Bangkok",
    items: bangkokHomes,
    onSeeAll: () => console.log("See all Bangkok"),
  },
  {
    heading: "Popular homes in Manila",
    items: manilaHomes,
    onSeeAll: () => console.log("See all Manila"),
  },
  {
    heading: "Stay in Chiang Mai",
    items: chiangMaiStays,
    onSeeAll: () => console.log("See all Chiang Mai"),
  },
  {
    heading: "Homes in Tokyo",
    items: tokyoHomes,
    onSeeAll: () => console.log("See all Tokyo"),
  },
  {
    heading: "Stay in Downtown Montreal",
    items: montrealStays,
    onSeeAll: () => console.log("See all Montreal"),
  },
  {
    heading: "Check out homes in Sydney",
    items: sydneyHomes,
    onSeeAll: () => console.log("See all Sydney"),
  },
];

const allItems: ListingItem[] = sections.flatMap((section) => section.items);

const getListingIdFromUrl = () => {
  const params = new URLSearchParams(window.location.search);
  return params.get("listing");
};

const findListingById = (id: string | null) => {
  if (!id) return null;
  return allItems.find((item) => String(item.id) === id) ?? null;
};

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState<ListingItem | null>(() =>
    findListingById(getListingIdFromUrl())
  );

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 800);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setSelectedItem(findListingById(getListingIdFromUrl()));
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const handleSelectItem = (item: ListingItem | null) => {
    setSelectedItem(item);
    const url = new URL(window.location.href);

    if (item) {
      url.searchParams.set("listing", String(item.id));
    } else {
      url.searchParams.delete("listing");
    }

    window.history.pushState({}, "", url.toString());
  };

  if (selectedItem) {
    return (
      <ListingDetail
        item={selectedItem}
        onBack={() => handleSelectItem(null)}
      />
    );
  }

  return (
    <main>
      {sections.map((section) => (
        <ListingCarousel
          key={section.heading}
          heading={section.heading}
          subtitle={section.subtitle}
          items={section.items}
          isLoading={isLoading}
          skeletonCount={6}
          onSeeAll={section.onSeeAll}
          onSelectItem={(item) => handleSelectItem(item)}
        />
      ))}
    </main>
  );
}

export default App;