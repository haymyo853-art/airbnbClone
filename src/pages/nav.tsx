import { useEffect, useRef, useState } from "react";
import { navLinks } from "../types/navLink";
import { Link } from "@tanstack/react-router";
import { Globe, HelpCircle, Menu, Search, X } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

type SearchField = "where" | "when" | "who" | null;

const UserCircleOutline = () => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    className="w-[30px] h-[30px] lg:w-8 lg:h-8 xl:w-9 xl:h-9"
    aria-hidden="true"
  >
    <circle cx="14" cy="14" r="11.5" />
    <circle cx="14" cy="11.2" r="3" />
    <path
      d="M8.5 21.8c1.3-2.6 3.2-3.9 5.5-3.9s4.2 1.3 5.5 3.9"
      strokeLinecap="round"
    />
  </svg>
);

const AirbnbMark = () => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.1"
    className="w-7 h-7 text-[#FF385C]"
    aria-hidden="true"
  >
    <path
      d="M16 4.5c-2.2 0-4.1 1.6-6.2 5.4-2.5 4.4-4.7 9.4-5.4 11.7-.9 2.8.8 5.9 3.7 6.3 2.1.3 4.1-.7 5.8-2.6.7-.8 1.5-1.8 2.1-2.6.6.8 1.4 1.8 2.1 2.6 1.7 1.9 3.7 2.9 5.8 2.6 2.9-.4 4.6-3.5 3.7-6.3-.7-2.3-2.9-7.3-5.4-11.7-2.1-3.8-4-5.4-6.2-5.4Z"
      strokeLinejoin="round"
    />
    <circle cx="16" cy="17.5" r="2.7" />
  </svg>
);

const GoogleMark = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.5c-.2 1.2-.9 2.3-2 3v2.5h3.2c1.9-1.7 3.1-4.3 3.1-7.3Z"
    />
    <path
      fill="#34A853"
      d="M12 22c2.7 0 5-.9 6.7-2.5l-3.2-2.5c-.9.6-2.1 1-3.5 1-2.7 0-5-1.8-5.8-4.3H3.4v2.6C5.1 19.8 8.3 22 12 22Z"
    />
    <path
      fill="#FBBC05"
      d="M6.2 13.7c-.2-.6-.3-1.1-.3-1.7s.1-1.2.3-1.7V7.7H3.4C2.8 9 2.5 10.5 2.5 12s.3 3 .9 4.3l2.8-2.6Z"
    />
    <path
      fill="#EA4335"
      d="M12 6.3c1.5 0 2.8.5 3.9 1.5l2.9-2.9C17 3.3 14.7 2.5 12 2.5 8.3 2.5 5.1 4.7 3.4 7.7l2.8 2.6c.8-2.5 3.1-4 5.8-4Z"
    />
  </svg>
);

const AppleMark = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-5 h-5 text-gray-900"
    aria-hidden="true"
  >
    <path d="M16.7 12.6c0-2.1 1.7-3.1 1.8-3.2-1-1.5-2.6-1.7-3.1-1.7-1.3-.1-2.6.8-3.3.8-.7 0-1.7-.8-2.8-.8-1.4 0-2.8.8-3.5 2.1-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7 1.3 0 1.7.7 2.8.7 1.2 0 1.9-1 2.6-2.1.8-1.2 1.2-2.4 1.2-2.5-.1 0-2.3-.9-2.3-3.4ZM14.5 6.4c.6-.7 1-1.7.9-2.7-.9 0-2 .6-2.6 1.3-.5.6-1 1.6-.9 2.6 1 .1 2-.5 2.6-1.2Z" />
  </svg>
);

const Home = () => {
  const [activeTab, setActiveTab] = useState(navLinks[0]?.title);
  const [activeField, setActiveField] = useState<SearchField>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoading] = useState(false);
  const [contact, setContact] = useState("");
  const menuWrapperRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (isLoading) return;

      gsap.fromTo(
        "[data-nav-img]",
        {
          opacity: 0,
          scale: 0.65,
        },
        {
          opacity: 1,
          scale: 1,
          duration: 0.65,
          ease: "back.out(2.5)",
          stagger: {
            each: 0.1,
            from: "start",
          },
          clearProps: "transform",
        }
      );
    },
    { scope: headerRef, dependencies: [isLoading] }
  );

  useEffect(() => {
    if (!isAuthOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsAuthOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isAuthOpen]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleOutsideClick = (e: MouseEvent) => {
      if (
        menuWrapperRef.current &&
        !menuWrapperRef.current.contains(e.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };

    document.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Auth continue with:", contact);
  };

  return (
    <>
      <header
        ref={headerRef}
        className="w-full bg-white border-b border-gray-200 sticky top-0 z-40"
      >
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14 2xl:px-16 pt-1.5 pb-4 sm:pt-2 sm:pb-5">
          {/* Row 1: Left (Logo) - Center (Tabs) - Right (Actions) */}
          <nav className="w-full flex items-center justify-between gap-4 h-14 md:h-[72px] lg:h-[82px]">
            {/* left - Logo */}
            <Link to="/" className="shrink-0 flex items-center">
              <img
                src="/Frame.svg"
                alt="Airbnb"
                className="w-[88px] sm:w-24 md:w-28 lg:w-[124px] xl:w-[138px] 2xl:w-[148px]"
              />
            </Link>

            {/* center - Category Tabs */}
            <div className="hidden md:flex items-center justify-center gap-6 lg:gap-9 xl:gap-12 2xl:gap-14">
              {navLinks.map((item) => {
                const isSelected = activeTab === item.title;

                return (
                  <Link
                    key={item.title}
                    to={item.href}
                    onClick={() => setActiveTab(item.title)}
                    className={`group flex items-center gap-2.5 pb-1.5 text-sm lg:text-[15px] xl:text-base 2xl:text-[17px] font-medium whitespace-nowrap border-b-[3px] transition-colors ${
                      isSelected
                        ? "text-gray-900 border-gray-900"
                        : "text-gray-500 border-transparent hover:text-gray-900"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      data-nav-img
                      className="desktop-nav-img w-12 h-12 lg:w-[30px] lg:h-[30px] xl:w-8 xl:h-8 2xl:w-9 2xl:h-9 object-contain shrink-0 transition-transform duration-200 group-hover:scale-110"
                    />
                    <span className="text-[14px] font-medium leading-[18px] text-[rgb(108,108,108)]">
                      {item.title}
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* right - Host / User / Menu */}
            <div
              ref={menuWrapperRef}
              className="relative flex items-center justify-end gap-1.5 sm:gap-2 lg:gap-3 shrink-0"
            >
              <button
                type="button"
                className="hidden sm:inline-flex items-center px-2.5 lg:px-3.5 py-2 rounded-full text-sm md:text-[15px] xl:text-base 2xl:text-[17px] font-semibold text-gray-800 hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                Become a host
              </button>

              <button
                type="button"
                aria-label="Account"
                onClick={() => {
                  setIsMenuOpen(false);
                  setIsAuthOpen(true);
                }}
                className="flex h-11 w-11 lg:h-12 lg:w-12 items-center justify-center rounded-full bg-[#F2F2F2] hover:bg-[#E6E6E6] text-[#222222] transition-colors cursor-pointer"
              >
                <UserCircleOutline />
              </button>

              <button
                type="button"
                aria-label="Menu"
                aria-expanded={isMenuOpen}
                onClick={() => {
                  setIsAuthOpen(false);
                  setIsMenuOpen((prev) => !prev);
                }}
                className="flex items-center justify-center w-11 h-11 lg:w-10 lg:h-10 xl:w-11 xl:h-11 rounded-full text-gray-700 bg-[#F2F2F2] hover:bg-[#E6E6E6] transition-colors cursor-pointer"
              >
                <Menu
                  className="w-[22px] h-[22px] lg:w-6 lg:h-6"
                  strokeWidth={1.75}
                />
              </button>

              {isMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-full mt-3 w-[272px] sm:w-[292px] rounded-2xl border border-gray-200 bg-white py-2 shadow-[0_10px_30px_rgba(0,0,0,0.14)] z-50"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-gray-800 hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <Globe className="h-4 w-4 text-gray-700 shrink-0" />
                    <span>Languages &amp; currency</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-gray-800 hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <HelpCircle className="h-4 w-4 text-gray-700 shrink-0" />
                    <span>Help Center</span>
                  </button>

                  <div className="mx-4 my-1.5 border-t border-gray-200" />

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-gray-900">
                        Become a host
                      </div>
                      <p className="mt-0.5 text-xs leading-snug text-gray-500">
                        It&apos;s easy to start hosting and earn extra income.
                      </p>
                    </div>
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-lg">
                      🏡
                    </div>
                  </button>

                  <div className="mx-4 my-1.5 border-t border-gray-200" />

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex w-full items-center px-4 py-2.5 text-left text-sm text-gray-800 hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    Refer a Host
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex w-full items-center px-4 py-2.5 text-left text-sm text-gray-800 hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    Find a co-host
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex w-full items-center px-4 py-2.5 text-left text-sm text-gray-800 hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    Gift cards
                  </button>

                  <div className="mx-4 my-1.5 border-t border-gray-200" />

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setIsMenuOpen(false);
                      setIsAuthOpen(true);
                    }}
                    className="flex w-full items-center px-4 py-3 text-left text-sm font-medium text-gray-900 hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    Log in or sign up
                  </button>
                </div>
              )}
            </div>
          </nav>

          {/* 390px / 768px အတွက် Category Strip */}
          <div className="flex md:hidden items-center gap-5 overflow-x-auto pt-1 border-t border-gray-100 mt-1">
            {navLinks.map((item) => {
              const isSelected = activeTab === item.title;

              return (
                <Link
                  key={item.title}
                  to={item.href}
                  onClick={() => setActiveTab(item.title)}
                  className={`group flex flex-col items-center gap-0.5 text-[11px] leading-tight font-medium shrink-0 pb-1 border-b-2 transition-colors ${
                    isSelected
                      ? "text-gray-900 border-gray-900"
                      : "text-gray-600 border-transparent hover:text-gray-900"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    data-nav-img
                    className="mobile-nav-img w-6 h-6 object-contain transition-transform duration-200 group-hover:scale-110"
                  />
                  <span>{item.title}</span>
                </Link>
              );
            })}
          </div>

          {/* Row 2: Search Bar */}
          <div className="mt-3 sm:mt-4 mx-auto w-full max-w-[366px] sm:max-w-[720px] md:max-w-[860px] lg:max-w-[1040px] xl:max-w-[1160px] 2xl:max-w-[1280px]">
            <div className="flex items-center h-[56px] sm:h-[62px] lg:h-[68px] xl:h-[72px] bg-white border border-gray-200 rounded-full shadow-[0_4px_16px_rgba(0,0,0,0.08)]">
              {/* Where */}
              <button
                type="button"
                onClick={() => setActiveField("where")}
                className={`flex flex-col justify-center flex-1 h-full text-left px-5 sm:px-7 lg:px-8 transition-colors cursor-pointer min-w-0 ${
                  activeField === "where"
                    ? "bg-gray-200/80 rounded-2xl shadow-sm"
                    : "rounded-full hover:bg-[#EBEBEB]"
                }`}
              >
                <div className="text-xs sm:text-[12px] lg:text-sm xl:text-[15px] font-medium leading-[16px] text-[rgb(34,34,34)]">
                  Where
                </div>
                <div className="text-xs sm:text-sm lg:text-[15px] xl:text-base text-gray-500 truncate">
                  Search destinations
                </div>
              </button>

              <div className="hidden sm:block h-8 lg:h-9 w-px bg-gray-200 shrink-0" />

              {/* When */}
              <button
                type="button"
                onClick={() => setActiveField("when")}
                className={`hidden sm:flex flex-col justify-center flex-1 h-full text-left px-7 lg:px-8 transition-colors cursor-pointer min-w-0 ${
                  activeField === "when"
                    ? "bg-gray-200/80 rounded-2xl shadow-sm"
                    : "rounded-full hover:bg-[#EBEBEB]"
                }`}
              >
                <div className="text-xs sm:text-[12px] lg:text-sm xl:text-[15px] font-medium leading-[16px] text-[rgb(34,34,34)]">
                  When
                </div>
                <div className="text-sm lg:text-[15px] xl:text-base text-gray-500 truncate">
                  Add dates
                </div>
              </button>

              <div className="hidden sm:block h-8 lg:h-9 w-px bg-gray-200 shrink-0" />

              {/* Who + Search */}
              <div
                className={`flex items-center justify-between flex-1 h-full pl-5 sm:pl-7 lg:pl-8 pr-2 transition-colors min-w-0 ${
                  activeField === "who"
                    ? "bg-gray-200/80 rounded-2xl shadow-sm"
                    : "rounded-full hover:bg-[#EBEBEB]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveField("who")}
                  className="flex flex-col justify-center h-full text-left min-w-0 cursor-pointer flex-1"
                >
                  <div className="text-xs sm:text-[12px] lg:text-sm xl:text-[15px] font-medium leading-[16px] text-[rgb(34,34,34)]">
                    Who
                  </div>
                  <div className="text-xs sm:text-sm lg:text-[15px] xl:text-base text-gray-500 truncate">
                    Add guests
                  </div>
                </button>

                <button
                  type="button"
                  aria-label="Search"
                  onClick={() => setActiveField(null)}
                  className="ml-2 flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 xl:w-[52px] xl:h-[52px] rounded-full bg-[#FF385C] hover:bg-[#E0314F] text-white shrink-0 transition-colors cursor-pointer"
                >
                  <Search
                    className="w-4 h-4 sm:w-5 sm:h-5 lg:w-[22px] lg:h-[22px]"
                    strokeWidth={2.5}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Log in or sign up Modal */}
      {isAuthOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-modal-title"
          onClick={() => setIsAuthOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 px-4 py-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-[480px] sm:max-w-[500px] min-h-[460px] sm:min-h-[520px] flex-col justify-center rounded-3xl bg-white px-6 py-12 sm:px-9 sm:py-14 shadow-2xl"
          >
            <button
              type="button"
              aria-label="Close modal"
              onClick={() => setIsAuthOpen(false)}
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-col items-center">
              <AirbnbMark />
              <h2
                id="auth-modal-title"
                className="mt-5 text-xl sm:text-2xl font-bold text-gray-900"
              >
                Log in or sign up
              </h2>
            </div>

            <form onSubmit={handleAuthSubmit} className="mt-8 space-y-5">
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Phone number or email"
                className="w-full h-14 rounded-xl border border-gray-300 px-4 text-sm sm:text-base text-gray-900 placeholder:text-gray-400 focus:border-gray-900 focus:outline-none"
              />

              <button
                type="submit"
                className="w-full h-13 rounded-xl bg-[#E61E4D] hover:bg-[#D70466] text-sm sm:text-base font-semibold text-white transition-colors cursor-pointer"
              >
                Continue
              </button>
            </form>

            <div className="my-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-xs font-medium text-gray-500">or</span>
              <div className="h-px flex-1 bg-gray-200" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => console.log("Continue with Google")}
                className="flex h-13 items-center justify-center rounded-xl border border-gray-300 bg-white hover:bg-gray-50 transition-colors cursor-pointer"
                aria-label="Continue with Google"
              >
                <GoogleMark />
              </button>

              <button
                type="button"
                onClick={() => console.log("Continue with Apple")}
                className="flex h-13 items-center justify-center rounded-xl border border-gray-300 bg-white hover:bg-gray-50 transition-colors cursor-pointer"
                aria-label="Continue with Apple"
              >
                <AppleMark />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Home;