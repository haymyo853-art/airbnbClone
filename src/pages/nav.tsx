import { useEffect, useRef, useState } from "react";
import { navLinks } from "../types/navLink";
import { Link } from "@tanstack/react-router";
import { Globe, HelpCircle, Menu, Search } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useAuth } from "../context/AuthContext";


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

const Home = () => {
  const { user, isAuthenticated, openAuthModal, logout } = useAuth();
  const [activeTab, setActiveTab] = useState(navLinks[0]?.title);
  const [activeField, setActiveField] = useState<SearchField>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isLoading] = useState(false);
  const menuWrapperRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  const displayName =
    user?.name?.trim() || user?.email?.split("@")[0] || "Account";
  const initial = displayName.charAt(0).toUpperCase();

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

  return (
    <header
      ref={headerRef}
      className="w-full bg-white border-b border-gray-200 sticky top-0 z-40"
    >
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14 2xl:px-16 pt-1.5 pb-4 sm:pt-2 sm:pb-5">
        <nav className="w-full flex items-center justify-between gap-4 h-14 md:h-[72px] lg:h-[82px]">
          <Link to="/" className="shrink-0 flex items-center">
            <img
              src="/Frame.svg"
              alt="Airbnb"
              className="w-[88px] sm:w-24 md:w-28 lg:w-[124px] xl:w-[138px] 2xl:w-[148px]"
            />
          </Link>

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

          <div
            ref={menuWrapperRef}
            className="relative flex items-center justify-end gap-1.5 sm:gap-2 lg:gap-3 shrink-0"
          >
            {!isAuthenticated && (
              <button
                type="button"
                className="hidden sm:inline-flex items-center px-2.5 lg:px-3.5 py-2 rounded-full text-sm md:text-[15px] xl:text-base 2xl:text-[17px] font-semibold text-gray-800 hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                Become a host
              </button>
            )}

            <button
              type="button"
              aria-label="Account"
              onClick={() => {
                if (!isAuthenticated) {
                  setIsMenuOpen(false);
                  openAuthModal({ mode: "login" });
                } else {
                  setIsMenuOpen((prev) => !prev);
                }
              }}
              className={
                isAuthenticated
                  ? "flex h-11 lg:h-12 items-center gap-2.5 rounded-full bg-[#F2F2F2] hover:bg-[#E6E6E6] pl-1.5 pr-3.5 text-[#222222] transition-colors cursor-pointer max-w-[190px]"
                  : "flex h-11 w-11 lg:h-12 lg:w-12 items-center justify-center rounded-full bg-[#F2F2F2] hover:bg-[#E6E6E6] text-[#222222] transition-colors cursor-pointer"
              }
            >
              {isAuthenticated ? (
                <>
                  <span className="flex h-8 w-8 lg:h-9 lg:w-9 shrink-0 items-center justify-center rounded-full bg-[#FF385C] text-xs lg:text-sm font-semibold text-white">
                    {initial}
                  </span>
                  <span className="truncate text-sm font-semibold text-gray-900">
                    {displayName}
                  </span>
                </>
              ) : (
                <UserCircleOutline />
              )}
            </button>

            <button
              type="button"
              aria-label="Menu"
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((prev) => !prev)}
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
                {isAuthenticated && user && (
                  <>
                    <div className="px-4 py-2.5">
                      <div className="truncate text-sm font-semibold text-gray-900">
                        {displayName}
                      </div>
                      {user.email && (
                        <div className="truncate text-xs text-gray-500">
                          {user.email}
                        </div>
                      )}
                    </div>
                    <div className="mx-4 my-1.5 border-t border-gray-200" />
                  </>
                )}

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

                {isAuthenticated ? (
                  <button
                    type="button"
                    role="menuitem"
                    disabled={isLoggingOut}
                    onClick={async () => {
                      if (isLoggingOut) return;
                      setIsLoggingOut(true);
                      setIsMenuOpen(false);
                      setActiveField(null);
                      try {
                        await logout();
                      } finally {
                        setIsLoggingOut(false);
                      }
                    }}
                    className="flex w-full items-center px-4 py-3 text-left text-sm font-medium text-[#E61E4D] hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {isLoggingOut ? "Logging out..." : "Log out"}
                  </button>
                ) : (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setIsMenuOpen(false);
                      openAuthModal({ mode: "login" });
                    }}
                    className="flex w-full items-center px-4 py-3 text-left text-sm font-medium text-gray-900 hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    Log in or sign up
                  </button>
                )}
              </div>
            )}
          </div>
        </nav>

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

        <div className="mt-3 sm:mt-4 mx-auto w-full max-w-[366px] sm:max-w-[720px] md:max-w-[860px] lg:max-w-[1040px] xl:max-w-[1160px] 2xl:max-w-[1280px]">
          <div className="flex items-center h-[56px] sm:h-[62px] lg:h-[68px] xl:h-[72px] bg-white border border-gray-200 rounded-full shadow-[0_4px_16px_rgba(0,0,0,0.08)]">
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
  );
};

export default Home;