import React, { useEffect } from "react";
import DashboardSidebar from "../../components/dashboard/DashboardSidebar";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";
import ProfileIndex from "@/components/profile/ProfileIndex";
import useAuth from "../../hooks/useAuth";
import { logEvent } from "firebase/analytics";
import { analytics } from "@/utils/firebase";

const Profile = ({ user }: { user: any }) => {
  const isAuthenticated = useAuth();
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_IS_PRODUCTION === "true" && analytics) {
      logEvent(analytics, "page_view", { page_title: "Profile page" });
    }
  }, []);
  if (!isAuthenticated) {
    return <>Loading...</>; // Or a loading spinner
  }

  return (
    <div className="text-white">
      <div className="flex bgImage">
        <div className="w-24 relative min-h-full">
          <div className="md:sticky top-0">
            <DashboardSidebar />
          </div>
        </div>

        <div className="w-full relative bgOverlay -left-[3.5rem] md:top-0 md:-left-0 ">
          <div className="mb-8 md:mb-1">
            <DashboardNavbar user={user} />
          </div>
          <br />
          <ProfileIndex />
        </div>
      </div>
    </div>
  );
};

export default Profile;
