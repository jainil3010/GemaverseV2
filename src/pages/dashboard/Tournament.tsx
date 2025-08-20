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
  return <TournamentIndex />;
};

export default Tournament;
