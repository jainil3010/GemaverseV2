import DashboardSidebar from "../../components/dashboard/DashboardSidebar";
import { IoChevronBackOutline } from "react-icons/io5";
import Link from "next/link";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";
import React, { useEffect } from "react";
import TournamentIndex from "@/components/Tournament/TournamentIndex";
import { logEvent } from "firebase/analytics";
import { analytics } from "@/utils/firebase";

const Tournament = () => {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_IS_PRODUCTION === "true" && analytics) {
      logEvent(analytics, "page_view", {
        page_title: "Tournament search Page",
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
        <DashboardNavbar />
        <br />
        <TournamentIndex />
      </div>
    </div>
  );
};

export default Tournament;
