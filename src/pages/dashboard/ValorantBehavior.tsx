import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";
import React, { useEffect } from "react";
import BehaviorPage from "@/pages/valorant/behavior";
import { logEvent } from "firebase/analytics";
import { analytics } from "@/utils/firebase";

const ValorantBehavior = ({ user }: { user: any }) => {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_IS_PRODUCTION === "true" && analytics) {
      logEvent(analytics, "page_view", {
        page_title: "Valorant Behavior Page",
      });
    }
  }, []);

  return (
    <div className="flex bgImage">
      <div className="relative h-[100vh]">
        <div className="md:sticky top-0">
          <DashboardSidebar />
        </div>
      </div>

      <div className="w-full relative bgOverlay">
        <div className="mb-8 md:mb-1">
          <DashboardNavbar user={user} />
          <br />
          <BehaviorPage />
        </div>
      </div>
    </div>
  );
};

export default ValorantBehavior;


