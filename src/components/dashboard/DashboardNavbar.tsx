import React, { useEffect, useState } from "react";
import Image from "next/image";
import coins from "../../assets/solochallengeCoin.svg";
import Link from "next/link";
import UserProfile from "../../assets/megaPrizeUserIon.png";
import { AppState } from "@/utils/store";
import { useSelector } from "react-redux";
import { apiFetch } from "@/lib/api";
import { MessageSquare, ExternalLink } from "lucide-react";

interface DashboardNavbarProps {
  user: any | null;
}

const DashboardNavbar: React.FC<DashboardNavbarProps> = ({ user }) => {
  const [userdata, setUserdata] = useState<any>(null);
  const userId = useSelector((state: AppState) => state.auth.userId);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const data = await apiFetch<any>(`/user/getuserdata?uid=${userId}`);
        setUserdata(data);
      } catch (error) {
        console.error("Error fetching users data:", error);
      }
    };
    fetchUserData();
  }, [userId]);

  const displayUser = user || userdata;

  return (
    <div className="w-full">
      <div className="flex justify-end items-center gap-4">
        <button
          onClick={() => window.open('https://gemaverse.userjot.com/', '_blank', 'noopener,noreferrer')}
          className="flex items-center gap-2 px-4 py-2 glass-card-subtle hover:bg-purple-500/20 border border-purple-500/30 rounded-lg transition-all text-sm text-gray-300 hover:text-white"
          title="Share your feedback"
        >
          <MessageSquare className="w-4 h-4" />
          <span className="hidden sm:inline">Feedback</span>
          <ExternalLink className="w-3 h-3" />
        </button>
        <Link href={"/dashboard/Profile"}>
          <div className="navbar-profile-modern group cursor-pointer">
            <div className="flex flex-col items-end">
              {displayUser && (
                <>
                  <p className="text-white font-medium text-sm tracking-wide">
                    {displayUser.name}
                  </p>
                  <div className="flex items-center gap-1.5">
                    <Image src={coins} alt="coins" className="w-4 h-4" />
                    <span className="text-xs text-purple-300 font-semibold">
                      {displayUser.tokens?.toLocaleString() || 0}
                    </span>
                  </div>
                </>
              )}
            </div>
            
            {/* Avatar with gradient border */}
            <div className={`${displayUser?.premium ? "avatar-modern" : ""}`}>
              {displayUser?.premium ? (
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full animate-pulse opacity-50 blur-sm" />
                  {displayUser?.image ? (
                    <Image
                      src={displayUser.image}
                      height={40}
                      width={40}
                      className="rounded-full relative z-10 border-2 border-[#151515]"
                      alt="User Profile"
                    />
                  ) : (
                    <Image
                      src={UserProfile}
                      height={40}
                      width={40}
                      className="rounded-full relative z-10 border-2 border-[#151515]"
                      alt="Default Profile"
                    />
                  )}
                  {/* Premium badge */}
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full flex items-center justify-center z-20">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                </div>
              ) : (
                <div className="relative">
                  {displayUser?.image ? (
                    <Image
                      src={displayUser.image}
                      height={40}
                      width={40}
                      className="w-10 h-10 rounded-full object-cover border-2 border-white/10 group-hover:border-purple-500/50 transition-colors"
                      alt="User Profile"
                    />
                  ) : (
                    <Image
                      src={UserProfile}
                      height={40}
                      width={40}
                      className="w-10 h-10 rounded-full object-cover border-2 border-white/10 group-hover:border-purple-500/50 transition-colors"
                      alt="Default Profile"
                    />
                  )}
                </div>
              )}
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default DashboardNavbar;
