import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { MdWorkspacePremium } from "react-icons/md";
import { FaCrown } from "react-icons/fa";
import Valorantlogo from "../../assets/CITYPNG 1.png";
import { NextRouter, useRouter } from "next/router";
import { useSelector } from "react-redux";
import { AppState } from "@/utils/store";
import { apiFetch } from "@/lib/api";

const AIDeepAnalysis = dynamic(() => import("./AIDeepAnalysis"), { ssr: false });

const ProfileIndex = () => {
  const router: NextRouter = useRouter();
  const userId = useSelector((state: AppState) => state.auth.userId);
  const [userData, setUserData] = useState<any>();
  const [totalTokens, setTotalTokens] = useState<number>(0);
  const [userLastFiveData, setUserLastFiveData] = useState<any>();
  const [challengeHistory, setChallengeHistory] = useState<any>();
  const [streakDays, setStreakDays] = useState<number>(0);
  const [profileBanner, setProfileBanner] = useState<string>("default");

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const data = await apiFetch<any>(`/user/getuserdata?uid=${userId}`);
        setUserData(data);
        setTotalTokens((data?.usedTokens || 0) + (data?.tokens || 0));
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error("Error fetching users data:", error);
      }
      try {
        const lastFive = await apiFetch<any>(`/user/getuserlastfivedata?uid=${userId}`);
        setUserLastFiveData(lastFive);
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error("Error fetching users stats:", error);
      }
      try {
        const history = await apiFetch<any>(`/user/getchallengehistory?uid=${userId}`);
        setChallengeHistory(history);
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error("Error fetching users challenge data:", error);
      }
    };
    fetchAll();
  }, [userId]);

  useEffect(() => {
    // Load saved/remote preferences for banner
    const fetchPrefs = async () => {
      try {
        const prefs = await apiFetch<any>(`/user/get-preferences?uid=${userId}`);
        if (prefs?.profileBanner) setProfileBanner(prefs.profileBanner);
      } catch (_) {
        if (typeof window !== "undefined") {
          const localBanner = window.localStorage.getItem("pref_profile_banner");
          if (localBanner) setProfileBanner(localBanner);
        }
      }
    };
    if (userId) fetchPrefs();
  }, [userId]);

  useEffect(() => {
    // Compute current activity streak in days based on challenge history dates
    try {
      if (!challengeHistory || !Array.isArray(challengeHistory)) {
        setStreakDays(0);
        return;
      }
      const uniqueDays = new Set<string>();
      challengeHistory.forEach((item: any) => {
        if (item?.createdAt) {
          const d = new Date(item.createdAt);
          const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
          uniqueDays.add(key);
        }
      });
      let streak = 0;
      const today = new Date();
      for (let i = 0; i < 365; i++) {
        const d = new Date(today.getTime());
        d.setDate(today.getDate() - i);
        const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
        if (uniqueDays.has(key)) {
          streak += 1;
        } else {
          break;
        }
      }
      setStreakDays(streak);
    } catch (e) {
      setStreakDays(0);
    }
  }, [challengeHistory]);

  const achievements: { label: string; active: boolean }[] = useMemo(() => {
    const totalMatches = Array.isArray(userLastFiveData) ? userLastFiveData.length : 0;
    const challenges = Array.isArray(challengeHistory) ? challengeHistory.length : 0;
    const tokens = Number(totalTokens || 0);
    const valorantLinked = Boolean(userData?.valorant_connect);
    return [
      { label: "Getting Started", active: tokens >= 10 },
      { label: "Token Collector", active: tokens >= 100 },
      { label: "Challenger", active: challenges >= 10 },
      { label: "Match Grinder", active: totalMatches >= 5 },
      { label: "Valorant Linked", active: valorantLinked },
    ];
  }, [userLastFiveData, challengeHistory, totalTokens, userData?.valorant_connect]);

  return (
    <div className="p-4 text-white">
      {/* Header */}
      <div className={`p-4 rounded-lg border border-gray-800 ${profileBanner === "gold" ? "bg-gradient-to-r from-yellow-900/30 to-yellow-700/10" : profileBanner === "neon" ? "bg-gradient-to-r from-fuchsia-900/30 to-cyan-900/20" : profileBanner === "valorant" ? "bg-gradient-to-r from-[#0F1923] to-[#1A1A27]" : "bg-gradient-to-r from-[#0F1923] to-[#1A1A27]"}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`w-16 h-16 rounded-full overflow-hidden ${userData?.premium ? "p-[2px] bg-gradient-to-tr from-yellow-400 via-yellow-200 to-yellow-500" : "border border-gray-700"}`}>
              <div className="w-full h-full rounded-full overflow-hidden">
                {userData?.image ? (
                  <Image src={userData?.image} alt="" width={64} height={64} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gray-700" />
                )}
              </div>
            </div>
            <div>
              <p className="text-white text-xl font-semibold uppercase flex items-center gap-2">
                {userData?.name}
                {userData?.premium && (
                  <span className="inline-flex items-center gap-1 text-yellow-400 text-xs uppercase">
                    <FaCrown className="text-yellow-400" /> Premium
                  </span>
                )}
              </p>
              {userData?.valorant_connect && (
                <div className="flex items-center gap-2 text-gray-300 text-xs">
                  <Image src={Valorantlogo} alt="Valorant Logo" />
                  <span>Playing as {userData?.valorant_name}#{userData?.valorant_tag}</span>
                </div>
              )}
            </div>
          </div>
          {userData?.premium ? (
            <div className="flex items-center gap-2 text-yellow-400 text-sm">
              <MdWorkspacePremium className="text-xl" />
              <span>Premium Member</span>
            </div>
          ) : (
            <Link href="/dashboard/Premium" className="dashBoardRedBtn text-white px-3 py-1 uppercase">
              Upgrade to Premium
            </Link>
          )}
        </div>
        {/* Quick stats row under header */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
          <div className="bg-[#10131a] rounded-lg p-3 border border-gray-800 text-center">
            <p className="text-gray-400 text-[10px]">CURRENT STREAK</p>
            <p className="text-xl font-bold">{streakDays}d</p>
          </div>
          <div className="bg-[#10131a] rounded-lg p-3 border border-gray-800 text-center">
            <p className="text-gray-400 text-[10px]">PREMIUM STATUS</p>
            <p className="text-xl font-bold">{userData?.premium ? "Active" : "Free"}</p>
          </div>
          <div className="bg-[#10131a] rounded-lg p-3 border border-gray-800 text-center">
            <p className="text-gray-400 text-[10px]">MATCHES (RECENT)</p>
            <p className="text-xl font-bold">{Array.isArray(userLastFiveData) ? userLastFiveData.length : 0}</p>
          </div>
          <div className="bg-[#10131a] rounded-lg p-3 border border-gray-800 text-center">
            <p className="text-gray-400 text-[10px]">CHALLENGES</p>
            <p className="text-xl font-bold">{Array.isArray(challengeHistory) ? challengeHistory.length : 0}</p>
          </div>
        </div>
      </div>

      {/* Stats summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800 text-center">
          <p className="text-gray-400 text-xs">TOTAL TOKENS</p>
          <p className="text-3xl font-bold">{totalTokens}</p>
        </div>
        <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800 text-center">
          <p className="text-gray-400 text-xs">CURRENT TOKENS</p>
          <p className="text-3xl font-bold">{userData?.tokens || 0}</p>
        </div>
        <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800 text-center">
          <p className="text-gray-400 text-xs">USED TOKENS</p>
          <p className="text-3xl font-bold">{userData?.usedTokens || 0}</p>
        </div>
      </div>

      {/* About & Badges */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
        <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800 lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-gray-400 text-sm font-medium">ABOUT</h2>
          </div>
          <p className="text-sm text-gray-300">
            {userData?.bio || "No bio yet. Update your details in Settings to personalize your profile."}
          </p>
          <div className="mt-3">
            <h3 className="text-gray-400 text-xs">CONNECTED ACCOUNTS</h3>
            <div className="flex gap-2 mt-2 text-xs">
              <span className={`px-2 py-1 rounded border ${userData?.valorant_connect ? "border-emerald-500 text-emerald-300" : "border-gray-700 text-gray-400"}`}>Valorant {userData?.valorant_connect ? "Linked" : "Not Linked"}</span>
              <span className="px-2 py-1 rounded border border-gray-700 text-gray-400">Clash of Royale {userData?.clash_of_royal_name ? "Linked" : "Not Linked"}</span>
              <span className="px-2 py-1 rounded border border-gray-700 text-gray-400">Brawl Stars {userData?.brawl_stars_name ? "Linked" : "Not Linked"}</span>
            </div>
          </div>
        </div>
        <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-gray-400 text-sm font-medium">BADGES</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {achievements.map((a) => (
              <div key={a.label} className={`text-[11px] px-2 py-1 rounded border ${a.active ? "border-yellow-400 text-yellow-300" : "border-gray-700 text-gray-400"}`}>
                {a.label}
              </div>
            ))}
          </div>
          {!userData?.premium && (
            <div className="mt-4">
              <Link href="/dashboard/Premium" className="dashBoardRedBtn text-white px-3 py-1 uppercase w-full inline-flex justify-center">
                Get Premium Badges
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-gray-400 text-sm font-medium">CHALLENGE HISTORY</h2>
          </div>
          <div className="divide-y divide-gray-800">
            {challengeHistory?.length > 0 ? (
              challengeHistory.map((item: any, index: number) => (
                <div key={item._id} className="py-2 flex items-center justify-between text-xs">
                  <div className="text-gray-400">{index + 1}</div>
                  <div className="flex-1 text-gray-400 ml-2">{item.createdAt}</div>
                  <div className="uppercase text-white">{item.game}</div>
                  <div className="text-yellow-400">{item.tokenAwarded}</div>
                </div>
              ))
            ) : (
              <p className="text-gray-400 text-xs">No Data Available</p>
            )}
          </div>
        </div>
        <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-gray-400 text-sm font-medium">MATCH HISTORY</h2>
          </div>
          <div className="divide-y divide-gray-800">
            {userLastFiveData?.length > 0 ? (
              userLastFiveData.map((item: any, index: number) => (
                <div key={item.id || index} className="py-2 flex items-center justify-between text-xs">
                  <div className="text-gray-400">#{index + 1}</div>
                  <div className="flex-1 text-gray-400 ml-2">{item.matchData?.matchInfo?.gameStartMillis}</div>
                </div>
              ))
            ) : (
              <p className="text-gray-400 text-xs">No Data Available</p>
            )}
          </div>
        </div>
      </div>

      {/* Premium-only extras */}
      {userData?.premium ? (
        <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-yellow-500/20 to-yellow-300/10 rounded-lg p-4 border border-yellow-600/40">
            <h3 className="text-yellow-300 text-sm font-semibold mb-2">Premium Perks</h3>
            <ul className="text-xs text-yellow-100/90 list-disc ml-4 space-y-1">
              <li>+50 Monthly Tokens</li>
              <li>Premium Marketplace Items & discounts</li>
              <li>Priority Support</li>
            </ul>
            <div className="flex gap-2 mt-3">
              <Link href="/dashboard/Communitychallenge" className="dashBoardRedBtn text-white px-3 py-1 uppercase">Premium Challenges</Link>
              <Link href="/dashboard/Tournament" className="dashBoardRedBtn text-white px-3 py-1 uppercase">Tournaments</Link>
            </div>
          </div>
          <div className="lg:col-span-2 bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
            <h3 className="text-gray-400 text-sm font-medium mb-2">AI DEEP ANALYSIS</h3>
            {/* Lazy lightweight embed to avoid SSR chart issues */}
            <p className="text-xs text-gray-400 mb-2">Weekly trends of your recent matches.</p>
            {/* We import dynamically to keep SSR stable; chart will render client-side in this section */}
            {/* eslint-disable-next-line @next/next/no-sync-scripts */}
            <AIDeepAnalysis data={userLastFiveData} />
          </div>
        </div>
      ) : (
        <div className="mt-4 bg-[#1A1A27] rounded-lg p-4 border border-gray-800 flex items-center justify-between">
          <div>
            <h3 className="text-white font-semibold">Unlock Premium</h3>
            <p className="text-gray-400 text-sm">Get badges, AI analysis, monthly tokens, and more.</p>
          </div>
          <Link href="/dashboard/Premium" className="dashBoardRedBtn text-white px-3 py-2 uppercase">Upgrade</Link>
        </div>
      )}

      {/* AI Deep Analysis removed as requested */}
    </div>
  );
};

export default ProfileIndex;
