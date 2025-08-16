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
        <div className="relative isolate flex items-center gap-x-6 overflow-hidden bg-black px-6 py-2.5 sm:px-3.5 border-b border-gray-800">
          <p className="text-sm sm:text-base leading-6 text-white">
            <strong className="font-semibold">We&apos;re on Google Play (Beta)</strong>
            <span className="mx-2">•</span>
            Try our Android app now.
          </p>
          <a
            href="https://play.google.com/store/apps/details?id=in.gemaverse.twa&hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="dashBoardRedBtn text-white px-3 py-1 uppercase"
          >
            Get it on Google Play
          </a>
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