import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import ListingCarousel from "./ListingCarousel";
import ListingDetail from "./Details/ListingDetail";
import { hotelsQueryOptions } from "../services/hotel/queries";
import type { HotelApiItem } from "../services/hotel/schema";

const getListingIdFromUrl = () => {
  const params = new URLSearchParams(window.location.search);
  return params.get("listing");
};

const findHotelById = (hotels: HotelApiItem[], id: string | null) => {
  if (!id) return null;
  return hotels.find((hotel) => String(hotel.id) === id) ?? null;
};

function App() {
  const { data: hotels = [] } = useQuery(hotelsQueryOptions);
  const [selectedId, setSelectedId] = useState<string | null>(() =>
    getListingIdFromUrl()
  );

  useEffect(() => {
    const onPopState = () => {
      setSelectedId(getListingIdFromUrl());
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const selectedHotel = findHotelById(hotels, selectedId);

  const handleSelectHotel = (hotel: HotelApiItem | null) => {
    const nextId = hotel ? String(hotel.id) : null;
    setSelectedId(nextId);

    const url = new URL(window.location.href);
    if (nextId) {
      url.searchParams.set("listing", nextId);
    } else {
      url.searchParams.delete("listing");
    }

    window.history.pushState({}, "", url.toString());
  };

  if (selectedHotel) {
    return (
      <ListingDetail
        item={selectedHotel as never}
        onBack={() => handleSelectHotel(null)}
      />
    );
  }

  return (
    <main>
      <ListingCarousel
        heading="Hotel Lists"
        skeletonCount={6}
        onSelectItem={(hotel) => handleSelectHotel(hotel)}
      />
    </main>
  );
}

export default App; 