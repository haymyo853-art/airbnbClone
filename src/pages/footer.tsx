import { Globe, ChevronDown } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full bg-white border-t border-gray-200">
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14 py-3 sm:py-3.5 xl:py-4 flex flex-col-reverse md:flex-row items-center justify-between font-[400] leading-[18px] gap-3 md:gap-4 text-xs sm:text-[14px] lg:text-sm text-[rgb(34,34,34)]">
        {/* ဘယ်ဘက် - Copyright & Links */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-2 gap-y-1">
          <span>© 2024 Airbnb, Inc.</span>
          <span className="text-gray-400">·</span>
          <a href="#" className="hover:underline">
            Privacy
          </a>
          <span className="text-gray-400">·</span>
          <a href="#" className="hover:underline">
            Terms
          </a>
          <span className="text-gray-400">·</span>
          <a href="#" className="hover:underline">
            Sitemap
          </a>
        </div>

        {/* ညာဘက် - Language / Currency / Support */}
        <div className="flex flex-wrap items-center justify-center md:justify-end gap-4 text-[14px] leading-[18px] sm:gap-5 lg:gap-6 font-medium text-[rgb(34,34,34)]">
          <button
            type="button"
            className="flex items-center gap-1.5 hover:underline cursor-pointer"
          >
            <Globe className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            <span>English (CA)</span>
          </button>

          <button
            type="button"
            className="flex items-center gap-1 hover:underline cursor-pointer"
          >
            <span>$ CAD</span>
          </button>

          <button
            type="button"
            className="flex items-center gap-1 hover:underline cursor-pointer"
          >
            <span>Support &amp; resources</span>
            <ChevronDown className="w-4 h-4 shrink-0" strokeWidth={2} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;