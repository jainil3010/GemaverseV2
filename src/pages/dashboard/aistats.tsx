import React, { useEffect, useState, useCallback, useRef } from "react";
import StatsIndex from "@/components/Stats/StatsIndex";
import useAuth from "../../hooks/useAuth";
import { useSelector } from "react-redux";
import type { AppState } from "@/utils/store";
import { apiFetch } from "@/lib/api";
import { RefreshCw, Clock } from "lucide-react";

const REFRESH_INTERVAL_MS = 3 * 60 * 1000; // 3 minutes

const AIStats = () => {
  const isAuthenticated = useAuth();
  const userId = useSelector((state: AppState) => state.auth.userId);
  const [user, setUser] = useState<any>(null);
  const [overview, setOverview] = useState<any>(null);
  const [timeRemaining, setTimeRemaining] = useState<number>(REFRESH_INTERVAL_MS);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const refreshIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const fetchData = useCallback(async (showLoading = false) => {
    if (!userId) return;
    
    if (showLoading) setIsRefreshing(true);
    
    try {
      const [userData, overviewData] = await Promise.all([
        apiFetch<any>(`/user/getuserdata?uid=${userId}`).catch(() => null),
        apiFetch<any>(`/valorant-aistats/overview?userId=${userId}`).catch(() => null),
      ]);
      
      if (userData) setUser(userData);
      if (overviewData) setOverview(overviewData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      if (showLoading) setIsRefreshing(false);
    }
  }, [userId]);

  // Initial data fetch
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Auto-refresh setup
  useEffect(() => {
    if (!userId) return;

    // Reset countdown timer
    setTimeRemaining(REFRESH_INTERVAL_MS);

    // Clear existing intervals
    if (refreshIntervalRef.current) {
      clearInterval(refreshIntervalRef.current);
    }
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
    }

    // Set up auto-refresh interval (3 minutes)
    refreshIntervalRef.current = setInterval(() => {
      fetchData(true);
      setTimeRemaining(REFRESH_INTERVAL_MS);
    }, REFRESH_INTERVAL_MS);

    // Set up countdown timer (updates every second)
    countdownIntervalRef.current = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1000) {
          return REFRESH_INTERVAL_MS;
        }
        return prev - 1000;
      });
    }, 1000);

    return () => {
      if (refreshIntervalRef.current) {
        clearInterval(refreshIntervalRef.current);
      }
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
      }
    };
  }, [userId, fetchData]);

  const handleManualRefresh = useCallback(() => {
    fetchData(true);
    setTimeRemaining(REFRESH_INTERVAL_MS);
  }, [fetchData]);

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  if (!isAuthenticated) {
    return <>Loading...</>;
  }

  const uiUser = user ? {
    name: user.valorant_name || user.name || "",
    tag: user.valorant_tag || "",
    avatar: (user.valorant_card && (user.valorant_card.small || user.valorant_card.smallIcon || user.valorant_card.icon)) || user.image || "/avatar.png",
  } : null;

  return (
    <StatsIndex 
      user={uiUser} 
      overview={overview}
      onRefresh={handleManualRefresh}
      timeRemaining={timeRemaining}
      isRefreshing={isRefreshing}
    />
  );
};

export default AIStats;
