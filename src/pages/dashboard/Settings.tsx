import React, { useEffect, useState } from "react";
import DashboardSidebar from "../../components/dashboard/DashboardSidebar";
import { IoChevronBackOutline } from "react-icons/io5";
import Link from "next/link";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";
import SettingsIndex from "@/components/settings/SettingsIndex";
import useAuth from "../../hooks/useAuth";
import { logEvent } from "firebase/analytics";
import { analytics } from "@/utils/firebase";

interface UserData {
  userId: string;
  name: string;
  phone: string;
  email: string;
  premium: boolean;
  // Add any additional properties that UserData might have
}

const Settings = () => {
  const [user, setUser] = useState<UserData | null>(null)
  const isAuthenticated = useAuth();
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_IS_PRODUCTION === "true" && analytics) {
      logEvent(analytics, "page_view", { page_title: "Setting Page" });
    }
  }, []);
  if (!isAuthenticated) {
    return <>Loading...</>; // Or a loading spinner
  }
  return (
    <div className="flex bgImage">
      <div className="w-24 relative min-h-full">
        <div className="md:sticky top-0">
          <DashboardSidebar />
        </div>
      </div>

      <div className="w-full relative bgOverlay -left-[2.5rem] md:top-0 md:-left-0 ">
        <div className="mb-8 md:mb-1">
          <DashboardNavbar user={user} />
        </div>
        <br />
        <SettingsIndex user={user} setUser={setUser} />
      </div>
    </div>
  );
};

export default Settings;
