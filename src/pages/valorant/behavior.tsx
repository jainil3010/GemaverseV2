import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import { checkAuthClientSide } from "@/utils/auth";
import { apiFetch, apiFetchVoid } from "@/lib/api";
import { Tag, Clock, Users, AlertCircle, X, CheckCircle, ArrowLeft } from "lucide-react";
import DashboardLayout from "@/components/layouts/DashboardLayout";

type Player = {
  puuid: string;
  teamId?: string;
  characterId?: string;
  gameName?: string;
  tagLine?: string;
  stats?: { kills?: number; deaths?: number; assists?: number };
};

const LABELS = [
  { key: "GOOD_IGL", text: "Good IGL", color: "from-green-500 to-emerald-500", bgColor: "bg-green-500/20", borderColor: "border-green-500/30", textColor: "text-green-400" },
  { key: "TEAM_PLAYER", text: "Team Player", color: "from-blue-500 to-cyan-500", bgColor: "bg-blue-500/20", borderColor: "border-blue-500/30", textColor: "text-blue-400" },
  { key: "CLUTCH", text: "Clutch", color: "from-purple-500 to-pink-500", bgColor: "bg-purple-500/20", borderColor: "border-purple-500/30", textColor: "text-purple-400" },
  { key: "SMURFING", text: "Smurfing", color: "from-yellow-500 to-orange-500", bgColor: "bg-yellow-500/20", borderColor: "border-yellow-500/30", textColor: "text-yellow-400" },
  { key: "GRIEFING", text: "Griefing", color: "from-red-500 to-rose-500", bgColor: "bg-red-500/20", borderColor: "border-red-500/30", textColor: "text-red-400" },
  { key: "TOXIC", text: "Toxic", color: "from-red-600 to-red-800", bgColor: "bg-red-600/20", borderColor: "border-red-600/30", textColor: "text-red-500" },
];

export default function ValorantBehaviorPage() {
  const router = useRouter();
  const { matchId } = router.query as { matchId?: string };
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL as string;

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [players, setPlayers] = useState<Player[]>([]);
  const [tagging, setTagging] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [myPuuid, setMyPuuid] = useState<string | null>(null);
  const [agentNameById, setAgentNameById] = useState<Record<string, string>>({});
  const [taggedPlayers, setTaggedPlayers] = useState<Set<string>>(new Set());
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  const [matchData, setMatchData] = useState<any>(null);

  useEffect(() => {
    (async () => {
      const { authenticated, userId } = await checkAuthClientSide();
      if (!authenticated) {
        router.push("/");
        return;
      }
      setUserId(userId || null);
    })();
  }, [router]);

  useEffect(() => {
    if (!userId) return;
    (async () => {
      try {
        const user = await apiFetch<any>(`/user/getuserdata?uid=${encodeURIComponent(userId)}`);
        setMyPuuid(user?.valorant_puuid || null);
      } catch (_) {
        // ignore
      }
    })();
  }, [userId]);

  useEffect(() => {
    if (!matchId || !userId) return;
    (async () => {
      setLoading(true);
      try {
        const data = await apiFetch<any>(`/valorant-behavior/match/${encodeURIComponent(matchId)}?taggerUserId=${encodeURIComponent(userId)}`);
        const playersList: Player[] = Array.isArray(data?.match?.matchData?.players)
          ? data.match.matchData.players
          : [];
        setPlayers(playersList);
        setMatchData(data.match);
        
        // Get already tagged players
        const existingTags = Array.isArray(data?.tags) ? data.tags : [];
        const tagged = new Set<string>(existingTags.map((t: any) => t.targetPuuid).filter((puuid: any): puuid is string => typeof puuid === 'string'));
        setTaggedPlayers(tagged);
        
        // Calculate time remaining
        if (data?.match?.createdAt) {
          const matchStoredAt = new Date(data.match.createdAt).getTime();
          const now = Date.now();
          const FIFTEEN_MINUTES_MS = 15 * 60 * 1000;
          const remaining = Math.max(0, FIFTEEN_MINUTES_MS - (now - matchStoredAt));
          setTimeRemaining(remaining);
        }
        
        setError(null);
      } catch (e: any) {
        setError(e?.message || "Error");
      } finally {
        setLoading(false);
      }
    })();
  }, [matchId, userId]);

  // Update time remaining countdown
  useEffect(() => {
    if (timeRemaining === null || timeRemaining <= 0) return;
    
    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev === null || prev <= 1000) return 0;
        return prev - 1000;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timeRemaining]);

  // Fetch Valorant content for mapping IDs → names
  useEffect(() => {
    (async () => {
      try {
        const content = await apiFetch<any>(`/valorant-content?locale=en-US`);
        const byId = content?.byId || {};
        setAgentNameById(byId.agents || {});
      } catch (_) {
        // ignore
      }
    })();
  }, []);

  const handleTag = async (targetPuuid: string, label: string) => {
    if (!userId || !matchId) return;
    // Prevent tagging self using user's Valorant PUUID
    if (myPuuid && targetPuuid === myPuuid) {
      alert("You cannot tag yourself.");
      return;
    }
    setTagging(`${targetPuuid}:${label}`);
    try {
      await apiFetchVoid(`/valorant-behavior/tag`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ matchId, taggerUserId: userId, targetPuuid, label }),
      });
      setTaggedPlayers((prev) => new Set([...Array.from(prev), targetPuuid]));
      // Show success feedback
      const button = document.querySelector(`[data-puuid="${targetPuuid}"][data-label="${label}"]`);
      if (button) {
        button.classList.add("tagged-success");
        setTimeout(() => button.classList.remove("tagged-success"), 2000);
      }
    } catch (e: any) {
      alert(e?.message || "Error submitting tag");
    } finally {
      setTagging(null);
    }
  };

  const teamGroups = useMemo(() => {
    const groups: Record<string, Player[]> = {};
    for (const p of players) {
      const key = p.teamId || "Unknown";
      if (!groups[key]) groups[key] = [];
      groups[key].push(p);
    }
    return groups;
  }, [players]);

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / (60 * 1000));
    const seconds = Math.floor((ms % (60 * 1000)) / 1000);
    return `${minutes}m ${seconds}s`;
  };

  const renderContent = () => {
    if (!matchId) return (
      <div className="px-4 md:px-8 lg:px-16 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="glass-card p-6 text-center">
            <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
            <p className="text-gray-400">Missing matchId</p>
          </div>
        </div>
      </div>
    );

    if (loading) return (
      <div className="px-4 md:px-8 lg:px-16 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="glass-card p-6 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500 mx-auto"></div>
            <p className="text-gray-400 mt-4">Loading match data...</p>
          </div>
        </div>
      </div>
    );

    if (error) return (
      <div className="px-4 md:px-8 lg:px-16 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="glass-card p-6 border-red-500/30">
            <AlertCircle className="w-6 h-6 text-red-400 mb-2" />
            <p className="text-red-400">{error}</p>
          </div>
        </div>
      </div>
    );

    const isTimeExpired = timeRemaining !== null && timeRemaining <= 0;

    return (
    <div className="px-4 md:px-8 lg:px-16 py-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Back Button and Header */}
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => router.push('/dashboard/aistats')}
            className="glass-card-subtle p-3 rounded-lg hover:bg-white/10 transition-all flex items-center gap-2 group"
          >
            <ArrowLeft className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
            <span className="text-sm text-gray-400 group-hover:text-white transition-colors">Back to Dashboard</span>
          </button>
        </div>

        {/* Header */}
        <div className="glass-card p-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold gradient-text mb-2 flex items-center gap-2">
                <Tag className="w-6 h-6" />
                Behavior Tagging
              </h1>
              <p className="text-gray-400 text-sm">Match ID: <span className="text-white font-mono">{matchId}</span></p>
            </div>
            {timeRemaining !== null && (
              <div className={`glass-card-subtle px-4 py-2 rounded-lg flex items-center gap-2 ${isTimeExpired ? 'border-red-500/30' : 'border-yellow-500/30'}`}>
                <Clock className={`w-4 h-4 ${isTimeExpired ? 'text-red-400' : 'text-yellow-400'}`} />
                <span className={`text-sm font-medium ${isTimeExpired ? 'text-red-400' : 'text-yellow-400'}`}>
                  {isTimeExpired ? 'Time Expired' : `${formatTime(timeRemaining)} remaining`}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Info Banner */}
        {!isTimeExpired && (
          <div className="glass-card p-4 border-cyan-500/30 bg-gradient-to-r from-cyan-500/10 to-purple-500/10">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-white text-sm font-medium mb-1">Tag both teammates and enemies</p>
                <p className="text-gray-400 text-xs">You can tag players from both teams. Tags help build a better gaming community by recognizing positive behavior and identifying issues.</p>
              </div>
            </div>
          </div>
        )}

        {isTimeExpired && (
          <div className="glass-card p-4 border-red-500/30 bg-gradient-to-r from-red-500/10 to-orange-500/10">
            <div className="flex items-center gap-3">
              <X className="w-5 h-5 text-red-400" />
              <p className="text-red-400 text-sm">The tagging window has closed. Tags can only be added within 15 minutes of match completion.</p>
            </div>
          </div>
        )}

        {/* Teams */}
        {Object.entries(teamGroups).map(([team, list]) => (
          <div key={team} className="glass-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-purple-400" />
              <h2 className="text-lg font-semibold text-white">
                {team === "Blue" ? "Team Blue" : team === "Red" ? "Team Red" : `Team ${team}`}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {list.map((p) => {
                const isMe = myPuuid && p.puuid === myPuuid;
                const isTagged = taggedPlayers.has(p.puuid);
                const agentName = agentNameById[p.characterId || ""] || p.characterId || "Unknown";
                
                return (
                  <div
                    key={p.puuid}
                    className={`glass-card p-5 rounded-xl border transition-all ${
                      isMe ? "border-purple-500/50 bg-purple-500/10" : "border-white/10"
                    } ${isTagged ? "ring-2 ring-green-500/30" : ""}`}
                  >
                    {/* Player Info Header */}
                    <div className="mb-4 pb-3 border-b border-white/10">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2 flex-1">
                          <h3 className="text-white font-bold text-base">
                            {p.gameName || "Unknown"} {p.tagLine ? `#${p.tagLine}` : ""}
                          </h3>
                          {isMe && (
                            <span className="text-xs px-2 py-0.5 bg-purple-500/20 text-purple-400 rounded-full border border-purple-500/30 font-medium">
                              You
                            </span>
                          )}
                          {isTagged && (
                            <CheckCircle className="w-5 h-5 text-green-400" />
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-sm">
                        {p.stats && (
                          <span className="text-gray-300 font-semibold">
                            {p.stats.kills || 0}/{p.stats.deaths || 0}/{p.stats.assists || 0} <span className="text-gray-500 font-normal">K/D/A</span>
                          </span>
                        )}
                        <span className="text-gray-400 text-xs">Agent: <span className="text-white">{agentName}</span></span>
                      </div>
                    </div>
                    
                    {/* Behavior Tags Grid */}
                    <div className="grid grid-cols-2 gap-2.5">
                      {LABELS.map((l) => {
                        const isTagging = tagging === `${p.puuid}:${l.key}`;
                        return (
                          <button
                            key={l.key}
                            data-puuid={p.puuid}
                            data-label={l.key}
                            onClick={() => !isMe && !isTimeExpired && handleTag(p.puuid, l.key)}
                            disabled={isMe || isTagging || isTimeExpired}
                            className={`
                              px-4 py-2.5 rounded-lg transition-all font-semibold text-sm
                              ${isMe || isTimeExpired
                                ? "opacity-50 cursor-not-allowed bg-gray-800/50 text-gray-500 border border-gray-700/50"
                                : `bg-gradient-to-r ${l.color} border-2 ${l.borderColor} text-white hover:scale-105 hover:shadow-lg hover:shadow-${l.textColor.split('-')[1]}-500/30 active:scale-95`
                              }
                              ${isTagging ? "opacity-50 cursor-wait" : ""}
                            `}
                            style={{
                              textShadow: isMe || isTimeExpired ? 'none' : '0 1px 2px rgba(0,0,0,0.3)'
                            }}
                          >
                            {isTagging ? "..." : l.text}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
    );
  };

  return (
    <DashboardLayout>
      {renderContent()}
    </DashboardLayout>
  );
}
