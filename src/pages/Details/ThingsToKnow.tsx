import { useState } from "react";
import { X } from "lucide-react";

interface PolicyDetail {
  id: "checkin" | "rules" | "safety" | "cancellation";
  title: string;
  summary: string;
  details: string[];
  hasShowMore?: boolean;
}

interface ThingsToKnowProps {
  checkInTime?: string;
  checkInNote?: string;
  cancellationSummary?: string;
  houseRules?: string[];
  safetyItems?: string[];
  cancellationDetails?: string[];
}

const CHECK_IN_ICON_URL =
  "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-orthographic-images/original/90baef02-bdb5-41d8-a40e-9278553cf662.png?im_w=120";

const HOUSE_RULES_ICON_URL =
  "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-orthographic-images/original/4a7ad12f-1fd6-45db-bea6-0a3bcf52a77d.png?im_w=120";

const SAFETY_ICON_URL =
  "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-orthographic-images/original/ced57f3f-102a-466e-afb6-65a639f75027.png?im_w=120";

const CANCELLATION_ICON_URL =
  "https://a0.muscache.com/im/pictures/airbnb-platform-assets/AirbnbPlatformAssets-orthographic-images/original/3c69975a-4679-4b13-8a03-ab4921f5658f.png?im_w=120";

export const ThingsToKnow = ({
  checkInTime = "Check in after 3:00 PM",
  checkInNote = "Self check-in with keypad",
  cancellationSummary = "Free cancellation before December 31. Cancel before check-in on January 1 for a partial refund.",
  houseRules = [
    "Check-in after 3:00 PM",
    "Self check-in with keypad",
    "No smoking inside the property",
    "Quiet hours after 10:00 PM",
  ],
  safetyItems = [
    "Exterior security cameras on property",
    "Carbon monoxide alarm",
    "Smoke alarm",
  ],
  cancellationDetails = [
    "Free cancellation before December 31.",
    "Cancel before check-in on January 1 for a partial refund.",
    "Review the host's full cancellation policy before completing your reservation.",
  ],
}: ThingsToKnowProps) => {
  const [activeModal, setActiveModal] = useState<PolicyDetail | null>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: PolicyDetail["id"]) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const items: PolicyDetail[] = [
    {
      id: "checkin",
      title: checkInTime,
      summary: checkInNote,
      details: [checkInTime, checkInNote],
      hasShowMore: false,
    },
    {
      id: "rules",
      title: "House rules",
      summary: "Review these details for a smooth stay.",
      details: houseRules,
      hasShowMore: true,
    },
    {
      id: "safety",
      title: "Safety & property",
      summary:
        "Exterior security cameras on property, carbon monoxide alarm, smoke alarm",
      details: safetyItems,
      hasShowMore: true,
    },
    {
      id: "cancellation",
      title: cancellationSummary,
      summary: "Review this host's full policy for details.",
      details: cancellationDetails,
      hasShowMore: true,
    },
  ];

  const renderIcon = (id: PolicyDetail["id"]) => {
    switch (id) {
      case "checkin":
        return (
          <img
            src={CHECK_IN_ICON_URL}
            alt="Check-in"
            className="h-7 w-7 object-contain"
          />
        );
      case "rules":
        return (
          <img
            src={HOUSE_RULES_ICON_URL}
            alt="House rules"
            className="h-7 w-7 object-contain"
          />
        );
      case "safety":
        return (
          <img
            src={SAFETY_ICON_URL}
            alt="Safety & property"
            className="h-7 w-7 object-contain"
          />
        );
      case "cancellation":
        return (
          <img
            src={CANCELLATION_ICON_URL}
            alt="Cancellation policy"
            className="h-7 w-7 object-contain"
          />
        );
    }
  };

  return (
    <section
      id="things-to-know"
      aria-label="Things to know"
      className="mt-12 border-t border-gray-200 pt-10 pb-12 text-[#222222]"
    >
      <h2 className="text-[22px] font-semibold leading-[26px] text-[rgb(34,34,34)]">
        Things to know
      </h2>

      <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-3">
        {items.map((item) => {
          const isExpanded = Boolean(expandedIds[item.id]);

          return (
            <div key={item.id} className="space-y-0.5">
              {renderIcon(item.id)}

              <h3 className="text-[14px] font-medium leading-[18px] text-[rgb(34,34,34)]">
                {item.title}
              </h3>

              <p className="text-[14px] font-400 leading-[18px] text-[rgb(108,108,108)]">
                {item.summary}
              </p>

              {isExpanded && (
                <ul className="space-y-1.5 pt-1 text-[13px] leading-relaxed text-[#222222]">
                  {item.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#222222]" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              )}

              {item.hasShowMore && (
                <div className="flex items-center gap-4 pt-0.5">
                  <button
                    type="button"
                    onClick={() => toggleExpand(item.id)}
                    className="cursor-pointer text-[14px] font-normal text-gray-500 underline underline-offset-4 hover:text-black"
                  >
                    {isExpanded ? "Show less" : "Show more"}
                  </button>
                  
                </div>
              )}
            </div>
          );
        })}
      </div>

      {activeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
              <h3 className="text-lg font-semibold text-[#222222]">
                {activeModal.title}
              </h3>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setActiveModal(null)}
                className="cursor-pointer rounded-full p-1.5 text-[#222222] hover:bg-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#222222]">
              {activeModal.details.map((detail, index) => (
                <li key={index} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#222222]" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
};

export default ThingsToKnow;