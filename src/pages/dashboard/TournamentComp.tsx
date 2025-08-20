import React, { useEffect } from "react";
import Tournamentindexcomp from "@/components/Tournament/Tournamentindexcomp";
import { logEvent } from "firebase/analytics";
import { analytics } from "@/utils/firebase";

const TournamentComp = () => {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_IS_PRODUCTION === "true" && analytics) {
      logEvent(analytics, "page_view", {
        page_title: "Tournament Dashboard Page",
      });
    }
  }, []);
  return <Tournamentindexcomp />;
}

export default TournamentComp;
