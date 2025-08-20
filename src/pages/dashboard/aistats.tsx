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
  const [overview, setOverview] = useState<any>(null);

  useEffect(() => {
    if (!userId) return;
    (async () => {
      try {
        const data = await apiFetch<any>(`/user/getuserdata?uid=${userId}`);
        setUser(data);
      } catch (_) {
        // ignore
      }
      try {
        const ov = await apiFetch<any>(`/valorant-aistats/overview?userId=${userId}`);
        setOverview(ov);
      } catch (_) {
        // ignore
      }
    })();
  }, [userId]);

  if (!isAuthenticated) {
    return <>Loading...</>;
  }

  const uiUser = user ? {
    name: user.valorant_name || user.name || "",
    tag: user.valorant_tag || "",
    avatar: (user.valorant_card && (user.valorant_card.small || user.valorant_card.smallIcon || user.valorant_card.icon)) || user.image || "/avatar.png",
  } : null;

  return <StatsIndex user={uiUser} overview={overview} />;
};

export default AIStats;
