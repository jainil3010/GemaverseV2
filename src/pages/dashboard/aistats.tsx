import DashboardSidebar from "../../components/dashboard/DashboardSidebar";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";
import React, { useEffect, useState } from "react";
import StatsIndex from "@/components/Stats/StatsIndex";
import useAuth from "../../hooks/useAuth";
import { useSelector } from "react-redux";
import type { AppState } from "@/utils/store";
import { apiFetch } from "@/lib/api";

const AIStats = () => {
  const isAuthenticated = useAuth();
  const userId = useSelector((state: AppState) => state.auth.userId);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    if (!userId) return;
    (async () => {
      try {
        const data = await apiFetch<any>(`/user/getuserdata?uid=${userId}`);
        setUser(data);
      } catch (_) {
        // ignore
      }
    })();
  }, [userId]);

  if (!isAuthenticated) {
    return <>Loading...</>; // Or a loading spinner
  }
  return (
    <div className="flex bgImage">
      <div className="w-24 relative min-h-full">
        <div className="md:sticky top-0">
          <DashboardSidebar />
        </div>
      </div>

      <div className="w-full relative bgOverlay -left-[3.5rem] md:top-0 md:-left-0 ">
        <DashboardNavbar user={user} />
        <br />
        <StatsIndex user={user} />
      </div>
    </div>
  );
};

export default AIStats;
