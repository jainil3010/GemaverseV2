import React, { useEffect } from "react";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import Tournamentindexcomp from "@/components/Tournament/Tournamentindexcomp";
import { logEvent } from "firebase/analytics";
import { analytics } from "@/utils/firebase";

const TournamentComp = ({ user }: { user: any }) => {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_IS_PRODUCTION === "true" && analytics) {
      logEvent(analytics, "page_view", {
        page_title: "Tournament Dashboard Page",
      });
    }
  }, []);
  return (
    <div className="flex bgImage">
      <div className="w-24 relative min-h-full">
        <div className="md:sticky top-0">
          <DashboardSidebar />
        </div>
      </div>

      <div className="w-full relative bgOverlay -left-[3.5rem] md:top-0 md:-left-0 ">
        <DashboardNavbar user={user} />
        <br />
        <Tournamentindexcomp />
      </div>
    </div>
  );
}

export default TournamentComp;
