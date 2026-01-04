import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import PostAnalysis from "./PostAnalysis";
import BehaviorTagNotification from "./BehaviorTagNotification";
import { Target, Trophy, Crosshair, TrendingUp, Gamepad2, Map, Sword, BarChart3, RefreshCw, Clock } from "lucide-react";
import { useSelector } from "react-redux";
import type { AppState } from "@/utils/store";
import { fetchValorantContent } from "@/lib/api";

// Navigation component with modern styling
const Navigation = ({ 
  user, 
  activeTab, 
  onTabChange,
  onRefresh,
  timeRemaining,
  isRefreshing
}: { 
  user: any, 
  activeTab: 'last20' | 'postAnalysis', 
  onTabChange: (tab: 'last20' | 'postAnalysis') => void,
  onRefresh?: () => void,
  timeRemaining?: number,
  isRefreshing?: boolean
}) => {
  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="glass-card p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
      <div className="tabs-modern">
        <button 
          onClick={() => onTabChange('last20')} 
          className={`tab-modern flex items-center gap-2 ${activeTab === 'last20' ? 'tab-modern-active' : ''}`}
        >
          <BarChart3 className="w-4 h-4" />
          <span className="hidden sm:inline">Stats (Last 20)</span>
          <span className="sm:hidden">Stats</span>
        </button>
        <button 
          onClick={() => onTabChange('postAnalysis')} 
          className={`tab-modern flex items-center gap-2 ${activeTab === 'postAnalysis' ? 'tab-modern-active' : ''}`}
        >
          <Target className="w-4 h-4" />
          <span className="hidden sm:inline">Post Analysis</span>
          <span className="sm:hidden">Analysis</span>
        </button>
      </div>
      <div className="flex items-center gap-3">
        {onRefresh && timeRemaining !== undefined && (
          <button
            onClick={onRefresh}
            disabled={isRefreshing}
            className="glass-card-subtle px-3 py-2 rounded-lg hover:bg-white/10 transition-all flex items-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
            title="Refresh data"
          >
            <RefreshCw 
              className={`w-4 h-4 text-gray-400 group-hover:text-white transition-colors ${isRefreshing ? 'animate-spin' : ''}`} 
            />
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-gray-500" />
              <span className="text-xs text-gray-400 font-mono">
                {formatTime(timeRemaining)}
              </span>
            </div>
          </button>
        )}
        <div className="flex items-center gap-3 navbar-profile-modern">
          <span className="text-white text-sm font-medium">{user?.name} {user?.tag ? `#${user.tag}` : ''}</span>
          <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-purple-500/50">
            <Image src={user?.avatar} alt="User avatar" width={36} height={36} className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
};

// Top Agent component with modern styling
const TopAgent = ({ overview }: { overview?: any }) => {
  const topAgent = Array.isArray(overview?.topAgents) && overview?.topAgents.length > 0 ? overview.topAgents[0] : null;
  const name = topAgent?.agentName || "NA";
  const playTime = topAgent?.totalPlaytime?.toFixed(1) || "NA";
  const winRatio = typeof topAgent?.winRate === "number" ? `${(topAgent.winRate * 100).toFixed(1)}%` : "NA";
  const kdRatio = typeof topAgent?.kdRatio === "number" ? topAgent.kdRatio.toFixed(2) : "NA";
  const dmgPerRound = typeof topAgent?.damagePerRound === "number" ? topAgent.damagePerRound.toFixed(1) : "NA";

  return (
    <div className="glass-card p-6 relative overflow-visible border-cyan-500/30 hover:border-cyan-400/50 transition-all">
      <div className="flex items-center gap-2 mb-4">
        <Gamepad2 className="w-5 h-5 text-cyan-400" />
        <h2 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Top Agent</h2>
      </div>
      <div className="flex">
        <div className="flex-1 relative z-10">
          <h3 className="gradient-text text-3xl font-bold">{name}</h3>
          <p className="text-gray-400 text-xs mt-1">Played {playTime} Hours</p>

          <div className="mt-6 grid grid-cols-3 gap-4">
            <div className="glass-card-subtle p-3 text-center">
              <p className="text-gray-400 text-xs mb-1">Win Rate</p>
              <p className="text-white font-bold text-lg">{winRatio}</p>
            </div>
            <div className="glass-card-subtle p-3 text-center">
              <p className="text-gray-400 text-xs mb-1">K/D Ratio</p>
              <p className="text-white font-bold text-lg">{kdRatio}</p>
            </div>
            <div className="glass-card-subtle p-3 text-center">
              <p className="text-gray-400 text-xs mb-1">Dmg/Round</p>
              <p className="text-white font-bold text-lg">{dmgPerRound}</p>
            </div>
          </div>

          {topAgent?.abilityImages && (
            <div className="mt-6">
              <p className="text-gray-400 text-xs mb-3 uppercase tracking-wider">Abilities</p>
              <div className="flex items-center gap-3 flex-wrap">
                {topAgent?.abilityImages?.ability1 && (
                  <div className="flex items-center gap-2 glass-card-subtle px-3 py-1.5 rounded-full">
                    <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center">
                      <Image src={topAgent.abilityImages.ability1} alt="" width={16} height={16} className="w-4 h-4" />
                    </div>
                    <span className="text-white text-xs">{topAgent.abilityNames?.ability1}</span>
                  </div>
                )}
                {topAgent?.abilityImages?.ability2 && (
                  <div className="flex items-center gap-2 glass-card-subtle px-3 py-1.5 rounded-full">
                    <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center">
                      <Image src={topAgent.abilityImages.ability2} alt="" width={16} height={16} className="w-4 h-4" />
                    </div>
                    <span className="text-white text-xs">{topAgent.abilityNames?.ability2}</span>
                  </div>
                )}
                {topAgent?.abilityImages?.grenade && (
                  <div className="flex items-center gap-2 glass-card-subtle px-3 py-1.5 rounded-full">
                    <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center">
                      <Image src={topAgent.abilityImages.grenade} alt="" width={16} height={16} className="w-4 h-4" />
                    </div>
                    <span className="text-white text-xs">{topAgent.abilityNames?.grenade}</span>
                  </div>
                )}
                {topAgent?.abilityImages?.ultimate && (
                  <div className="flex items-center gap-2 glass-card-subtle px-3 py-1.5 rounded-full">
                    <div className="w-6 h-6 rounded-full bg-pink-500/20 flex items-center justify-center">
                      <Image src={topAgent.abilityImages.ultimate} alt="" width={16} height={16} className="w-4 h-4" />
                    </div>
                    <span className="text-white text-xs">{topAgent.abilityNames?.ultimate}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Agent Image */}
      <div className="absolute right-[-10px] -top-6 md:right-[-40px] md:-top-10 pointer-events-none select-none [transform:perspective(900px)_rotateY(-12deg)_rotateZ(2deg)]">
        <Image
          src={topAgent?.agentImages?.bustPortrait || topAgent?.agentImages?.displayIcon || '/vercel.svg'}
          alt="Agent portrait"
          width={580}
          height={580}
          className="w-48 md:w-56 lg:w-64 h-auto object-contain drop-shadow-[0_18px_40px_rgba(0,0,0,0.6)]"
        />
      </div>
    </div>
  );
};

// Top Agents table
const TopAgentsTable = ({ overview }: { overview?: any }) => {
  const agents = Array.isArray(overview?.topAgents) ? overview.topAgents.slice(0, 5) : [];
  return (
    <div className="glass-card p-6">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-purple-400" />
          <h2 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Top Agents</h2>
        </div>
      </div>
      <div className="space-y-2">
        {(agents.length > 0 ? agents : [{ agentName: "NA", matches: "NA", winRate: null, kdRatio: null, damagePerRound: null }]).map((a: any, i: number) => {
          const name = a.agentName ?? "NA";
          const matches = typeof a.matches === "number" ? a.matches : "NA";
          const winRate = typeof a.winRate === "number" ? `${(a.winRate * 100).toFixed(1)}%` : "NA";
          const kd = typeof a.kdRatio === "number" ? a.kdRatio.toFixed(2) : "NA";
          const adr = typeof a.damagePerRound === "number" ? a.damagePerRound.toFixed(1) : "NA";
          return (
            <div key={i} className="list-item-modern grid grid-cols-6 gap-2 items-center text-xs md:text-[13px]">
              <div className="col-span-2 text-white font-semibold">{name}</div>
              <div className="text-gray-400">{matches} matches</div>
              <div className="text-purple-300">{winRate}</div>
              <div className="text-gray-400">K/D {kd}</div>
              <div className="text-cyan-400">{adr} ADR</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Other Agents component
const OtherAgents = ({ overview }: { overview?: any }) => {
  const agents = Array.isArray(overview?.topAgents) ? overview.topAgents.slice(1, 3) : [];
  return (
    <div className="space-y-4">
      {(agents.length > 0 ? agents : [{ agentName: "NA", winRate: null }, { agentName: "NA", winRate: null }]).map((agent: any, index: number) => {
        const name = agent.agentName ?? "NA";
        const winRate = typeof agent?.winRate === "number" ? `${(agent.winRate * 100).toFixed(1)}%` : "NA";
        return (
          <div key={index} className="glass-card p-4 flex items-center">
            <div className="flex-1">
              <h3 className="text-white font-bold">{name}</h3>
              <p className="text-gray-400 text-xs mt-1">Win Rate</p>
              <p className="text-purple-300 font-bold">{winRate}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// Competitive Overview component
const CompetitiveOverview = ({ overview }: { overview?: any }) => {
  const has = !!overview;
  const winRateNum = has && typeof overview.winRate === "number" ? Number((overview.winRate * 100).toFixed(1)) : 0;
  const computed = {
    winRateDisplay: has ? `${winRateNum}%` : "NA",
    wins: has && typeof overview.wins === "number" ? overview.wins : "NA",
    losses: has && typeof overview.losses === "number" ? overview.losses : "NA",
    stats: {
      kills: has && typeof overview.kills === "number" ? overview.kills : "NA",
      headshots: has && typeof overview.headshots === "number" ? overview.headshots : "NA",
      deaths: has && typeof overview.deaths === "number" ? overview.deaths : "NA",
    },
    ratios: {
      killsPerRound: has && typeof overview.killsPerRound === "number" ? overview.killsPerRound.toFixed(2) : "NA",
      headshotPercentage: has && typeof overview.headshotPercentage === "number" ? overview.headshotPercentage.toFixed(1) : "NA",
      deathsPerRound: has && typeof overview.deathsPerRound === "number" ? overview.deathsPerRound.toFixed(2) : "NA",
    },
  };

  return (
    <div className="glass-card p-6">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-cyan-400" />
          <h2 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Competitive Overview</h2>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-6 mb-6">
        <div className="relative w-24 h-24">
          <svg viewBox="0 0 36 36" className="w-full h-full">
            <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="rgba(168, 85, 247, 0.2)" strokeWidth="2" />
            <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="url(#gradient)" strokeWidth="2" strokeDasharray={`${winRateNum || 0}, 100`} strokeLinecap="round" />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#9333ea" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white font-bold">{computed.winRateDisplay}</span>
          </div>
        </div>

        <div className="flex-1 flex gap-3">
          <div className="flex-1 glass-card-subtle p-4 border-green-500/30 text-center">
            <p className="text-green-400 font-bold text-2xl">{computed.wins}</p>
            <p className="text-gray-400 text-xs uppercase">Wins</p>
          </div>
          <div className="flex-1 glass-card-subtle p-4 border-red-500/30 text-center">
            <p className="text-red-400 font-bold text-2xl">{computed.losses}</p>
            <p className="text-gray-400 text-xs uppercase">Losses</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
        <div className="glass-card-subtle p-3 text-center">
          <p className="text-gray-400 text-xs">Kills</p>
          <p className="text-white font-bold">{computed.stats.kills}</p>
        </div>
        <div className="glass-card-subtle p-3 text-center">
          <p className="text-gray-400 text-xs">Headshots</p>
          <p className="text-white font-bold">{computed.stats.headshots}</p>
        </div>
        <div className="glass-card-subtle p-3 text-center">
          <p className="text-gray-400 text-xs">Deaths</p>
          <p className="text-white font-bold">{computed.stats.deaths}</p>
        </div>
        <div className="glass-card-subtle p-3 text-center">
          <p className="text-gray-400 text-xs">Kills/Round</p>
          <p className="text-cyan-300 font-bold">{computed.ratios.killsPerRound}</p>
        </div>
        <div className="glass-card-subtle p-3 text-center">
          <p className="text-gray-400 text-xs">HS %</p>
          <p className="text-purple-300 font-bold">{computed.ratios.headshotPercentage}</p>
        </div>
        <div className="glass-card-subtle p-3 text-center">
          <p className="text-gray-400 text-xs">Deaths/Round</p>
          <p className="text-white font-bold">{computed.ratios.deathsPerRound}</p>
        </div>
      </div>
    </div>
  );
};

// Score component (Behavior/Skill)
const ScoreCard = ({ title, score, icon: Icon, items, color }: { title: string, score: number, icon: any, items: string[], color: string }) => {
  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-2 mb-4">
        <Icon className={`w-5 h-5 ${color}`} />
        <h2 className="text-gray-400 text-sm font-medium uppercase tracking-wider">{title}</h2>
      </div>
      <div className="flex items-center justify-between">
        <div className="relative w-20 h-20">
          <svg viewBox="0 0 36 36" className="w-full h-full">
            <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
            <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke={color.includes('cyan') ? '#06b6d4' : '#22c55e'} strokeWidth="2" strokeDasharray={`${score}, 100`} strokeLinecap="round" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white font-bold text-lg">NA</span>
          </div>
        </div>
        <div className="flex-1 text-right space-y-1">
          {items.map((item, i) => (
            <p key={i} className={i === 0 ? "text-white text-sm font-semibold" : "text-gray-400 text-xs"}>{item}</p>
          ))}
        </div>
      </div>
    </div>
  );
};

// Last matches section
const LastMatchesLarge = ({ overview, onViewAnalytics }: { overview?: any; onViewAnalytics?: (matchId: string) => void }) => {
  const [agentNameMap, setAgentNameMap] = useState<Record<string, string>>({});
  const hasOverview = !!(overview && Array.isArray(overview.lastMatches) && overview.lastMatches.length > 0);

  // Fetch Valorant content to map agent IDs to names
  useEffect(() => {
    (async () => {
      try {
        const content = await fetchValorantContent('en-US');
        const characters = Array.isArray(content?.characters) ? content.characters : [];
        const map: Record<string, string> = {};
        for (const char of characters) {
          if (char?.id && char?.name) {
            const idKey = String(char.id).toLowerCase();
            map[idKey] = char.name;
          }
        }
        setAgentNameMap(map);
      } catch (error) {
        console.error('Error fetching Valorant content for agent mapping:', error);
      }
    })();
  }, []);

  const matches = useMemo(() => {
    if (!hasOverview) {
      return [{ day: 'NA', result: 'loss', map: 'NA', score: 'NA', agentName: 'NA', kda: 'NA', adr: 'NA', acs: 'NA' }];
    }

    return overview.lastMatches.slice(0, 20).map((m: any) => {
      const d = m.date ? new Date(m.date) : null;
      const month = d ? d.toLocaleString('en-US', { month: 'short' }).toUpperCase() : '';
      const day = d ? String(d.getDate()) : '';
      
      // Map agent ID to agent name
      let agentName = m.agentName || m.agent || 'NA';
      if (agentName && agentName !== 'NA') {
        const agentIdKey = String(agentName).toLowerCase();
        // Check if it's an ID (UUID format) and map it to name
        if (agentNameMap[agentIdKey]) {
          agentName = agentNameMap[agentIdKey];
        } else if (agentIdKey.includes('-') && agentIdKey.length > 20) {
          // Likely a UUID, try to find it in the map
          // If not found, keep the original value (might be a name already)
        }
      }

      return {
        matchId: m.matchId || null,
        day: d ? `${month} ${day}` : 'N/A',
        result: m.won ? 'win' : 'loss',
        map: m.mapName || m.map || '-',
        score: m.scoreline || 'NA',
        agentName,
        kda: `${m.kills ?? 'NA'}/${m.deaths ?? 'NA'}/${m.assists ?? 'NA'}`,
        adr: (typeof m.adr === 'number') ? m.adr.toFixed(1) : 'NA',
        acs: (typeof m.acs === 'number') ? m.acs.toFixed(1) : 'NA',
      };
    });
  }, [hasOverview, overview?.lastMatches, agentNameMap]);

  return (
    <div className="glass-card p-6">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5 text-purple-400" />
          <h2 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Last 20 Matches</h2>
        </div>
      </div>
      <div className="space-y-2">
        {matches.map((m: any, i: number) => (
          <div key={i} className="list-item-modern flex flex-col md:flex-row md:items-center gap-3">
            <div className="text-gray-500 text-xs w-16">{m.day || 'N/A'}</div>
            <span className={`text-xs px-3 py-1 rounded-full ${m.result === 'win' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
              {m.result === 'win' ? 'WIN' : 'LOSS'}
            </span>
            <div className="flex-1 grid grid-cols-3 md:grid-cols-6 gap-2 items-center text-xs">
              <div className="col-span-1 md:col-span-2 text-white font-semibold">{m.map}</div>
              <div className="text-gray-400">{m.score}</div>
              <div className="text-purple-400 font-medium">{m.agentName}</div>
              <div className="text-gray-400">{m.kda}</div>
              <div className="text-cyan-400">{m.adr ?? '-'} ADR</div>
              {m.matchId && onViewAnalytics ? (
                <div className="col-span-3 md:col-span-1 flex justify-end md:justify-end">
                  <button
                    onClick={() => onViewAnalytics(m.matchId)}
                    className="text-xs px-3 py-1.5 bg-gradient-to-r from-purple-500/80 to-cyan-500/80 hover:from-purple-500 hover:to-cyan-500 text-white rounded-lg transition-all flex items-center gap-1.5 font-medium whitespace-nowrap"
                  >
                    <BarChart3 className="w-3 h-3" />
                    <span className="hidden sm:inline">Analytics</span>
                    <span className="sm:hidden">View</span>
                  </button>
                </div>
              ) : (
                <div className="col-span-3 md:col-span-1"></div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Sidebar panels
const RatingsPanel = ({ overview }: { overview?: any }) => {
  const [rankInfo, setRankInfo] = useState<{ tierName?: string; largeIcon?: string; color?: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRankInfo = async () => {
      if (!overview?.latestCompetitiveTier || typeof overview.latestCompetitiveTier !== 'number' || overview.latestCompetitiveTier <= 0) {
        setLoading(false);
        return;
      }

      try {
        const content = await fetchValorantContent('en-US');
        if (content?.competitiveTiers && Array.isArray(content.competitiveTiers)) {
          const tier = content.competitiveTiers.find((t: any) => t.tier === overview.latestCompetitiveTier);
          if (tier) {
            setRankInfo({
              tierName: tier.tierName || `Tier ${overview.latestCompetitiveTier}`,
              largeIcon: tier.largeIcon || null,
              color: tier.color || null,
            });
          }
        }
      } catch (error) {
        console.error('Error fetching rank info:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRankInfo();
  }, [overview?.latestCompetitiveTier]);

  const currentTier = overview?.latestCompetitiveTier;
  const hasRank = typeof currentTier === "number" && currentTier > 0;

  return (
    <div className="glass-card p-4">
      <div>
        <h3 className="text-gray-400 text-xs mb-2 uppercase tracking-wider">Current Rating</h3>
        {loading ? (
          <p className="text-white font-semibold">Loading...</p>
        ) : hasRank && rankInfo ? (
          <div className="flex items-center gap-2">
            {rankInfo.largeIcon && (
              <Image 
                src={rankInfo.largeIcon} 
                alt={rankInfo.tierName || 'Rank'} 
                width={32} 
                height={32} 
                className="w-8 h-8 object-contain"
              />
            )}
            <div>
              <p 
                className="text-white font-semibold"
                style={rankInfo.color ? { color: `#${rankInfo.color}` } : {}}
              >
                {rankInfo.tierName || `Tier ${currentTier}`}
              </p>
              <p className="text-gray-500 text-xs">Tier {currentTier}</p>
            </div>
          </div>
        ) : (
          <p className="text-white font-semibold">NA</p>
        )}
      </div>
    </div>
  );
};

const AccuracyPanel = ({ overview }: { overview?: any }) => {
  const totals = useMemo(() => {
    const h = typeof overview?.headshots === "number" ? overview.headshots : 0;
    const b = typeof overview?.bodyshots === "number" ? overview.bodyshots : 0;
    const l = typeof overview?.legshots === "number" ? overview.legshots : 0;
    const sum = h + b + l;
    if (sum <= 0) return { head: "NA", body: "NA", leg: "NA" };
    return { head: `${((h / sum) * 100).toFixed(1)}%`, body: `${((b / sum) * 100).toFixed(1)}%`, leg: `${((l / sum) * 100).toFixed(1)}%` };
  }, [overview]);

  return (
    <div className="glass-card p-4">
      <div className="flex items-center gap-2 mb-3">
        <Crosshair className="w-4 h-4 text-cyan-400" />
        <h3 className="text-gray-400 text-xs uppercase tracking-wider">Accuracy</h3>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="glass-card-subtle p-2">
          <p className="text-gray-400 text-xs">Head</p>
          <p className="text-cyan-300 font-semibold">{totals.head}</p>
        </div>
        <div className="glass-card-subtle p-2">
          <p className="text-gray-400 text-xs">Body</p>
          <p className="text-white font-semibold">{totals.body}</p>
        </div>
        <div className="glass-card-subtle p-2">
          <p className="text-gray-400 text-xs">Leg</p>
          <p className="text-gray-400 font-semibold">{totals.leg}</p>
        </div>
      </div>
    </div>
  );
};

const RolesPanel = ({ overview }: { overview?: any }) => {
  const items = useMemo(() => {
    const list = Array.isArray(overview?.topAgents) ? overview.topAgents : [];
    const byRole: Record<string, { wins: number; matches: number; kills: number; deaths: number; assists: number }> = {};
    
    // Process all agents to aggregate role stats
    for (const a of list) {
      // Get role name from database - backend enriches with role.displayName or role string
      let role: string | null = null;
      if (a?.role) {
        if (typeof a.role === 'string') {
          role = a.role;
        } else if (a.role?.displayName) {
          role = a.role.displayName;
        }
      }
      
      // Skip if no valid role found (should not happen now that DB has roles)
      if (!role || role.trim() === '') continue;
      
      // Capitalize first letter of each word for consistency
      role = role.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ');
      
      if (!byRole[role]) {
        byRole[role] = { wins: 0, matches: 0, kills: 0, deaths: 0, assists: 0 };
      }
      byRole[role].matches += (typeof a?.matches === 'number' ? a.matches : 0);
      byRole[role].wins += (typeof a?.winRate === 'number' && typeof a?.matches === 'number') ? Math.round(a.winRate * a.matches) : 0;
      byRole[role].kills += (typeof a?.kills === 'number' ? a.kills : 0);
      byRole[role].deaths += (typeof a?.deaths === 'number' ? a.deaths : 0);
      byRole[role].assists += (typeof a?.assists === 'number' ? a.assists : 0);
    }
    
    // Convert to array and sort by matches (top to bottom)
    const rows = Object.entries(byRole)
      .map(([role, v]) => {
        const wr = v.matches > 0 ? `${((v.wins / v.matches) * 100).toFixed(1)}%` : 'NA';
        const kda = v.deaths > 0 ? ((v.kills + v.assists) / v.deaths).toFixed(2) : (v.kills + v.assists).toFixed(2);
        return { role, wr, kda, matches: v.matches, winRate: v.matches > 0 ? v.wins / v.matches : 0 };
      })
      .sort((a, b) => {
        // Sort by matches first (most played), then by win rate
        if (b.matches !== a.matches) return b.matches - a.matches;
        return b.winRate - a.winRate;
      });
    
    return rows.length > 0 ? rows : [{ role: 'NA', wr: 'NA', kda: 'NA' }];
  }, [overview]);

  return (
    <div className="glass-card p-4">
      <h3 className="text-gray-400 text-xs mb-3 uppercase tracking-wider">Roles</h3>
      <div className="space-y-2">
        {items.map((r, i) => (
          <div key={i} className="list-item-modern flex items-center justify-between text-xs">
            <span className="text-white font-medium">{r.role}</span>
            <span className="text-purple-300">WR {r.wr}</span>
            <span className="text-gray-400">KDA {r.kda}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const TopWeaponsList = ({ overview }: { overview?: any }) => {
  const items = useMemo(() => {
    const weapons = Array.isArray(overview?.topWeapons) ? overview.topWeapons : [];
    
    // If topWeapons array is empty, fallback to topWeapon (for backward compatibility)
    if (weapons.length === 0 && overview?.topWeapon) {
      return [{
        weaponName: overview.topWeapon.weaponName || 'NA',
        kills: typeof overview.topWeapon.kills === 'number' ? overview.topWeapon.kills : 0,
      }];
    }
    
    return weapons
      .filter((w: any) => w && w.weaponName && w.kills > 0)
      .map((w: any) => ({
        weaponName: w.weaponName || 'NA',
        kills: typeof w.kills === 'number' ? w.kills : 0,
      }))
      .sort((a: any, b: any) => b.kills - a.kills) // Sort by kills descending
      .slice(0, 5); // Show only top 5
  }, [overview]);

  return (
    <div className="glass-card p-4">
      <div className="flex items-center gap-2 mb-3">
        <Sword className="w-4 h-4 text-purple-400" />
        <h3 className="text-gray-400 text-xs uppercase tracking-wider">Weapons</h3>
      </div>
      <div className="space-y-2">
        {items.length > 0 ? (
          items.map((w: { weaponName: string; kills: number }, i: number) => (
            <div key={i} className="list-item-modern flex items-center justify-between text-xs">
              <span className="text-white font-medium">{w.weaponName}</span>
              <span className="text-cyan-400">{w.kills} Kills</span>
            </div>
          ))
        ) : (
          <div className="list-item-modern flex items-center justify-between text-xs">
            <span className="text-white font-medium">NA</span>
            <span className="text-cyan-400">NA</span>
          </div>
        )}
      </div>
    </div>
  );
};

const TopMaps = ({ overview }: { overview?: any }) => {
  const maps = useMemo(() => {
    const list = Array.isArray(overview?.lastMatches) ? overview.lastMatches : [];
    if (list.length === 0) return [];
    const byMap: Record<string, { wins: number; total: number }> = {};
    for (const m of list) {
      const key = m.mapName || m.map || 'Unknown';
      if (!byMap[key]) byMap[key] = { wins: 0, total: 0 };
      byMap[key].total += 1;
      if (m.won) byMap[key].wins += 1;
    }
    return Object.entries(byMap)
      .map(([name, v]) => ({ name, winRate: v.total > 0 ? `${((v.wins / v.total) * 100).toFixed(1)}%` : 'NA' }))
      .sort((a, b) => (parseFloat(b.winRate) || 0) - (parseFloat(a.winRate) || 0))
      .slice(0, 5);
  }, [overview]);

  return (
    <div className="glass-card p-4">
      <div className="flex items-center gap-2 mb-3">
        <Map className="w-4 h-4 text-cyan-400" />
        <h3 className="text-gray-400 text-xs uppercase tracking-wider">Top Maps</h3>
      </div>
      <div className="space-y-2">
        {(maps.length > 0 ? maps : [{ name: 'NA', winRate: 'NA' }]).map((m, i) => (
          <div key={i} className="list-item-modern flex items-center justify-between text-xs">
            <span className="text-white font-medium">{m.name}</span>
            <span className="text-green-400">{m.winRate}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Main Dashboard component
const StatsIndex = ({ 
  user, 
  overview,
  onRefresh,
  timeRemaining,
  isRefreshing
}: { 
  user: any, 
  overview?: any,
  onRefresh?: () => void,
  timeRemaining?: number,
  isRefreshing?: boolean
}) => {
  const [activeTab, setActiveTab] = useState<'last20' | 'postAnalysis'>('last20');
  const [selectedMatchId, setSelectedMatchId] = useState<string | null>(null);
  const userId = useSelector((state: AppState) => state.auth.userId);

  const handleViewAnalytics = (matchId: string) => {
    setSelectedMatchId(matchId);
    setActiveTab('postAnalysis');
  };

  return (
    <div className="relative min-h-screen text-white px-4 md:px-8 lg:px-12 py-6">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="orb-purple top-20 left-10 opacity-30" />
        <div className="orb-cyan bottom-40 right-20 opacity-25" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <Navigation 
          user={user} 
          activeTab={activeTab} 
          onTabChange={setActiveTab}
          onRefresh={onRefresh}
          timeRemaining={timeRemaining}
          isRefreshing={isRefreshing}
        />
        
        {/* Behavior Tag Notification */}
        {activeTab === 'last20' && <BehaviorTagNotification userId={userId} />}

        {activeTab === 'postAnalysis' ? (
          <PostAnalysis overview={overview} matchId={selectedMatchId || undefined} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-9 space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8">
                  <TopAgent overview={overview} />
                </div>
                <div className="lg:col-span-4">
                  <OtherAgents overview={overview} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ScoreCard title="Behavior Score" score={0} icon={TrendingUp} items={['Team Communication', 'Positive Attitude', 'Sportsmanship', 'Fair Play']} color="text-cyan-400" />
                <ScoreCard title="Skill Score" score={0} icon={Target} items={['Mechanical Skills', 'Game Sense', 'Positioning', 'Aim Accuracy']} color="text-green-400" />
              </div>

              <CompetitiveOverview overview={overview} />
              <TopAgentsTable overview={overview} />
              <LastMatchesLarge overview={overview} onViewAnalytics={handleViewAnalytics} />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-3 space-y-4">
              <RatingsPanel overview={overview} />
              <AccuracyPanel overview={overview} />
              <RolesPanel overview={overview} />
              <TopWeaponsList overview={overview} />
              <TopMaps overview={overview} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatsIndex;
