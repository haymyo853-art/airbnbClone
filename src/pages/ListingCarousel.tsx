import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  Star,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { hotelsQueryOptions } from "../services/hotel/queries";
import type { HotelApiItem } from "../services/hotel/schema";

interface ListingCarouselProps {
  heading?: string;
  subtitle?: string;
  skeletonCount?: number;
  onSeeAll?: () => void;
  onSelectItem?: (hotel: HotelApiItem) => void;
  onToggleFavoriteApi?: (id: string, nextFav: boolean) => Promise<void> | void;
}

const getImageUrl = (path: string) =>
  /^https?:\/\//i.test(path)
    ? path
    : `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

const ListingCardSkeleton = () => (
  <div className="min-w-0 snap-start animate-pulse">
    <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-2xl bg-gray-200" />
    <div className="mt-2.5 space-y-2">
      <div className="h-4 w-4/5 rounded-md bg-gray-200" />
      <div className="h-3.5 w-3/5 rounded-md bg-gray-200" />
    </div>
  </div>
);

const readFavoritesFromStorage = (key: string): Record<string, boolean> => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === "object"
      ? (parsed as Record<string, boolean>)
      : {};
  } catch {
    return {};
  }
};

const writeFavoritesToStorage = (
  key: string,
  map: Record<string, boolean>
) => {
  try {
    localStorage.setItem(key, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
};

const ListingCarousel = ({
  heading = "Hotel Lists",
  subtitle,
  skeletonCount = 6,
  onSeeAll,
  onSelectItem,
  onToggleFavoriteApi,
}: ListingCarouselProps) => {
  const { user, isAuthenticated, openAuthModal } = useAuth();
  const storageKey = `favorites_${user?.id ?? user?.email ?? "guest"}`;

  const {
    data: hotels = [],
    isLoading,
    isError,
  } = useQuery(hotelsQueryOptions);

  const scrollRef = useRef<HTMLDivElement>(null);
  const [favorites, setFavorites] = useState<Record<string, boolean>>(() =>
    readFavoritesFromStorage(storageKey)
  );
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    setFavorites(readFavoritesFromStorage(storageKey));
  }, [storageKey]);

  const applyFavorite = async (id: string) => {
    const currentHotel = hotels.find((h) => h.id === id);
    const currentFav = Boolean(favorites[id] ?? currentHotel?.isFavorite);
    const nextFav = !currentFav;

    const nextMap = { ...favorites, [id]: nextFav };
    setFavorites(nextMap);
    writeFavoritesToStorage(storageKey, nextMap);

    if (onToggleFavoriteApi) {
      try {
        await onToggleFavoriteApi(id, nextFav);
      } catch {
        const reverted = { ...nextMap, [id]: currentFav };
        setFavorites(reverted);
        writeFavoritesToStorage(storageKey, reverted);
      }
    }
  };

  const handleHeartClick = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      openAuthModal({
        mode: "login",
        onSuccess: () => {
          void applyFavorite(id);
        },
      });
      return;
    }
    void applyFavorite(id);
  };

  const updateScrollButtons = () => {
    const el = scrollRef.current;
    if (!el) return;

    const threshold = 2;
    setCanScrollLeft(el.scrollLeft > threshold);
    setCanScrollRight(
      el.scrollLeft + el.clientWidth < el.scrollWidth - threshold
    );
  };

  useEffect(() => {
    updateScrollButtons();

    const el = scrollRef.current;
    if (!el) return;

    el.addEventListener("scroll", updateScrollButtons, { passive: true });
    window.addEventListener("resize", updateScrollButtons);

    const observer = new ResizeObserver(updateScrollButtons);
    observer.observe(el);

    return () => {
      el.removeEventListener("scroll", updateScrollButtons);
      window.removeEventListener("resize", updateScrollButtons);
      observer.disconnect();
    };
  }, [hotels.length]);

  const scrollByCards = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const width = scrollRef.current.clientWidth;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -width : width,
      behavior: "smooth",
    });
  };

  const previewThumbs = hotels.slice(0, 3);

  return (
    <section className="w-full px-4 py-6 sm:px-6 md:px-8 lg:px-10 xl:px-14">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <a
            href="#"
            className="group inline-flex items-center gap-2 text-lg font-semibold leading-[24px] text-[rgb(34,34,34)] sm:text-[20px] lg:text-[22px]"
          >
            <span>{heading}</span>
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
          </a>
          {subtitle && (
            <p className="mt-0.5 text-xs text-gray-500 sm:text-sm">
              {subtitle}
            </p>
          )}
        </div>

        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <button
            type="button"
            aria-label={`Previous ${heading}`}
            disabled={!canScrollLeft}
            onClick={() => scrollByCards("left")}
            className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
              canScrollLeft
                ? "cursor-pointer border-gray-200 bg-gray-100 text-gray-800 hover:border-gray-400 hover:bg-gray-200"
                : "cursor-not-allowed border-gray-100 bg-gray-100/70 text-gray-300"
            }`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label={`Next ${heading}`}
            disabled={!canScrollRight}
            onClick={() => scrollByCards("right")}
            className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
              canScrollRight
                ? "cursor-pointer border-gray-200 bg-gray-100 text-gray-800 hover:border-gray-400 hover:bg-gray-200"
                : "cursor-not-allowed border-gray-100 bg-gray-100/70 text-gray-300"
            }`}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="paris-cols grid grid-flow-col gap-3.5 overflow-x-auto scroll-smooth pb-2 snap-x snap-mandatory [scrollbar-width:none] sm:gap-4 lg:gap-5 [&::-webkit-scrollbar]:hidden"
      >
        {isLoading ? (
          Array.from({ length: skeletonCount }).map((_, idx) => (
            <ListingCardSkeleton key={idx} />
          ))
        ) : isError ? (
          <div className="col-span-full py-6 text-sm text-[#E61E4D]">
            Hotels load လုပ်မရပါ။ `/hotels` API ကို စစ်ဆေးပါ။
          </div>
        ) : (
          <>
            {hotels.map((hotel) => {
              const isFav = Boolean(favorites[hotel.id] ?? hotel.isFavorite);
              const imageSrc = hotel.thumbnail || hotel.images?.[0] || "/Frame.svg";

              return (
                <article
                  key={hotel.id}
                  onClick={() => onSelectItem?.(hotel)}
                  className="group min-w-0 cursor-pointer snap-start"
                >
                  <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-2xl bg-gray-100">
                    <img
                      src={getImageUrl(imageSrc)}
                      alt={hotel.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />

                    {hotel.isGuestFavorite && (
                      <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-gray-900 shadow-sm">
                        Guest favorite
                      </span>
                    )}

                    <button
                      type="button"
                      aria-label={`Save ${hotel.title}`}
                      onClick={(e) => handleHeartClick(e, hotel.id)}
                      className="absolute right-3 top-3 cursor-pointer text-white drop-shadow transition-transform active:scale-90"
                    >
                      <Heart
                        className={`h-6 w-6 ${
                          isFav
                            ? "fill-[#FF385C] text-[#FF385C]"
                            : "fill-black/45 text-white"
                        }`}
                        strokeWidth={2}
                      />
                    </button>
                  </div>

                  <div className="mt-2.5 space-y-0.5 text-xs sm:text-[13px] lg:text-sm">
                    <h3 className="line-clamp-2 font-semibold leading-snug text-gray-900">
                      {hotel.title}
                    </h3>
                    <div className="flex items-center gap-1.5 text-[12px] font-[400] leading-[16px] text-[rgb(108,108,108)]">
                      <span>${hotel.price.toLocaleString()} for 1 night</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-0.5 text-gray-700">
                        <Star className="h-3.5 w-3.5 fill-current" />
                        {hotel.rating}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}

            <button
              type="button"
              onClick={onSeeAll}
              className="group flex aspect-[4/3.6] min-w-0 cursor-pointer snap-start flex-col items-center justify-center rounded-2xl border border-gray-200 bg-gray-50/70 transition-colors hover:bg-gray-100/80"
            >
              <div className="relative mb-3 flex h-20 w-28 items-center justify-center">
                {previewThumbs[0] && (
                  <img
                    src={getImageUrl(
                      previewThumbs[0].thumbnail ||
                        previewThumbs[0].images?.[0] ||
                        "/Frame.svg"
                    )}
                    alt=""
                    className="h-14 w-14 -translate-x-5 translate-y-1 -rotate-12 rounded-xl border-2 border-white object-cover shadow"
                  />
                )}
                {previewThumbs[2] && (
                  <img
                    src={getImageUrl(
                      previewThumbs[2].thumbnail ||
                        previewThumbs[2].images?.[0] ||
                        "/Frame.svg"
                    )}
                    alt=""
                    className="h-14 w-14 translate-x-5 translate-y-1 rotate-12 rounded-xl border-2 border-white object-cover shadow"
                  />
                )}
                {previewThumbs[1] && (
                  <img
                    src={getImageUrl(
                      previewThumbs[1].thumbnail ||
                        previewThumbs[1].images?.[0] ||
                        "/Frame.svg"
                    )}
                    alt=""
                    className="absolute z-10 h-16 w-16 rounded-xl border-2 border-white object-cover shadow-md"
                  />
                )}
              </div>
              <span className="text-sm font-semibold text-gray-900">
                See all
              </span>
            </button>
          </>
        )}
      </div>
    </section>
  );
};

export default ListingCarousel;