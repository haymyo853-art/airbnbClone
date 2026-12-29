import {
  Sparkles,
  CheckCircle2,
  KeyRound,
  MessageSquare,
  Map,
  Tag,
} from "lucide-react";

const LAUREL_URL =
  "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-GuestFavorite/original/059619e1-1751-42dd-84e4-50881483571a.png?im_w=120";

export interface ReviewCategoryScore {
  label: string;
  score: string;
  icon:
    | "cleanliness"
    | "accuracy"
    | "checkin"
    | "communication"
    | "location"
    | "value";
}

interface GuestFavoriteReviewsProps {
  rating: string | number;
  reviewCount?: number;
  subtitle?: string;
  overallBreakdown?: { star: number; percent: number }[];
  categories?: ReviewCategoryScore[];
}

const defaultBreakdown = [
  { star: 5, percent: 94 },
  { star: 4, percent: 5 },
  { star: 3, percent: 1 },
  { star: 2, percent: 0 },
  { star: 1, percent: 0 },
];

const defaultCategories: ReviewCategoryScore[] = [
  { label: "Cleanliness", score: "4.8", icon: "cleanliness" },
  { label: "Accuracy", score: "4.9", icon: "accuracy" },
  { label: "Check-in", score: "4.9", icon: "checkin" },
  { label: "Communication", score: "5.0", icon: "communication" },
  { label: "Location", score: "4.9", icon: "location" },
  { label: "Value", score: "5.0", icon: "value" },
];

const renderCategoryIcon = (icon: ReviewCategoryScore["icon"]) => {
  switch (icon) {
    case "cleanliness":
      return <Sparkles className="h-6 w-6 text-gray-800" strokeWidth={1.5} />;
    case "accuracy":
      return <CheckCircle2 className="h-6 w-6 text-gray-800" strokeWidth={1.5} />;
    case "checkin":
      return <KeyRound className="h-6 w-6 text-gray-800" strokeWidth={1.5} />;
    case "communication":
      return <MessageSquare className="h-6 w-6 text-gray-800" strokeWidth={1.5} />;
    case "location":
      return ;
    case "value":
      return <Tag className="h-6 w-6 text-gray-800" strokeWidth={1.5} />;
  }
};

const GuestFavoriteReviews = ({
  rating,
  reviewCount = 139,
  subtitle = "This home is in the top 10% of eligible listings based on ratings, reviews, and reliability",
  overallBreakdown = defaultBreakdown,
  categories = defaultCategories,
}: GuestFavoriteReviewsProps) => {
  return (
    <section
      aria-label={`Guest favorite rating ${rating} from ${reviewCount} reviews`}
      className="mx-auto w-full max-w-[1120px] border-t  px-4 sm:px-6 lg:px-10"
    >
      {/* 1. Hero Header (အပေါ်ပိုင်း အလယ်တည့်တည့်) */}
      <div className="mx-auto my-15 flex max-w-md flex-col items-center text-center">
        <div className="flex items-center justify-center gap-2 sm:gap-3">
          <img
            src={LAUREL_URL}
            alt=""
            aria-hidden="true"
            className="h-20 w-auto shrink-0 select-none object-contain sm:h-35"
          />
          <span className="text-[100px] font-medium leading-[100px] tracking-tight text-[rgb(34,34,34)] sm:text-[100px]">
            {rating}
          </span>
          <img
            src={LAUREL_URL}
            alt=""
            aria-hidden="true"
            className="h-20 w-auto shrink-0 -scale-x-100 select-none object-contain sm:h-35"
          />
        </div>

        <h2 className="mt-3 text-xl font-medium leading-[26px] text-[rgb(34,34,34)] sm:text-[22px]">
          Guest favorite
        </h2>
        <p className="mt-1 text-[18px] font-[400] leading-[24px] text-[rgb(108,108,108)]">
          {subtitle}
        </p>
      </div>

      {/* 2. Breakdown Row (အောက်ပိုင်း တစ်တန်းတည်း ဘေးချင်းယှဉ် 7 columns) */}
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-[1.35fr_repeat(6,minmax(0,1fr))] md:gap-0">
        {/* Overall rating bars */}
        <div className="border-gray-200 md:border-r md:pr-6">
          <div className="text-[12px] font-medium text-[rgb(34,34,34)] leading-[16px]">
            Overall rating
          </div>
          <div className="mt-2 ">
            {overallBreakdown.map(({ star, percent }) => (
              <div key={star} className="flex items-center text-xs">
                <span className="w-3 text-gray-700">{star}</span>
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-gray-200">
                  <div
                    className="h-full rounded-full bg-gray-900"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 6 Category scores */}
        {categories.map((cat, idx) => (
          <div
            key={cat.label}
            className={`flex min-w-0 flex-col justify-between border-gray-200 md:px-5 ${
              idx < categories.length - 1 ? "md:border-r" : ""
            }`}
          >
            <div>
              <div className="text-[12px] font-medium text-[rgb(34,34,34)] leading-[16px]">
                {cat.label}
              </div>
              <div className="mt-0.5 text-sm font-semibold text-gray-900">
                {cat.score}
              </div>
            </div>
            <div className="mt-2">{renderCategoryIcon(cat.icon)}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default GuestFavoriteReviews;