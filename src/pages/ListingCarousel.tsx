import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  Star,
} from "lucide-react";
import type { ListingItem } from "../types/ListingType";

interface ListingCarouselProps {
  heading: string;
  subtitle?: string;
  items: ListingItem[];
  isLoading?:boolean;
  skeletonCount?:number;
  onSeeAll?: () => void;
  onSelectItem?:(item:ListingItem)=>void;
}

const getImageUrl = (path: string) =>
  /^https?:\/\//i.test(path)
    ? path
    : `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
const ListingCardSkeleton=()=>(
    <div className="snap-start min-w-0 animate-pulse">
      <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-2xl bg-gray-200">
      <div className="mt-2.5 space-y-2">
        <div className="w-4/5 h-4 rounded-md bg-gray-200"></div>
        <div className="h-3.5 w-3/5 rounded-md bg-gray-200"></div>

      </div>
      </div>

    </div>
  )

const ListingCarousel = ({
  heading,
  subtitle,
  items,
  isLoading=false,
  skeletonCount=6,
  onSeeAll,
  onSelectItem,
}: ListingCarouselProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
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
  }, [items.length]);

  const scrollByCards = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const width = scrollRef.current.clientWidth;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -width : width,
      behavior: "smooth",
    });
  };

  const previewThumbs = items.slice(0, 3);
  

  return (
    <section className="w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14 py-6">
      {/* Header */}
      <div className="flex items-end justify-between gap-4 mb-4">
        <div>
          <a
            href="#"
            className="group inline-flex items-center gap-2 text-lg sm:text-[20px] leading-[24px] lg:text-[22px] font-semibold text-[rgb(34,34,34)]"
          >
            <span>{heading}</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" />
          </a>
          {subtitle && (
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">{subtitle}</p>
          )}
        </div>

        {/* Prev / Next */}
        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <button
            type="button"
            aria-label={`Previous ${heading}`}
            disabled={!canScrollLeft}
            onClick={() => scrollByCards("left")}
            className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
              canScrollLeft
                ? "border-gray-200 bg-gray-100 text-gray-800 hover:border-gray-400 hover:bg-gray-200 cursor-pointer"
                : "border-gray-100 bg-gray-100/70 text-gray-300 cursor-not-allowed"
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label={`Next ${heading}`}
            disabled={!canScrollRight}
            onClick={() => scrollByCards("right")}
            className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
              canScrollRight
                ? "border-gray-200 bg-gray-100 text-gray-800 hover:border-gray-400 hover:bg-gray-200 cursor-pointer"
                : "border-gray-100 bg-gray-100/70 text-gray-300 cursor-not-allowed"
            }`}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Cards */}
      <div
        ref={scrollRef}
        className="paris-cols grid grid-flow-col gap-3.5 sm:gap-4 lg:gap-5 overflow-x-auto pb-2 scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {isLoading ?
         ( Array.from({length:skeletonCount}).map((_,idx)=>(
          <ListingCardSkeleton key={idx}/>
         )) ):
         (
          <>
        {items.map((item) => {
          const isFav = Boolean(favorites[item.id] ?? item.isFavorite);

          return (
            <article key={item.id} onClick={()=> onSelectItem?.(item)} className="group snap-start min-w-0">
              <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-2xl bg-gray-100">
                <img
                  src={getImageUrl(item.image)}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                {item.isGuestFavorite && (
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-gray-900 shadow-sm">
                    Guest favorite
                  </span>
                )}

                <button
                  type="button"
                  aria-label={`Save ${item.title}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(item.id)}}
                  className="absolute top-3 right-3 text-white drop-shadow cursor-pointer transition-transform active:scale-90"
                >
                  <Heart
                    className={`w-6 h-6 ${
                      isFav
                        ? "fill-[#FF385C] text-[#FF385C]"
                        : "fill-black/45 text-white"
                    }`}
                    strokeWidth={2}
                  />
                </button>
              </div>

              <div className="mt-2.5 space-y-0.5 text-xs sm:text-[13px] lg:text-sm">
                <h3 className="font-semibold text-gray-900 line-clamp-2 leading-snug">
                  {item.title}
                </h3>
                <div className="flex items-center text-[12px] font-[400] leading-[16px] gap-1.5 text-[rgb(108,108,108)]">
                  <span>
                    ${item.pricePerStay.toLocaleString()} for {item.nights}{" "}
                    nights
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-0.5 text-gray-700">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    {item.rating}
                  </span>
                </div>
              </div>
            </article>
          );
        })}

        {/* See all */}
        <button
          type="button"
          onClick={onSeeAll}
          className="group snap-start min-w-0 flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-gray-50/70 hover:bg-gray-100/80 transition-colors cursor-pointer aspect-[4/3.6]"
        >
          <div className="relative h-20 w-28 flex items-center justify-center mb-3">
            {previewThumbs[0] && (
              <img
                src={getImageUrl(previewThumbs[0].image)}
                alt=""
                className="w-14 h-14 rounded-xl object-cover border-2 border-white shadow -rotate-12 -translate-x-5 translate-y-1"
              />
            )}
            {previewThumbs[2] && (
              <img
                src={getImageUrl(previewThumbs[2].image)}
                alt=""
                className="w-14 h-14 rounded-xl object-cover border-2 border-white shadow rotate-12 translate-x-5 translate-y-1"
              />
            )}
            {previewThumbs[1] && (
              <img
                src={getImageUrl(previewThumbs[1].image)}
                alt=""
                className="absolute w-16 h-16 rounded-xl object-cover border-2 border-white shadow-md z-10"
              />
            )}
          </div>
          <span className="text-sm font-semibold text-gray-900">See all</span>
        </button>
        </>
      )}
      </div>
    </section>
  );
};

export default ListingCarousel;