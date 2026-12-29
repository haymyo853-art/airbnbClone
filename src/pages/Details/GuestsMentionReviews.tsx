import { useMemo, useRef, useState ,useEffect} from "react";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Navigation,
  Gift,
  Sparkles,
  Footprints,
  Bath,
  Armchair,
  WashingMachine,
  Sofa,
  Tag,
  Star,
  X,
} from "lucide-react";

export interface MentionTopic {
  id: string;
  label: string;
  count: number;
  icon:
    | "nearby"
    | "location"
    | "hospitality"
    | "cleanliness"
    | "walkability"
    | "bathroom"
    | "indoor"
    | "laundry"
    | "comfort"
    | "value";
}

export interface GuestReviewItem {
  id: string;
  author: string;
  tenure: string;
  avatar: string;
  rating: number;
  dateLabel: string;
  tripType?: string;
  comment: string;
  fullComment?: string;
  tags?: string[];
}

interface GuestsMentionReviewsProps {
  totalReviews?: number;
  topics?: MentionTopic[];
  reviews?: GuestReviewItem[];
  onHowReviewsWork?: () => void;
}

const DEFAULT_TOPICS: MentionTopic[] = [
  { id: "nearby", label: "Nearby", count: 23, icon: "nearby" },
  { id: "location", label: "Location", count: 28, icon: "location" },
  { id: "hospitality", label: "Hospitality", count: 40, icon: "hospitality" },
  { id: "cleanliness", label: "Cleanliness", count: 23, icon: "cleanliness" },
  { id: "walkability", label: "Walkability", count: 15, icon: "walkability" },
  { id: "bathroom", label: "Bathroom", count: 19, icon: "bathroom" },
  { id: "indoor", label: "Indoor spaces", count: 19, icon: "indoor" },
  { id: "laundry", label: "Laundry", count: 5, icon: "laundry" },
  { id: "comfort", label: "Comfort", count: 11, icon: "comfort" },
  { id: "value", label: "Value", count: 10, icon: "value" },
];

const DEFAULT_REVIEWS: GuestReviewItem[] = [
  {
    id: "r1",
    author: "Nathamon Wiratchakul",
    tenure: "5 years on Airbnb",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&q=80",
    rating: 5,
    dateLabel: "1 week ago",
    comment:
      "We had a wonderful stay! Everything went smoothly, and the host was very helpful and responsive. Overall, a great experience. Highly recommended, and we would definitely ...",
    fullComment:
      "We had a wonderful stay! Everything went smoothly, and the host was very helpful and responsive. Overall, a great experience. Highly recommended, and we would definitely book again on our next trip.",
    tags: ["hospitality", "cleanliness", "comfort"],
  },
  {
    id: "r2",
    author: "Anj",
    tenure: "11 years on Airbnb",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&q=80",
    rating: 5,
    dateLabel: "November 2026",
    comment:
      "Fantastic stay in Chiang Mai! The accommodation was spotless, well-maintained, and located in a great spot close to local sights and food. Smooth check-in and very ...",
    fullComment:
      "Fantastic stay in Chiang Mai! The accommodation was spotless, well-maintained, and located in a great spot close to local sights and food. Smooth check-in and very clear instructions throughout.",
    tags: ["location", "cleanliness", "nearby", "comfort"],
  },
  {
    id: "r3",
    author: "Ishaq",
    tenure: "Washington, District of Columbia",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80",
    rating: 5,
    dateLabel: "3 weeks ago",
    tripType: "Group trip",
    comment:
      "Great place, especially for larger groups. Plenty of beds and bathrooms for everyone. Located close to markets, restaurants and tour operators. The hosts were very ...",
    fullComment:
      "Great place, especially for larger groups. Plenty of beds and bathrooms for everyone. Located close to markets, restaurants and tour operators. The hosts were very accommodating and quick to reply.",
    tags: ["bathroom", "indoor", "walkability", "value"],
  },
  {
    id: "r4",
    author: "Kath",
    tenure: "8 years on Airbnb",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80",
    rating: 5,
    dateLabel: "November 2026",
    comment:
      "Everyone was surprised how huge and clean the space is. Lily is so accommodating with our request and needs. Will definitely stay here again if ever we'll visit chiang mai again",
    tags: ["indoor", "cleanliness", "hospitality", "comfort"],
  },
  {
    id: "r5",
    author: "建民",
    tenure: "8 years on Airbnb",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80",
    rating: 5,
    dateLabel: "November 2026",
    comment:
      "Ten of us stayed. The accommodation was clean and well-equipped. It was worth it. This was my first time booking a homestay in Thailand. The Host was friendly, professional an...",
    fullComment:
      "Ten of us stayed. The accommodation was clean and well-equipped. It was worth it. This was my first time booking a homestay in Thailand. The Host was friendly, professional and helpful from day one.",
    tags: ["hospitality", "bathroom", "laundry", "value"],
  },
  {
    id: "r6",
    author: "Chen",
    tenure: "9 years on Airbnb",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&q=80",
    rating: 5,
    dateLabel: "2 weeks ago",
    comment:
      "We have a great and enjoyable stay here. Lily is friend and responsive. The property is located nearby Anusarn market, a happening place with variety of food, shopoing for hand cra...",
    fullComment:
      "We have a great and enjoyable stay here. Lily is friend and responsive. The property is located nearby Anusarn market, a happening place with variety of food, shopping for hand crafts and night life.",
    tags: ["nearby", "location", "walkability", "laundry", "value"],
  },
];

const renderTopicIcon = (icon: MentionTopic["icon"]) => {
  switch (icon) {
    case "nearby":
      return <MapPin className="h-4 w-4 text-rose-500" />;
    case "location":
      return <Navigation className="h-4 w-4 text-pink-500" />;
    case "hospitality":
      return <Gift className="h-4 w-4 text-amber-600" />;
    case "cleanliness":
      return <Sparkles className="h-4 w-4 text-sky-600" />;
    case "walkability":
      return <Footprints className="h-4 w-4 text-emerald-600" />;
    case "bathroom":
      return <Bath className="h-4 w-4 text-slate-600" />;
    case "indoor":
      return <Armchair className="h-4 w-4 text-amber-700" />;
    case "laundry":
      return <WashingMachine className="h-4 w-4 text-slate-600" />;
    case "comfort":
      return <Sofa className="h-4 w-4 text-sky-600" />;
    case "value":
      return <Tag className="h-4 w-4 text-amber-600" />;
  }
};

const GuestsMentionReviews = ({
  totalReviews = 78,
  topics = DEFAULT_TOPICS,
  reviews = DEFAULT_REVIEWS,
  onHowReviewsWork,
}: GuestsMentionReviewsProps) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [showAllModal, setShowAllModal] = useState(false);

 const updateScrollButtons = () => {
  const el = scrollRef.current;
  if (!el) return;

  const remainingRight = el.scrollWidth - el.clientWidth - el.scrollLeft;

  setCanScrollLeft(el.scrollLeft > 0);
  setCanScrollRight(remainingRight > 1);
};

  const filteredReviews = useMemo(() => {
    if (!selectedTopic) return reviews;
    const matched = reviews.filter((r) => r.tags?.includes(selectedTopic));
    return matched.length > 0 ? matched : reviews;
  }, [reviews, selectedTopic]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleScrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -260, behavior: "smooth" });
  };

  const handleScrollRight = () => {
    scrollRef.current?.scrollBy({ left: 260, behavior: "smooth" });
  };

  useEffect(() => {
    updateScrollButtons();
    const el = scrollRef.current;
    if (!el) return;

    const handleScroll = () => updateScrollButtons();
    el.addEventListener("scroll", handleScroll, { passive: true });

    const resizeObserver = new ResizeObserver(updateScrollButtons);
    resizeObserver.observe(el);

    return () => {
      el.removeEventListener("scroll", handleScroll);
      resizeObserver.disconnect();
    };
  }, [topics.length]);

  return (
    <section className="mx-auto w-full max-w-[1120px] border-b border-gray-200 px-4 py-12 sm:px-6 lg:px-10">
      <h2 className="text-[18px] leading-[24px] font-semibold  text-[rgb(34,34,34)] ">Guests mention</h2>

      {/* Horizontal topic pills */}
      <div className="relative mt-5 flex items-center">
        {canScrollLeft && (
        <button
          type="button"
          aria-label="Scroll topics left"
          onClick={handleScrollLeft}
          className="absolute left-0 z-10 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white text-gray-800 shadow-sm hover:bg-gray-50"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        )}

        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto px-10 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {topics.map((topic) => {
            const isActive = selectedTopic === topic.id;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() =>
                  setSelectedTopic((prev) =>
                    prev === topic.id ? null : topic.id
                  )
                }
                className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-[10px] border px-5 py-4 text-sm transition-colors ${
                  isActive
                    ? "border-gray-900 bg-gray-100 font-semibold text-gray-900"
                    : "border-gray-200 bg-white text-gray-800 hover:border-gray-400"
                }`}
              >
                {renderTopicIcon(topic.icon)}
                <span className="text-[14px] font-medium leading-[18px] text-[rgb(34,34,34)] ">{topic.label}</span>
                <span className="text-gray-500">{topic.count}</span>
              </button>
            );
          })}
        </div>

        {canScrollRight && (<button
          type="button"
          aria-label="Scroll topics right"
          onClick={handleScrollRight}
          className="absolute right-0 z-10 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white text-gray-800 shadow-sm hover:bg-gray-50"
        >
          <ChevronRight className="h-4 w-4" />
        </button>)}
      </div>

      {/* 2-Column Reviews Grid */}
      <div className="mt-8 grid grid-cols-1 gap-x-16 gap-y-10 md:grid-cols-2">
        {filteredReviews.map((review) => {
          const isExpanded = Boolean(expandedIds[review.id]);
          const hasMore = Boolean(review.fullComment);

          return (
            <article key={review.id} className="min-w-0">
              <div className="flex items-center gap-3.5">
                <img
                  src={review.avatar}
                  alt={review.author}
                  className="h-12 w-12 shrink-0 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <h3 className="truncate text-[14px] font-medium leading-[18px] text-[rgb(34,34,34)]">
                    {review.author}
                  </h3>
                  <p className="truncate text-[14px] font-[400] leading-[18px] text-[rgb(108,108,108)]">
                    {review.tenure}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-1.5 text-xs text-gray-700">
                <div className="flex items-center text-gray-900">
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-3 w-3 fill-current" />
                  ))}
                </div>
                <span className="text-gray-400">·</span>
                <span className="text-[14px] font-[400] leading-[18px] text-[rgb(108,108,108)]">{review.dateLabel}</span>
                {review.tripType && (
                  <>
                    <span className="text-gray-400">·</span>
                    <span className="text-[14px] font-[400] leading-[18px] text-[rgb(108,108,108)]">{review.tripType}</span>
                  </>
                )}
              </div>

              <p className="mt-2.5 text-[16px] font-[400] leading-[24px] text-[rgb(34,34,34)]">
                {isExpanded && review.fullComment
                  ? review.fullComment
                  : review.comment}
              </p>

              {hasMore && (
                <button
                  type="button"
                  onClick={() => toggleExpand(review.id)}
                  className="mt-2 cursor-pointer text-[16px]  leading-[24px] font-medium text-[rgb(34,34,34)] underline underline-offset-2 hover:text-black"
                >
                  {isExpanded ? "Show less" : "Show more"}
                </button>
              )}
            </article>
          );
        })}
      </div>

      {/* Footer Actions */}
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => setShowAllModal(true)}
          className="cursor-pointer rounded-xl bg-gray-100 px-6 py-3 leading-[20px] text-[16px] font-medium text-[rgb(34,34,34)] transition-colors hover:bg-gray-200"
        >
          Show all {totalReviews} reviews
        </button>

        <button
          type="button"
          onClick={onHowReviewsWork}
          className="cursor-pointer text-[12px] font-[400] leading-[16px] text-[rgb(108,108,108)] underline underline-offset-4 hover:text-gray-900"
        >
          How reviews work
        </button>
      </div>

      {/* All Reviews Modal */}
      {showAllModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[82vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between border-b border-gray-200 pb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                {totalReviews} reviews
              </h3>
              <button
                type="button"
                aria-label="Close reviews modal"
                onClick={() => setShowAllModal(false)}
                className="cursor-pointer rounded-full p-1.5 text-gray-700 hover:bg-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="border-b border-gray-100 pb-5 last:border-b-0"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={review.avatar}
                      alt={review.author}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div>
                      <div className="text-sm font-semibold text-gray-900">
                        {review.author}
                      </div>
                      <div className="text-xs text-gray-500">
                        {review.dateLabel}
                      </div>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-gray-800">
                    {review.fullComment ?? review.comment}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default GuestsMentionReviews;