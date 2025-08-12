import React, { useEffect } from "react";
import dynamic from "next/dynamic";
import { logEvent } from "firebase/analytics";
import { analytics } from "@/utils/firebase";

const PremiumIndex = dynamic(() => import("@/components/premium/PremiumIndex"), { ssr: false });

const Premium = () => {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_IS_PRODUCTION === "true" && analytics) {
      logEvent(analytics, "page_view", { page_title: "Premium Page" });
    }
  }, []);

  return <PremiumIndex />;
};

export default Premium;
