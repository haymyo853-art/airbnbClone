import React from "react";
import { 
  Briefcase, 
  Globe, 
  MessageSquare, 
  Award, 
  Star, 
  ShieldCheck, 
  ShieldAlert 
} from "lucide-react";

interface CoHost {
  name: string;
  avatarUrl: string;
}

interface MeetYourHostProps {
  hostName?: string;
  avatarUrl?: string;
  isSuperhost?: boolean;
  reviewsCount?: number;
  rating?: number;
  yearsHosting?: number;
  work?: string;
  languages?: string[];
  bio?: string;
  coHosts?: CoHost[];
  responseRate?: number;
  responseTime?: string;
}

export const MeetYourHost: React.FC<MeetYourHostProps> = ({
  hostName = "Lily",
  avatarUrl = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200", // ပုံနမူနာ
  isSuperhost = true,
  reviewsCount = 786,
  rating = 4.9,
  yearsHosting = 7,
  work = "business owner",
  languages = ["English", "Thai"],
  bio = "Hello, im Lily . I live and born in Chiangmai . I can help you plan your trip and arrange a private tour for you :)",
  coHosts = [
    { name: "Pui", avatarUrl: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=100" },
    { name: "Sclass", avatarUrl: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&q=80&w=100" },
  ],
  responseRate = 100,
  responseTime = "within an hour",
}) => {
  return (
    <section className="mx-auto w-full max-w-[1170px]  mt-10 px-4 sm:px-6 lg:px-10">
      <h2 className="text-[22px] font-medium leading-[26px] text-[rgb(34,34,34)] mb-6 tracking-tight">Meet your host</h2>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
        
        {/* Left Side: Host Card & Basic Info */}
        <div className="md:col-span-5 space-y-6">
          
          {/* White Host Card */}
         {/* White Host Card */}
<div className="bg-white rounded-3xl p-6 shadow-[0_6px_16px_rgba(0,0,0,0.08)] border border-gray-100 flex items-center justify-between gap-4 w-full max-w-[380px]">
            {/* Host Photo & Name */}
            <div className="flex flex-col items-center flex-1 text-center">
              <div className="relative w-24 h-24 mb-2">
                <img
                  src={avatarUrl}
                  alt={hostName}
                  className="w-full h-full object-cover rounded-full border border-gray-200"
                />
                {isSuperhost && (
                  <div className="absolute bottom-0 right-1 bg-[#E61E4D] text-white p-1 rounded-full shadow-md border-2 border-white">
                    <Award className="w-4 h-4" />
                  </div>
                )}
              </div>
              <h3 className="text-2xl font-bold text-[#222222]">{hostName}</h3>
              {isSuperhost && (
                <div className="flex items-center gap-1 text-xs text-[#5E5E5E] font-medium mt-0.5">
                  <Award className="w-3.5 h-3.5" />
                  Superhost
                </div>
              )}
            </div>

            {/* Stats Column (Divider Lines) */}
            <div className="flex flex-col gap-3 flex-1 pl-4 border-l border-gray-100">
              <div>
                <div className="text-xl font-bold">{reviewsCount}</div>
                <div className="text-[10px] text-[#717171] uppercase tracking-wider font-semibold">Reviews</div>
              </div>
              <hr className="border-gray-100" />
              <div>
                <div className="text-xl font-bold flex items-center gap-1">
                  {rating}
                  <Star className="w-3.5 h-3.5 fill-current text-[#222222]" />
                </div>
                <div className="text-[10px] text-[#717171] uppercase tracking-wider font-semibold">Rating</div>
              </div>
              <hr className="border-gray-100" />
              <div>
                <div className="text-xl font-bold">{yearsHosting}</div>
                <div className="text-[10px] text-[#717171] uppercase tracking-wider font-semibold">Years hosting</div>
              </div>
            </div>
          </div>

          {/* Work & Languages Details */}
          <div className="space-y-4 text-[15px] text-[#222222]">
            <div className="flex items-start gap-3">
              <Briefcase className="w-5 h-5 text-[#222222] mt-0.5 shrink-0" />
              <div>My work: {work}</div>
            </div>
            <div className="flex items-start gap-3">
              <Globe className="w-5 h-5 text-[#222222] mt-0.5 shrink-0" />
              <div>Speaks {languages.join(" and ")}</div>
            </div>
          </div>

          {/* Bio text */}
          <p className="text-[15px] leading-relaxed text-[#222222] whitespace-pre-line max-w-sm">
            {bio}
          </p>
        </div>

        {/* Right Side: Host Badges & Action Info */}
        <div className="md:col-span-7 flex flex-col justify-between space-y-6">
          
          <div className="space-y-6">
            {/* Superhost Badge Text */}
            {isSuperhost && (
              <div className="space-y-1">
                <h4 className="text-[18px] font-medium leading-24px text-[rgb(34,34,34)]">{hostName} is a Superhost</h4>
                <p className="text-[16px] font-[400] leading-[20px] text-[rgb(34,34,34)] max-w-lg">
                  Superhosts are experienced, highly rated hosts who are committed to providing great stays for guests.
                </p>
              </div>
            )}

            {/* Co-hosts section */}
            {coHosts.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-[18px] font-medium leading-24px text-[rgb(34,34,34)]">Co-hosts</h4>
                <div className="flex flex-wrap gap-4 items-center">
                  {coHosts.map((coHost, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <img
                        src={coHost.avatarUrl}
                        alt={coHost.name}
                        className="w-9 h-9 rounded-full object-cover border border-gray-100"
                      />
                      <span className="text-[16px] font-[400] leading-[20px] text-[rgb(34,34,34)] max-w-lg">{coHost.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Host Details Response Rate */}
            <div className="space-y-2 pt-2">
              <h4 className="text-[18px] font-medium leading-24px text-[rgb(34,34,34)]">Host details</h4>
              <div className="text-[16px] font-[400] leading-[20px] text-[rgb(34,34,34)] space-y-0.5">
                <p>Response rate: {responseRate}%</p>
                <p>Responds {responseTime}</p>
              </div>
            </div>

            {/* Message host Button */}
            <div className="pt-2">
              <button className="px-7 py-3 bg-gray-200  text-[rgb(34,34,34)] font-medium rounded-xl text-[16px] leading-5 transition duration-150 shadow-sm active:scale-95">
                Message host
              </button>
            </div>
          </div>

          {/* Protection Notice at the bottom */}
          <div className="pt-6 border-t border-gray-200 mt-6">
            <div className="flex items-start gap-3 text-[12px] font-[400] text-[rgb(108,108,108)] leading-[16px] max-w-lg">
              <div className="w-6 h-6 shrink-0 text-[#E61E4D]">
                <ShieldCheck className="w-5 h-5 stroke-1" />
              </div>
              <p>
                To help protect your payment, always use Airbnb to send money and communicate with hosts.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default MeetYourHost;