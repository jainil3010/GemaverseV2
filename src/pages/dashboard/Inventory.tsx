import React, { useEffect } from "react";
import DashboardSidebar from "../../components/dashboard/DashboardSidebar";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";
import InventoryIndex from "@/components/inventory/InventoryIndex";
import { logEvent } from "firebase/analytics";
import { analytics } from "@/utils/firebase";

const Inventory = ({user}:{user:any}) => {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_IS_PRODUCTION === "true" && analytics) {
      logEvent(analytics, "page_view", { page_title: "Inventory Page" });
    }
  }, []);

  return (
    <div className="flex bgImage">
      <div className="w-24 relative min-h-full">
        <div className="md:sticky top-0">
          <DashboardSidebar />
        </div>
      </div>

      <div className="w-full relative bgOverlay">
        <div className="mb-8 md:mb-1">
          <DashboardNavbar user={user} />
        </div>
        <br />
        <InventoryIndex />
      </div>
    </div>
  );
};

export default Inventory;
