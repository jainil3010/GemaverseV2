import React, { useEffect } from "react";
import DashboardSidebar from "../../components/dashboard/DashboardSidebar";
import { IoChevronBackOutline } from "react-icons/io5";
import Link from "next/link";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";
import CommunityChallengeIndex from "@/components/communityChallenge/CommunityChallengeIndex";
import useAuth from "../../hooks/useAuth";
import { logEvent } from "firebase/analytics";
import { analytics } from "@/utils/firebase";

const Communitychallenge = () => {
  const isAuthenticated = useAuth();
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_IS_PRODUCTION === "true" && analytics) {
      logEvent(analytics, "page_view", {
        page_title: "Community Challenge Page",
      });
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

      <div className="w-full relative top-4 bgOverlay -left-[2.5rem] md:top-0 md:-left-0 ">
        <div className="mb-8 md:mb-1">
          <DashboardNavbar />
        </div>
        <br />
        <CommunityChallengeIndex />
      </div>
    </div>
  );
};

export default Communitychallenge;
