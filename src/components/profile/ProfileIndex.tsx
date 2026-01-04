import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Crown, Gamepad2, Trophy, Zap, Calendar, Coins, Award, User, Link2, History, BarChart3 } from "lucide-react";
import Valorantlogo from "../../assets/CITYPNG 1.png";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import { AppState } from "@/utils/store";
import { apiFetch } from "@/lib/api";

const ProfileIndex = () => {
  const router = useRouter();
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
        console.error("Error fetching users data:", error);
      }
      try {
        const lastFive = await apiFetch<any>(`/user/getuserlastfivedata?uid=${userId}`);
        setUserLastFiveData(lastFive);
      } catch (error) {
        console.error("Error fetching users stats:", error);
      }
      try {
        const history = await apiFetch<any>(`/user/getchallengehistory?uid=${userId}`);
        setChallengeHistory(history);
      } catch (error) {
        console.error("Error fetching users challenge data:", error);
      }
    };
    fetchAll();
  }, [userId]);

  useEffect(() => {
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
    <div className="relative min-h-screen text-white px-4 md:px-8 lg:px-12 py-6">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="orb-purple top-20 left-10 opacity-30" />
        <div className="orb-cyan bottom-40 right-20 opacity-25" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto space-y-6">
        {/* Profile Header */}
        <div className={`glass-card p-6 ${profileBanner === "gold" ? "border-yellow-500/30" : profileBanner === "neon" ? "border-pink-500/30" : "border-purple-500/30"}`}>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className={`relative w-20 h-20 rounded-full overflow-hidden ${userData?.premium ? "p-[3px] bg-gradient-to-tr from-yellow-400 via-yellow-200 to-yellow-500" : "border-2 border-purple-500/50"}`}>
                <div className="w-full h-full rounded-full overflow-hidden bg-gray-900">
                  {userData?.image ? (
                    <Image src={userData.image} alt="" width={80} height={80} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-purple-600 to-cyan-600 flex items-center justify-center">
                      <User className="w-8 h-8 text-white/70" />
                    </div>
                  )}
                </div>
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-bold text-white">{userData?.name}</h1>
                  {userData?.premium && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 text-xs">
                      <Crown className="w-3 h-3" />
                      Premium
                    </span>
                  )}
                </div>
                {userData?.valorant_connect && (
                  <div className="flex items-center gap-2 mt-1 text-gray-400 text-sm">
                    <Image src={Valorantlogo} alt="Valorant" className="w-4 h-4" />
                    <span>Playing as {userData.valorant_name}#{userData.valorant_tag}</span>
                  </div>
                )}
              </div>
            </div>
            {!userData?.premium && (
              <Link href="/dashboard/Premium" className="btn-modern-primary">
                Upgrade to Premium
              </Link>
            )}
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
            <div className="glass-card-subtle p-4 text-center">
              <div className="flex items-center justify-center gap-2 text-gray-400 text-xs mb-1">
                <Zap className="w-3 h-3" />
                <span>Streak</span>
              </div>
              <p className="text-2xl font-bold gradient-text">{streakDays}d</p>
            </div>
            <div className="glass-card-subtle p-4 text-center">
              <div className="flex items-center justify-center gap-2 text-gray-400 text-xs mb-1">
                <Crown className="w-3 h-3" />
                <span>Status</span>
              </div>
              <p className="text-2xl font-bold text-white">{userData?.premium ? "Premium" : "Free"}</p>
            </div>
            <div className="glass-card-subtle p-4 text-center">
              <div className="flex items-center justify-center gap-2 text-gray-400 text-xs mb-1">
                <Gamepad2 className="w-3 h-3" />
                <span>Matches</span>
              </div>
              <p className="text-2xl font-bold text-white">{Array.isArray(userLastFiveData) ? userLastFiveData.length : 0}</p>
            </div>
            <div className="glass-card-subtle p-4 text-center">
              <div className="flex items-center justify-center gap-2 text-gray-400 text-xs mb-1">
                <Trophy className="w-3 h-3" />
                <span>Challenges</span>
              </div>
              <p className="text-2xl font-bold text-white">{Array.isArray(challengeHistory) ? challengeHistory.length : 0}</p>
            </div>
          </div>
        </div>

        {/* Token Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glass-card p-6 text-center border-yellow-500/20">
            <div className="flex items-center justify-center gap-2 text-gray-400 text-sm mb-2">
              <Coins className="w-4 h-4 text-yellow-400" />
              <span className="uppercase tracking-wider">Total Tokens</span>
            </div>
            <p className="text-4xl font-bold text-yellow-400">{totalTokens}</p>
          </div>
          <div className="glass-card p-6 text-center border-green-500/20">
            <div className="flex items-center justify-center gap-2 text-gray-400 text-sm mb-2">
              <Coins className="w-4 h-4 text-green-400" />
              <span className="uppercase tracking-wider">Current</span>
            </div>
            <p className="text-4xl font-bold text-green-400">{userData?.tokens || 0}</p>
          </div>
          <div className="glass-card p-6 text-center border-purple-500/20">
            <div className="flex items-center justify-center gap-2 text-gray-400 text-sm mb-2">
              <Coins className="w-4 h-4 text-purple-400" />
              <span className="uppercase tracking-wider">Used</span>
            </div>
            <p className="text-4xl font-bold text-purple-400">{userData?.usedTokens || 0}</p>
          </div>
        </div>

        {/* About & Badges */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 glass-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <User className="w-5 h-5 text-cyan-400" />
              <h2 className="text-gray-400 text-sm font-medium uppercase tracking-wider">About</h2>
            </div>
            <p className="text-gray-300 mb-6">
              {userData?.bio || "No bio yet. Update your details in Settings to personalize your profile."}
            </p>
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Link2 className="w-4 h-4 text-purple-400" />
                <h3 className="text-gray-400 text-xs uppercase tracking-wider">Connected Accounts</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className={`px-3 py-1.5 rounded-full text-xs border ${userData?.valorant_connect ? "border-green-500/30 text-green-400 bg-green-500/10" : "border-gray-700 text-gray-500"}`}>
                  Valorant {userData?.valorant_connect ? "✓" : "×"}
                </span>
                <span className={`px-3 py-1.5 rounded-full text-xs border ${userData?.clash_of_royal_name ? "border-green-500/30 text-green-400 bg-green-500/10" : "border-gray-700 text-gray-500"}`}>
                  Clash Royale {userData?.clash_of_royal_name ? "✓" : "×"}
                </span>
                <span className={`px-3 py-1.5 rounded-full text-xs border ${userData?.brawl_stars_name ? "border-green-500/30 text-green-400 bg-green-500/10" : "border-gray-700 text-gray-500"}`}>
                  Brawl Stars {userData?.brawl_stars_name ? "✓" : "×"}
                </span>
              </div>
            </div>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-yellow-400" />
              <h2 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Badges</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {achievements.map((a) => (
                <div
                  key={a.label}
                  className={`px-3 py-1.5 rounded-full text-xs border ${a.active ? "border-yellow-500/30 text-yellow-400 bg-yellow-500/10" : "border-gray-700/50 text-gray-500"}`}
                >
                  {a.label}
                </div>
              ))}
            </div>
            {!userData?.premium && (
              <Link href="/dashboard/Premium" className="btn-modern-primary w-full mt-4 justify-center">
                Get Premium Badges
              </Link>
            )}
          </div>
        </div>

        {/* Activity History */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Challenge History */}
          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <History className="w-5 h-5 text-purple-400" />
              <h2 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Challenge History</h2>
            </div>
            <div className="grid grid-cols-4 gap-2 text-xs font-semibold text-gray-500 pb-2 border-b border-white/10 mb-2">
              <div>#</div>
              <div>Game</div>
              <div>Tokens</div>
              <div>Date</div>
            </div>
            <div className="space-y-1 max-h-64 overflow-y-auto">
              {challengeHistory?.length > 0 ? (
                challengeHistory.map((item: any, index: number) => {
                  let dateTime = 'N/A';
                  if (item.createdAt) {
                    try {
                      const dateStr = item.createdAt.endsWith('Z') ? item.createdAt.slice(0, -1) : item.createdAt;
                      const date = new Date(dateStr);
                      dateTime = date.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true });
                    } catch (e) {
                      dateTime = 'N/A';
                    }
                  }
                  return (
                    <div key={item._id} className="list-item-modern grid grid-cols-4 gap-2 text-xs">
                      <div className="text-gray-500">#{index + 1}</div>
                      <div className="text-white uppercase">{item.game || 'N/A'}</div>
                      <div className="text-yellow-400">+{item.tokenAwarded || 0}</div>
                      <div className="text-gray-400 text-[10px]">{dateTime}</div>
                    </div>
                  );
                })
              ) : (
                <p className="text-gray-500 text-xs py-4 text-center">No challenges yet</p>
              )}
            </div>
          </div>

          {/* Match History */}
          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="w-5 h-5 text-cyan-400" />
              <h2 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Match History</h2>
            </div>
            <div className="grid grid-cols-4 gap-2 text-xs font-semibold text-gray-500 pb-2 border-b border-white/10 mb-2">
              <div>#</div>
              <div>Date</div>
              <div>Result</div>
              <div>Game</div>
            </div>
            <div className="space-y-1 max-h-64 overflow-y-auto">
              {userLastFiveData?.length > 0 ? (
                userLastFiveData.map((item: any, index: number) => {
                  let matchTime = 'N/A';
                  if (item.matchData?.matchInfo?.gameStartMillis) {
                    try {
                      matchTime = new Date(item.matchData.matchInfo.gameStartMillis).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true });
                    } catch (e) {
                      matchTime = 'N/A';
                    }
                  } else if (item.createdAt) {
                    try {
                      const dateStr = item.createdAt.endsWith('Z') ? item.createdAt.slice(0, -1) : item.createdAt;
                      const date = new Date(dateStr);
                      matchTime = date.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true });
                    } catch (e) {
                      matchTime = 'N/A';
                    }
                  }

                  let matchResult = null;
                  if (item.matchData && userData?.valorant_puuid) {
                    try {
                      const player = item.matchData.players?.find((p: any) => p.puuid === userData.valorant_puuid);
                      if (player && item.matchData.teams) {
                        const userTeam = item.matchData.teams.find((team: any) => team.teamId === player.teamId);
                        if (userTeam) {
                          matchResult = userTeam.won ? 'Win' : 'Loss';
                        }
                      }
                    } catch (e) {}
                  }

                  return (
                    <div key={item.id || index} className="list-item-modern grid grid-cols-4 gap-2 text-xs">
                      <div className="text-gray-500">#{index + 1}</div>
                      <div className="text-gray-400 text-[10px]">{matchTime}</div>
                      {matchResult ? (
                        <div className={`font-semibold ${matchResult === 'Win' ? 'text-green-400' : 'text-red-400'}`}>{matchResult}</div>
                      ) : (
                        <div className="text-gray-600">-</div>
                      )}
                      <div className="text-gray-500">Valorant</div>
                    </div>
                  );
                })
              ) : (
                <p className="text-gray-500 text-xs py-4 text-center">No matches yet</p>
              )}
            </div>
          </div>
        </div>

        {/* Premium CTA */}
        {!userData?.premium && (
          <div className="glass-card p-6 border-purple-500/30 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
                <Crown className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg">Unlock Premium</h3>
                <p className="text-gray-400 text-sm">Get exclusive badges, monthly tokens, and more.</p>
              </div>
            </div>
            <Link href="/dashboard/Premium" className="btn-modern-primary">
              Upgrade Now
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileIndex;
