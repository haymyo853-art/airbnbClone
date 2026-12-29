import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Languages,
  Share,
  Heart,
  LayoutGrid,
  Tag,
  Star,
  MapPin,
  Waves,
  Trophy,
  MessageSquare,
  Award,
  Info,
  Flag,
  UtensilsCrossed,
  Wifi,
  Laptop,
  Car,
  Tv,
  WashingMachine,
  Snowflake,
  AlarmSmoke,
  ChevronLeft,
  ChevronRight,
  Keyboard,
  X,
} from "lucide-react";
import type { ListingItem } from "../../types/ListingType";
import GuestFavoriteReviews from "./GuestFavoriteReviews";
import GuestsMentionReviews from "./GuestsMentionReviews";
import MeetYourHost from "./MeetYourHost";
import { ListingLocationMap } from "./ListingLocationMap";
import ThingsToKnow from "./ThingsToKnow";



interface ListingDetailProps {
  item: ListingItem;
  onBack: () => void;
}

const LAUREL_LEFT_URL =
  "https://a0.muscache.com/airbnb/static/packages/assets/frontend/pdp-shared/components/LaurelItem/ic-system-gf-gold-left-laurel-32-3x.d074c7557225d2a0f3f1289a3dde7a7d.png?im_w=120";

const HOST = {
  name: "Lily",
  avatarUrl:
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
  isSuperhost: true,
  reviewsCount: 786,
  rating: 4.9,
  yearsHosting: 7,
};

const amenitiesList = [
  { label: "Kitchen", icon: UtensilsCrossed, available: true },
  { label: "Wifi", icon: Wifi, available: true },
  { label: "Dedicated workspace", icon: Laptop, available: true },
  { label: "Free parking on premises", icon: Car, available: true },
  {
    label: "Private pool - available all year, open 24 hours",
    icon: Waves,
    available: true,
  },
  { label: "TV", icon: Tv, available: true },
  { label: "Washer", icon: WashingMachine, available: true },
  { label: "Air conditioning", icon: Snowflake, available: true },
  { label: "Carbon monoxide alarm", icon: AlarmSmoke, available: false },
  { label: "Smoke alarm", icon: AlarmSmoke, available: false },
];

const extraAmenities = [
  "Outdoor dining area",
  "BBQ grill",
  "Hair dryer",
  "Hot water",
  "Bed linens",
  "Extra pillows and blankets",
  "Security cameras on property",
  "Self check-in",
];

const WEEK_DAYS = ["S", "M", "T", "W", "T", "F", "S"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const toDateKey = (year: number, month: number, day: number) =>
  `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

const formatDisplayDate = (date: Date) =>
  `${SHORT_MONTHS[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;

const getLocationName = (locationLabel?: string) => {
  if (!locationLabel) return "this area";
  const afterIn = locationLabel.split(" in ")[1];
  if (afterIn) return afterIn.split(",")[0].trim();
  return locationLabel;
};

const ListingDetail = ({ item, onBack }: ListingDetailProps) => {
  const [isSaved, setIsSaved] = useState(Boolean(item.isFavorite));
  const [showStickyNav, setShowStickyNav] = useState(false);
  const [showOriginal, setShowOriginal] = useState(false);
  const [showMoreDescription, setShowMoreDescription] = useState(false);
  const [showSummaryNote, setShowSummaryNote] = useState(false);
  const [showAllAmenitiesModal, setShowAllAmenitiesModal] = useState(false);

  // Calendar state
  const [baseMonthOffset, setBaseMonthOffset] = useState(0); // 0 => Jan 2027
  const [checkIn, setCheckIn] = useState<Date | null>(new Date(2027, 0, 8));
  const [checkOut, setCheckOut] = useState<Date | null>(
    new Date(2027, 0, 8 + (item.nights > 0 ? item.nights : 2))
  );

  const gallery =
    item.images && item.images.length > 0
      ? item.images
      : [item.image, item.image, item.image, item.image, item.image];

  useEffect(() => {
    const onScroll = () => {
      setShowStickyNav(window.scrollY > 420);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const selectedNights =
    checkIn && checkOut
      ? Math.max(
          1,
          Math.round(
            (checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24)
          )
        )
      : item.nights;

  const locationName = getLocationName(item.locationLabel);
  const discountedTotal = item.pricePerStay;
  const originalTotal = Math.round(item.pricePerStay * 1.45);

  const handleSelectDate = (date: Date) => {
    if (!checkIn || (checkIn && checkOut)) {
      setCheckIn(date);
      setCheckOut(null);
      return;
    }

    if (date <= checkIn) {
      setCheckIn(date);
      setCheckOut(null);
    } else {
      setCheckOut(date);
    }
  };

  const renderMonth = (year: number, monthIndex: number) => {
    const firstDayOfWeek = new Date(year, monthIndex, 1).getDay();
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
    const cells: (number | null)[] = [
      ...Array(firstDayOfWeek).fill(null),
      ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
    ];

    const blockedDays = new Set<string>([
      "2027-01-01",
      "2027-01-02",
      "2027-01-03",
      "2027-01-04",
      "2027-01-05",
      "2027-01-06",
      "2027-01-07",
      "2027-01-20",
      "2027-01-21",
      "2027-02-07",
      "2027-02-08",
      "2027-02-22",
      "2027-02-23",
      "2027-02-24",
      "2027-02-25",
      "2027-02-26",
    ]);

    

    return (
      <div className="w-full">
        <div className="mb-4 text-center text-sm font-semibold text-gray-900">
          {MONTHS[monthIndex]} {year}
        </div>

        <div className="mb-2 grid grid-cols-7 text-center text-xs font-medium text-gray-500">
          {WEEK_DAYS.map((d, idx) => (
            <div key={idx} className="py-1">
              {d}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-y-1 text-center text-sm">
          {cells.map((day, idx) => {
            if (!day) return <div key={`empty-${idx}`} />;

            const currentDate = new Date(year, monthIndex, day);
            const key = toDateKey(year, monthIndex, day);
            const isBlocked = blockedDays.has(key);

            const isStart =
              checkIn &&
              currentDate.toDateString() === checkIn.toDateString();
            const isEnd =
              checkOut &&
              currentDate.toDateString() === checkOut.toDateString();
            const isInRange =
              checkIn &&
              checkOut &&
              currentDate > checkIn &&
              currentDate < checkOut;

            return (
              <button
                key={key}
                type="button"
                disabled={isBlocked}
                onClick={() => handleSelectDate(currentDate)}
                className={`relative mx-auto flex h-10 w-10 items-center justify-center rounded-full text-sm transition-colors ${
                  isBlocked
                    ? "cursor-not-allowed text-gray-300 line-through"
                    : isStart || isEnd
                    ? "cursor-pointer bg-gray-900 font-semibold text-white"
                    : isInRange
                    ? "cursor-pointer bg-gray-100 font-medium text-gray-900"
                    : "cursor-pointer font-medium text-gray-900 hover:border hover:border-gray-900"
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const firstMonthDate = new Date(2027, baseMonthOffset, 1);
  const secondMonthDate = new Date(2027, baseMonthOffset + 1, 1);

  return (
    <>
      {/* {showStickyNav && (
        <div className="sticky top-0 z-30 border-b border-gray-200 bg-white/95 backdrop-blur">
          <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between px-4 sm:px-6 lg:px-10">
            <nav className="flex items-center gap-6 text-sm font-medium text-gray-800">
              <a href="#photos" className="hover:text-black">
                Photos
              </a>
              <a href="#amenities" className="hover:text-black">
                Amenities
              </a>
              <a href="#reviews" className="hover:text-black">
                Reviews
              </a>
              <a href="#location" className="hover:text-black">
                Location
              </a>
            </nav>

            <button
              type="button"
              onClick={onBack}
              className="cursor-pointer text-sm font-medium text-gray-700 underline underline-offset-2 hover:text-gray-900"
            >
              Back
            </button>
          </div>
        </div>
      )} */}

      <main className="mx-auto w-full max-w-[1120px] px-4 py-6 sm:px-6 lg:px-10">
        <button
          type="button"
          onClick={onBack}
          className="mb-4 inline-flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm font-medium text-gray-800 hover:bg-gray-100"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to listings</span>
        </button>

        {/* Title & Actions */}
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="max-w-4xl text-[26px] font-medium leading-[30px] text-[rgb(34,34,34)]">
  <Languages className="-mt-1 mr-2 inline-block h-5 w-5 text-[rgb(34,34,34)]" />
  {item.title}
</h1>

          <div className="flex shrink-0 items-center gap-4 text-sm font-medium text-gray-800">
            <button
              type="button"
              onClick={() => console.log("Share clicked")}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1.5 underline underline-offset-2 transition-colors hover:bg-gray-100"
            >
              <Share className="h-4 w-4" />
              <span>Share</span>
            </button>

            <button
              type="button"
              onClick={() => setIsSaved((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1.5 underline underline-offset-2 transition-colors hover:bg-gray-100"
            >
              <Heart
                className={`h-4 w-4 ${
                  isSaved ? "fill-[#FF385C] text-[#FF385C]" : "text-gray-800"
                }`}
              />
              <span>{isSaved ? "Saved" : "Save"}</span>
            </button>
          </div>
        </div>

        {/* 5-Photo Grid */}
        <div
          id="photos"
          className="relative grid grid-cols-1 gap-2 overflow-hidden rounded-2xl md:grid-cols-2"
        >
          <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100 md:aspect-auto md:h-[420px] lg:h-[460px]">
            <img
              src={gallery[0]}
              alt={item.title}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="hidden h-[420px] grid-cols-2 grid-rows-2 gap-2 md:grid lg:h-[460px]">
            {[1, 2, 3, 4].map((idx) => (
              <div
                key={idx}
                className="h-full w-full overflow-hidden bg-gray-100"
              >
                <img
                  src={gallery[idx] ?? gallery[0]}
                  alt={`${item.title} ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => console.log("Show all photos")}
            className="absolute bottom-4 right-4 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-gray-800 bg-white px-4 py-1.5 text-sm font-medium text-gray-900 shadow-sm transition-colors hover:bg-gray-50"
          >
            <LayoutGrid className="h-4 w-4" />
            <span>Show all photos</span>
          </button>
        </div>

        {/* 2-Column Sticky Layout */}
        <div className="mt-8 grid grid-cols-1 items-start gap-8 md:grid-cols-[1.55fr_1fr]">
          {/* Left: Scrollable details */}
          <div className="min-w-0 space-y-6">
            <div>
              <h2 className="text-xl font-medium leading-[26px] text-[rgb(34,34,34)] sm:text-[22px]">
                {item.locationLabel ?? "Entire home"}
              </h2>
              <p className="mt-0.5 text-sm font-[400]  text-[rgb(34,34,34)] sm:text-[16px] leading-5">
                {item.specsLabel ??
                  `$${item.pricePerStay.toLocaleString()} for ${item.nights} nights · ★ ${item.rating}`}
              </p>
            </div>

            {/* Guest favorite banner with gold laurels */}
            <div
              id="reviews"
              className="flex items-center justify-between gap-4 rounded-2xl border border-gray-200 px-7 py-6"
            >
              <div className="flex items-center gap-4">
                <div className="flex shrink-0 items-center gap-1.5">
                  <img
                    src={LAUREL_LEFT_URL}
                    alt=""
                    className="h-9 w-auto object-contain"
                  />
                  <div className="text-center text-[18px] font-medium leading-[18px] text-[rgb(34,34,34)]">
                    <div>Guest</div>
                    <div>favorite</div>
                  </div>
                  <img
                    src={LAUREL_LEFT_URL}
                    alt=""
                    className="h-9 w-auto scale-x-[-1] object-contain"
                  />
                </div>

                <p className="hidden max-w-[260px] text-[16px] font-medium leading-[20px] text-[rgb(34,34,34)] sm:block">
                  One of the most loved homes on Airbnb, according to guests
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-6 text-center">
                <div>
                  <div className="text-[22px] font-medium leading-[26px] text-[rgb(34,34,34)]">
                    {item.rating}
                  </div>
                  <div className="flex justify-center text-gray-900">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} className="h-2.5 w-2.5 fill-current" />
                    ))}
                  </div>
                </div>
                <div className="border-l border-gray-200 pl-6">
                  <div className="text-[22px] font-medium leading-[26px] text-[rgb(34,34,34)]">78</div>
                  <div className="text-xs text-[rgb(34,34,34)] font-medium">Reviews</div>
                </div>
              </div>
            </div>

            {/* Highlights + Hosted by Lily */}
            <div className="space-y-6 border-b border-gray-200 pb-6">
              <div className="flex items-start gap-4">
                <Trophy className="mt-0.5 h-6 w-6 shrink-0 text-amber-500" />
                <div>
                  <h3 className="text-[14px] font-medium leading-5  text-[rgb(34,34,34)]">
                    Top 10% of homes
                  </h3>
                  <p className="text-sm text-gray-600">
                    This home is highly ranked based on ratings, reviews, and
                    reliability.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
                <div>
                  <h3 className="text-[14px] font-medium leading-5  text-[rgb(34,34,34)]">
                    Near Wat Si Don Chai
                  </h3>
                  <p className="text-[14px] font-[400] leading-5 text-[rgb(108,108,108)]">
                    Wat Si Don Chai is a short walk away, and the Night Bazaar
                    is about a 5-min walk.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Waves className="mt-0.5 h-6 w-6 shrink-0 text-amber-700" />
                <div>
                  <h3 className="text-[14px] font-medium leading-5  text-[rgb(34,34,34)]">
                    Private hot tub and rooftop living
                  </h3>
                  <p className="text-[14px] font-[400] leading-5 text-[rgb(108,108,108)]">
                    A private hot tub offers a place to unwind, while the
                    rooftop living area adds space to relax.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MessageSquare className="mt-0.5 h-6 w-6 shrink-0 text-amber-500" />
                <div>
                  <h3 className="text-[14px] font-medium leading-5  text-[rgb(34,34,34)]">
                    Responsive, welcoming hosts
                  </h3>
                  <p className="text-[14px] font-[400] leading-5 text-[rgb(108,108,108)]">
                    Several guests praise {HOST.name} and the hosts for being
                    responsive, friendly, and accommodating.
                  </p>
                </div>
              </div>

              {/* Host + Learn more about summaries */}
              <div id="location" className="space-y-4 pt-2">
                <div className="flex items-center gap-4">
                  <div className="relative h-11 w-11 shrink-0">
                    <img
                      src={HOST.avatarUrl}
                      alt={HOST.name}
                      className="h-full w-full rounded-full object-cover"
                    />
                    {HOST.isSuperhost && (
                      <div className="absolute -bottom-0.5 -right-0.5 rounded-full border-2 border-white bg-[#E61E4D] p-0.5 text-white">
                        <Award className="h-2.5 w-2.5" />
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="text-[14px] font-medium leading-5  text-[rgb(34,34,34)]">
                      Hosted by {HOST.name}
                    </div>
                    <div className="text-[14px] font-[400] leading-5 text-[rgb(108,108,108)]">
                      {HOST.isSuperhost ? "Superhost · " : ""}
                      {HOST.yearsHosting} years hosting
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  
                  className="inline-flex cursor-pointer items-center gap-4 text-[12px] font-[400] leading-[16px] text-[rgb(108,108,108)] hover:text-gray-900"
                >
                  <Info className="h-5 w-5 shrink-0" />
                  <span className="underline-offset-2 hover:underline">
                    Learn more about summaries
                  </span>
                </button>

                {/* {showSummaryNote && (
                  <p className="rounded-xl bg-gray-50 px-4 py-3 text-xs text-gray-600">
                    Highlight summaries combine recent guest review themes and
                    key property details for quick reading.
                  </p>
                )} */}
              </div>
            </div>

            {/* Translation banner */}
            {/* <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-gray-100/90 px-4 py-3.5 text-sm text-gray-800">
              <span>Some info has been automatically translated.</span>
              <button
                type="button"
                onClick={() => setShowOriginal((prev) => !prev)}
                className="cursor-pointer font-semibold underline underline-offset-2 hover:text-black"
              >
                {showOriginal ? "Show translated" : "Show original"}
              </button>
            </div> */}

            {/* Description & Show more */}
            <div className="space-y-4 border-b border-gray-200 pb-8 text-[16px] font-[400] leading-[22px] text-[rgb(34,34,34)] sm:text-[16px]">
              <div>About the house </div>
              <p>
                Stay in this home in the city center and let your family enjoy
                all the conveniences close at hand.
              </p>

              <p>
                This property offers spacious bedrooms with private baths,
                comfortable living areas, and easy access to nearby beaches,
                dining, and entertainment for families or groups.
              </p>

              {showMoreDescription && (
                <p className="text-gray-700">
                  Includes air conditioning, high-speed Wi-Fi, outdoor seating,
                  and flexible check-in instructions provided prior to arrival.
                </p>
              )}

              <button
                type="button"
                onClick={() => setShowMoreDescription((prev) => !prev)}
                className="cursor-pointer rounded-lg bg-gray-100 px-6 py-3 text-[16px] font-medium leading-[22px] text-[rgb(34,34,34)] transition-colors hover:bg-gray-200"
              >
                {showMoreDescription ? "Show less" : "Show more"}
              </button>
            </div>

            {/* What this place offers */}
            <section
              id="amenities"
              className="space-y-6 border-b border-gray-200 pb-10"
            >
              <h2 className="text-xl font-medium leading-[26px] text-[rgb(34,34,34)] sm:text-[22px]">
                What this place offers
              </h2>

              <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                {amenitiesList.map(({ label, icon: Icon, available }) => (
                  <div
                    key={label}
                    className="flex items-center gap-4 text-sm font-[400] leading-5 text-[rgb(34,34,34)] sm:text-[16px]"
                  >
                    <Icon
                      className="h-6 w-6 shrink-0 text-gray-700"
                      strokeWidth={1.6}
                    />
                    <span
                      className={
                        available
                          ? "text-gray-800"
                          : "text-gray-500 line-through"
                      }
                    >
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowAllAmenitiesModal(true)}
                className="cursor-pointer rounded-lg  bg-gray-100 px-6 py-3 text-16px font-medium leading-5 text-[rgb(34,34,34)] transition-colors hover:bg-gray-50"
              >
                Show all 49 amenities
              </button>
            </section>

            {/* Date Range Calendar */}
            <section className="space-y-5 pb-10">
              <div>
                <h2 className="text-xl font-medium leading-[26px] text-[rgb(34,34,34)] sm:text-[22px]">
                  {selectedNights} {selectedNights === 1 ? "night" : "nights"}{" "}
                  in {locationName}
                </h2>
                <p className="mt-1 text-[14px] font-[400] leading-5 text-[rgb(108,108,108)]">
                  {checkIn && checkOut
                    ? `${formatDisplayDate(checkIn)} - ${formatDisplayDate(checkOut)}`
                    : "Select your check-in and checkout dates"}
                </p>
              </div>

              <div className="relative">
                <div className="pointer-events-none absolute left-0 right-0 top-0 flex items-center justify-between">
                  <button
                    type="button"
                    aria-label="Previous month"
                    onClick={() => setBaseMonthOffset((prev) => prev - 1)}
                    className="pointer-events-auto cursor-pointer rounded-full p-1.5 text-gray-700 hover:bg-gray-100"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next month"
                    onClick={() => setBaseMonthOffset((prev) => prev + 1)}
                    className="pointer-events-auto cursor-pointer rounded-full p-1.5 text-gray-700 hover:bg-gray-100"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  {renderMonth(
                    firstMonthDate.getFullYear(),
                    firstMonthDate.getMonth()
                  )}
                  {renderMonth(
                    secondMonthDate.getFullYear(),
                    secondMonthDate.getMonth()
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  aria-label="Keyboard shortcuts"
                  className="cursor-pointer rounded-lg p-1.5 text-gray-700 hover:bg-gray-100"
                >
                  <Keyboard className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCheckIn(null);
                    setCheckOut(null);
                  }}
                  className="cursor-pointer text-[12px] font-medium leading-[16px] text-[rgb(34,34,34)]  hover:bg-gray-50 py-2 px-3 rounded-[5px]"
                >
                  Clear dates
                </button>
              </div>
            </section>
          </div>

          {/* Right: Sticky price tag + booking card */}
          <aside className="space-y-4 md:sticky md:top-52">
            <div className="space-y-4 rounded-2xl">
              <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-5 py-3.5 shadow-sm">
                <Tag className="h-5 w-5 shrink-0 fill-green-600 text-green-600" />
                <span className="text-[14px] font-medium leading-[18px] text-[rgba(0, 0, 0, 0)]">
                  Your price is below the 60-day average
                </span>
              </div>

              <div className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-lg">
                <div className="flex items-baseline gap-2">
                  <span className="text-[22px] font-medium text-[rgb(34,34,34)] line-through">
                    ${originalTotal.toLocaleString()}
                  </span>
                  <span className="text-[22px] font-medium text-[rgb(34,34,34)] underline">
                    ${discountedTotal.toLocaleString()}
                  </span>
                  <span className="text-[16px] font-[400] leading-5 text-[rgb(34,34,34)]">
                    for {selectedNights}{" "}
                    {selectedNights === 1 ? "night" : "nights"}
                  </span>
                </div>

                <div className="grid grid-cols-2 overflow-hidden rounded-xl border border-gray-400 text-xs">
                  <div className="border-r border-gray-400 p-2.5">
                    <div className="font-bold text-gray-900">CHECK-IN</div>
                    <div className="mt-0.5 text-gray-700">
                      {checkIn
                        ? `${checkIn.getMonth() + 1}/${checkIn.getDate()}/${checkIn.getFullYear()}`
                        : "Add date"}
                    </div>
                  </div>
                  <div className="p-2.5">
                    <div className="font-bold text-gray-900">CHECKOUT</div>
                    <div className="mt-0.5 text-gray-700">
                      {checkOut
                        ? `${checkOut.getMonth() + 1}/${checkOut.getDate()}/${checkOut.getFullYear()}`
                        : "Add date"}
                    </div>
                  </div>
                  <div className="col-span-2 border-t border-gray-400 p-2.5">
                    <div className="font-bold text-gray-900">GUESTS</div>
                    <div className="mt-0.5 text-sm text-gray-800">1 guest</div>
                  </div>
                </div>

                <button
                  type="button"
                  className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-[#E61E4D] via-[#E31C5F] to-[#D70466] py-3 text-base font-semibold text-white hover:opacity-95"
                >
                  Reserve
                </button>

                <p className="text-center text-[14px] font-[400] leading-[18px] text-[rgb(34,34,34)]">
                  You won&apos;t be charged yet
                </p>
              </div>
            </div>

            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => console.log("Report listing", item.id)}
                className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-gray-600 underline underline-offset-4 hover:text-gray-900"
              >
                <Flag className="h-3.5 w-3.5" />
                <span>Report this listing</span>
              </button>
            </div>
          </aside>
        </div>

        {/* Reviews & Host Sections */}
        <GuestFavoriteReviews rating={item.rating} reviewCount={78} />
        <GuestsMentionReviews />
         <ListingLocationMap selectedItem={item} />
        <MeetYourHost
          hostName={HOST.name}
          avatarUrl={HOST.avatarUrl}
          isSuperhost={HOST.isSuperhost}
          reviewsCount={HOST.reviewsCount}
          rating={HOST.rating}
          yearsHosting={HOST.yearsHosting}
        />
        <ThingsToKnow/>
       
      </main>

      {/* Amenities Modal */}
      {showAllAmenitiesModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[82vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between border-b border-gray-200 pb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                What this place offers
              </h3>
              <button
                type="button"
                onClick={() => setShowAllAmenitiesModal(false)}
                className="cursor-pointer rounded-full p-1.5 text-gray-700 hover:bg-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="mb-3 text-sm font-semibold text-gray-900">
                  Highlights &amp; safety
                </h4>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {amenitiesList.map(({ label, icon: Icon, available }) => (
                    <div
                      key={label}
                      className="flex items-center gap-3 text-sm text-gray-800"
                    >
                      <Icon className="h-5 w-5 shrink-0 text-gray-700" />
                      <span
                        className={
                          available
                            ? "text-gray-800"
                            : "text-gray-500 line-through"
                        }
                      >
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-3 text-sm font-semibold text-gray-900">
                  More amenities
                </h4>
                <ul className="grid grid-cols-1 gap-2.5 text-sm text-gray-700 sm:grid-cols-2">
                  {extraAmenities.map((amenity) => (
                    <li key={amenity}>• {amenity}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ListingDetail;