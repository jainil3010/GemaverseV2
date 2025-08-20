import React, { useEffect } from "react";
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
    return <>Loading...</>;
  }

  return <CommunityChallengeIndex />;
};

export default Communitychallenge;
