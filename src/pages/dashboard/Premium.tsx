import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import DashboardSidebar from "../../components/dashboard/DashboardSidebar";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";
import { logEvent } from "firebase/analytics";
import { analytics } from "@/utils/firebase";

const PremiumIndex = dynamic(() => import("@/components/premium/PremiumIndex"), { ssr: false });

const Premium = ({user}:{user:any}) => {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_IS_PRODUCTION === "true" && analytics) {
      logEvent(analytics, "page_view", { page_title: "Premium Page" });
    }
  }, []);

  return (
    <div className="flex bgImage">
      <div className="w-24 relative min-h-full">
        <div className="md:sticky top-0">
          <DashboardSidebar />
        </div>
      </div>

      <div className="w-full relative -left-[3.2rem] bgOverlay md:top-0 md:-left-0 ">
        <div className="mb-8 md:mb-1">
          <DashboardNavbar user={user} />
        </div>
        <br />
        <PremiumIndex />
      </div>
    </div>
  );
};

export default Premium;
