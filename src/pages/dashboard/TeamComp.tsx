import React, { useEffect } from "react";
import Teamindexcomp from "@/components/Team/Teamindexcomp";
import { logEvent } from "firebase/analytics";
import { analytics } from "@/utils/firebase";

const TeamComp = () => {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_IS_PRODUCTION === "true" && analytics) {
      logEvent(analytics, "page_view", { page_title: "Team Dashboard Page" });
    }
  }, []);
  return <Teamindexcomp />;
}

export default TeamComp;
