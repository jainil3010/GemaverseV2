import React, { useEffect } from "react";
import MarketplaceIndex from "@/components/marketplace/MarketplaceIndex";
import { logEvent } from "firebase/analytics";
import { analytics } from "@/utils/firebase";

const Marketplace = () => {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_IS_PRODUCTION === "true" && analytics) {
      logEvent(analytics, "page_view", { page_title: "Marketplace Page" });
    }
  }, []);

  return <MarketplaceIndex />;
};

export default Marketplace;
