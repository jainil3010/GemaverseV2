import React, { useEffect } from "react";
import TeamIndex from "@/components/Team/TeamIndex";
import { logEvent } from "firebase/analytics";
import { analytics } from "@/utils/firebase";

const Team = () => {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_IS_PRODUCTION === "true" && analytics) {
      logEvent(analytics, "page_view", { page_title: "Team search Page" });
    }
  }, []);
  return <TeamIndex />;
};

export default Team;
