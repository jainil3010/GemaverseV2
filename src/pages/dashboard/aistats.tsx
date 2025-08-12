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
    return <>Loading...</>;
  }

  return <StatsIndex user={user} />;
};

export default AIStats;
