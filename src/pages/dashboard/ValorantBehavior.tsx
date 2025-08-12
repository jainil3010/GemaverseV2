import React, { useEffect } from "react";
import BehaviorPage from "@/pages/valorant/behavior";
import { logEvent } from "firebase/analytics";
import { analytics } from "@/utils/firebase";

const ValorantBehavior = () => {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_IS_PRODUCTION === "true" && analytics) {
      logEvent(analytics, "page_view", {
        page_title: "Valorant Behavior Page",
      });
    }
  }, []);

  return <BehaviorPage />;
};

export default ValorantBehavior;


