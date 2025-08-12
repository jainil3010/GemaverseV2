import React, { useEffect } from "react";
import InventoryIndex from "@/components/inventory/InventoryIndex";
import { logEvent } from "firebase/analytics";
import { analytics } from "@/utils/firebase";

const Inventory = () => {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_IS_PRODUCTION === "true" && analytics) {
      logEvent(analytics, "page_view", { page_title: "Inventory Page" });
    }
  }, []);

  return <InventoryIndex />;
};

export default Inventory;
