import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import type { AppState } from "@/utils/store";
import { apiFetch } from "@/lib/api";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";
import Image from "next/image";
import riotId from "../../assets/riotDashboardLogin.svg";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const userId = useSelector((state: AppState) => state.auth.userId);
  const [user, setUser] = useState<any>(null);
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  useEffect(() => {
    if (!userId) return;
    (async () => {
      try {
        const data = await apiFetch<any>(`/user/getuserdata?uid=${userId}`);
        setUser(data);
      } catch (_) {
        // ignore
      }
    })();
  }, [userId]);

  function handleRiotLogin() {
    if (!API_BASE_URL) return;
    window.location.href = `${API_BASE_URL}/auth/riot`;
  }

  return (
    <div className="flex bgImage">
      <div className="w-24 relative min-h-full">
        <div className="md:sticky top-0">
          <DashboardSidebar />
        </div>
      </div>

      <div className="w-full relative bgOverlay">
        {/* Top banners */}
        <div className="relative isolate flex items-center justify-center gap-x-6 overflow-hidden bg-black px-6 py-2.5 sm:px-3.5 border-b border-gray-800">
          <p className="text-sm sm:text-base leading-6 text-white">
            <strong className="font-semibold">We&apos;re on Google Play (Beta)</strong>
            <span className="mx-2">•</span>
            Try our Android app now.
          </p>
          <button
            onClick={() => window.open('https://play.google.com/store/apps/details?id=in.gemaverse.twa', '_blank')}
            className="flex items-end bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              xmlSpace="preserve"
              className='w-8 h-8 mr-2'
              viewBox="0 0 92 92"
            >
              <path fill="none" d="M0 0h96v96H0z" />
              <path fill="#EA4335" d="M46.884 45.762 10.337 84.18a.745.745 0 0 0 .006.023c1.121 4.171 4.967 7.243 9.534 7.243a9.918 9.918 0 0 0 5.008-1.346l.116-.069 41.138-23.509-19.255-20.76z" />
              <path fill="#FBBC04" d="m83.858 39.22-.035-.023-17.76-10.198-20.009 17.635 20.079 19.883L83.8 56.422c3.097-1.657 5.2-4.89 5.2-8.618 0-3.705-2.074-6.921-5.142-8.584z" />
              <path fill="#4285F4" d="M10.335 11.264A9.54 9.54 0 0 0 10 13.78v67.886c.036.974.115 1.715.337 2.514l37.804-37.434-37.806-35.482z" />
              <path fill="#34A853" d="m47.154 47.723 18.915-18.73L24.978 5.398A9.962 9.962 0 0 0 19.877 4c-4.567 0-8.419 3.078-9.54 7.255l-.002.01 36.819 36.458z" />
            </svg>
            <div className="flex flex-col items-start text-left">
              <span className="text-xs">Get it on</span>
              <span className="text-xs font-semibold">Google Play</span>
            </div>
          </button>
        </div>

        {!user?.valorant_connect && (
          <div className="relative isolate flex items-center justify-between gap-x-6 overflow-hidden bg-black px-6 py-2.5 sm:px-3.5 border-b border-gray-800">
            <p className="text-sm sm:text-base leading-6 text-white">
              <strong className="font-semibold">Connect Riot</strong>
              <span className="mx-2">•</span>
              Authenticate your Valorant account to unlock AI insights.
            </p>
            <button
              onClick={handleRiotLogin}
              className="dashBoardRedBtn flex items-center justify-center text-white uppercase px-3 py-1"
            >
              Authenticate with Riot
              <span aria-hidden="true" className="ml-2">
                <Image
                  onClick={handleRiotLogin}
                  src={riotId}
                  alt="Riot Logo"
                  className="cursor-pointer w-6"
                />
              </span>
            </button>
          </div>
        )}

        <DashboardNavbar user={user} />
        <br />
        {children}
      </div>
    </div>
  );
};

export default DashboardLayout;