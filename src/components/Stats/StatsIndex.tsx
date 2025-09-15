import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { apiFetch } from "@/lib/api";

// Navigation component (platform-style colors)
const Navigation = ({user}:{user:any}) => {
  return (
    <div className="bg-black/60 backdrop-blur p-4 flex justify-between items-center border-b border-gray-800">
      <div className="flex gap-6 overflow-x-auto no-scrollbar">
        <button className="dashBoardRedBtn text-white px-4 py-1 rounded text-sm font-medium whitespace-nowrap">ALL</button>
        <button className="text-gray-300 px-4 py-1 rounded text-sm font-medium whitespace-nowrap">COMPETITIVE</button>
        <button className="text-gray-300 px-4 py-1 rounded text-sm font-medium whitespace-nowrap">UNRATED</button>
        <button className="text-gray-300 px-4 py-1 rounded text-sm font-medium whitespace-nowrap">DEATHMATCH</button>
        <button className="text-gray-300 px-4 py-1 rounded text-sm font-medium whitespace-nowrap">SPIKE RUSH</button>
        <button className="text-gray-300 px-4 py-1 rounded text-sm font-medium whitespace-nowrap">POST ANALYSIS (LAST MATCH)</button>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-white text-sm">✓ {user?.name} {user?.tag ? `#${user.tag}` : ''}</span>
        <div className="w-8 h-8 rounded-full bg-gray-700 overflow-hidden">
          <Image src={user?.image || "/avatar.png"} alt="User avatar" width={32} height={32} className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  );
};

// Top Agent component
const TopAgent = ({ overview }: { overview?: any }) => {
  const topAgent = Array.isArray(overview?.topAgents) && overview?.topAgents.length > 0 ? overview.topAgents[0] : null;
  const name = topAgent?.agentName || "NA";
  const playTime = topAgent?.totalPlaytime || "NA";
  const winRatio = typeof topAgent?.winRate === "number" ? `${(topAgent.winRate * 100).toFixed(1)}%` : "NA";
  const kdRatio = typeof topAgent?.kdRatio === "number" ? topAgent.kdRatio.toFixed(2) : "NA";
  const dmgPerRound = typeof topAgent?.damagePerRound === "number" ? topAgent.damagePerRound.toFixed(1) : "NA";
  const abilityKillsPerMatch = overview && typeof overview.abilityKillsPerMatch === "number" ? overview.abilityKillsPerMatch.toFixed(2) : "NA";

  return (
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-[#00FFFF] shadow-glow">
      <h2 className="text-gray-400 text-sm font-medium mb-2">TOP AGENT</h2>
      <div className="flex">
        <div className="flex-1">
          <h3 className="text-[#00FFFF] text-3xl font-bold">{name}</h3>
          <p className="text-gray-400 text-xs">PLAYED {playTime}</p>

          <div className="mt-4 grid grid-cols-3 gap-4">
            <div>
              <p className="text-gray-400 text-xs">Win Ratio</p>
              <p className="text-white font-bold">{winRatio}</p>
            </div>
            <div>
              <p className="text-gray-400 text-xs">K/D Ratio</p>
              <p className="text-white font-bold">{kdRatio}</p>
            </div>
            <div>
              <p className="text-gray-400 text-xs">Dmg/Round</p>
              <p className="text-white font-bold">{dmgPerRound}</p>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-gray-400 text-xs mb-2">Ability usage</p>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-[#1E293B] flex items-center justify-center">
                <Image src="/icons/ability-kill.png" alt="Ability kills" width={16} height={16} className="w-4 h-4" />
              </div>
              <span className="text-white font-bold">{abilityKillsPerMatch}</span>

              <div className="w-6 h-6 rounded-full bg-[#1E293B] flex items-center justify-center ml-4">
                <Image src="/icons/utility.png" alt="Utility" width={16} height={16} className="w-4 h-4" />
              </div>
              <span className="text-white font-bold">NA</span>

              <div className="w-6 h-6 rounded-full bg-[#1E293B] flex items-center justify-center ml-4">
                <Image src="/icons/first-blood.png" alt="First bloods" width={16} height={16} className="w-4 h-4" />
              </div>
              <span className="text-white font-bold">NA</span>
            </div>
          </div>
        </div>
        {/* No agent image available in API yet */}
      </div>
    </div>
  );
};

// Top Agents table (summary list)
const TopAgentsTable = ({ overview }: { overview?: any }) => {
  const agents = Array.isArray(overview?.topAgents) ? overview.topAgents.slice(0, 5) : [];
  return (
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-gray-400 text-sm font-medium">TOP AGENTS</h2>
        {/* <button className="text-[#00FFFF] text-xs hover:underline">View All Agents</button> */}
      </div>
      <div className="divide-y divide-gray-800">
        {(agents.length > 0 ? agents : [{ agentName: "NA", matches: "NA", winRate: null, kdRatio: null, damagePerRound: null }]).map((a:any, i:number) => {
          const name = a.agentName ?? "NA";
          const matches = typeof a.matches === "number" ? a.matches : "NA";
          const winRate = typeof a.winRate === "number" ? `${(a.winRate * 100).toFixed(1)}%` : "NA";
          const kd = typeof a.kdRatio === "number" ? a.kdRatio.toFixed(2) : "NA";
          const adr = typeof a.damagePerRound === "number" ? a.damagePerRound.toFixed(1) : "NA";
          return (
            <div key={i} className="py-3 grid grid-cols-6 gap-2 items-center text-xs md:text-[13px]">
              <div className="col-span-3 md:col-span-2 text-white font-semibold">{name}</div>
              <div className="text-gray-300">{matches} matches</div>
              <div className="text-gray-300">{winRate}</div>
              <div className="text-gray-300">K/D {kd}</div>
              <div className="text-gray-300">ADR <span className="text-[#4ADE80] ml-1">{adr}</span></div>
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
      {(agents.length > 0 ? agents : [{ agentName: "NA", winRate: null }, { agentName: "NA", winRate: null }]).map((agent:any, index:number) => {
        const name = agent.agentName ?? "NA";
        const winRate = typeof agent?.winRate === "number" ? `${(agent.winRate * 100).toFixed(1)}%` : "NA";
        return (
          <div key={index} className="bg-[#1A1A27] rounded-lg p-4 flex items-center border border-gray-800 hover:border-[#00FFFF] transition-colors duration-300">
            <div className="flex-1">
              <h3 className="text-white font-bold">{name}</h3>
              <p className="text-gray-400 text-xs">Win Rate</p>
              <p className="text-white font-bold">{winRate}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// Last Match component
const LastMatch = ({ user, overview }: { user: any, overview?: any }) => {
  const lastMatches = Array.isArray(overview?.lastMatches) ? overview.lastMatches.slice(0, 5) : [];
  const formatDate = (d: any) => {
    try {
      const date = d ? new Date(d) : null;
      if (!date) return "NA";
      const month = date.toLocaleString('en-US', { month: 'short' }).toUpperCase();
      const day = String(date.getDate());
      return `${month} ${day}`;
    } catch (_) {
      return "NA";
    }
  };

  return (
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-gray-400 text-sm font-medium">LAST MATCH</h2>
        <button className="text-[#00FFFF] text-xs hover:underline">View All Matches</button>
      </div>

      {lastMatches[0]?.date && (
        <p className="text-gray-400 text-xs mb-2">{formatDate(lastMatches[0]?.date)}</p>
      )}

      <div className="space-y-2">
        {(lastMatches.length > 0 ? lastMatches : [{ agentName: "NA", won: false, kills: 0, deaths: 0, assists: 0, date: null }]).map((match:any, index:number) => {
          const result = match.won ? 'win' : 'loss';
          const agentName = match.agentName || "NA";
          const kda = `${match.kills ?? 'NA'} / ${match.deaths ?? 'NA'} / ${match.assists ?? 'NA'}`;
          return (
            <div key={index} className={`flex items-center p-2 rounded ${result === 'win' ? 'border-l-4 border-[#4ADE80]' : 'border-l-4 border-[#00FFFF]'} bg-gradient-to-r from-[#1A1A27] to-[#0F1923] hover:from-[#1E293B] transition-colors duration-300`}>
              <div className="w-8 h-8 mr-2 hidden md:block" />
              <div className="flex-1">
                <p className="text-white text-xs">{agentName}</p>
              </div>
              <div className="text-right">
                <p className="text-white text-xs">NA</p>
                <p className="text-gray-400 text-xs">{kda}</p>
              </div>
              <div className="ml-2 w-6 h-6 rounded-full bg-gray-700 overflow-hidden">
                <Image src={user?.avatar || "/avatar.png"} alt="User avatar" width={24} height={24} className="w-full h-full object-cover" />
              </div>
            </div>
          );
        })}
      </div>

      {lastMatches[4]?.date && (
        <p className="text-gray-400 text-xs mt-2">{formatDate(lastMatches[4]?.date)}</p>
      )}
    </div>
  );
};

// Rating component
const Rating = ({ overview }: { overview?: any }) => {
  const tierText = typeof overview?.latestCompetitiveTier === "number" && overview.latestCompetitiveTier > 0 ? `Tier ${overview.latestCompetitiveTier}` : "NA";
  return (
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
      <h2 className="text-gray-400 text-sm font-medium mb-2">RATING</h2>
      <div className="flex flex-col items-center">
        <div className="w-16 h-16 glow-effect" />
        <p className="text-[#00FFFF] font-bold mt-2">{tierText}</p>
      </div>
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
    act: "",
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
  } as const;

  return (
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-gray-400 text-sm font-medium">COMPETITIVE OVERVIEW</h2>
        <span className="text-[#00FFFF] text-xs">{computed.act}</span>
      </div>

      <div className="flex items-center mb-4">
        <div className="relative w-16 h-16 mr-4">
          <svg viewBox="0 0 36 36" className="w-full h-full">
            <path
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="#444"
              strokeWidth="2"
            />
            <path
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="#00FFFF"
              strokeWidth="2"
              strokeDasharray={`${winRateNum || 0}, 100`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white font-bold text-sm">{computed.winRateDisplay}</span>
          </div>
        </div>

        <div className="flex-1 flex">
          <div className="flex-1 bg-[#00FFFF] bg-opacity-20 border border-[#00FFFF] rounded p-2 mr-2">
            <p className="text-[#00FFFF] font-bold text-center">{computed.wins} WINS</p>
          </div>
          <div className="flex-1 bg-[#00FFFF] bg-opacity-10 border border-[#00FFFF] rounded p-2">
            <p className="text-[#00FFFF] font-bold text-center">{computed.losses} LOSE</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <p className="text-gray-400 text-xs">Kills</p>
          <p className="text-white font-bold">{computed.stats.kills}</p>
        </div>
        <div>
          <p className="text-gray-400 text-xs">Headshots</p>
          <p className="text-white font-bold">{computed.stats.headshots}</p>
        </div>
        <div>
          <p className="text-gray-400 text-xs">Deaths</p>
          <p className="text-white font-bold">{computed.stats.deaths}</p>
        </div>
        <div>
          <p className="text-gray-400 text-xs">Kills/Round</p>
          <p className="text-white font-bold">{computed.ratios.killsPerRound}</p>
        </div>
        <div>
          <p className="text-gray-400 text-xs">Headshot %</p>
          <p className="text-white font-bold">{computed.ratios.headshotPercentage}</p>
        </div>
        <div>
          <p className="text-gray-400 text-xs">Deaths/Round</p>
          <p className="text-white font-bold">{computed.ratios.deathsPerRound}</p>
        </div>
      </div>
    </div>
  );
};

// Top Weapon component
const TopWeapon = ({ overview }: { overview?: any }) => {
  const name = overview?.topWeapon?.weaponName || "NA";
  const kills = typeof overview?.topWeapon?.kills === "number" ? overview.topWeapon.kills : "NA";
  return (
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
      <h2 className="text-gray-400 text-sm font-medium mb-2">TOP WEAPON</h2>
      <div className="mt-2">
        <h3 className="text-[#00FFFF] font-bold">{name}</h3>
        <p className="text-gray-400 text-xs">Kills: {kills}</p>
      </div>
    </div>
  );
};

// Behavior Score component
const BehaviorScore = () => {
  const score = 0;
  return (
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
      <h2 className="text-gray-400 text-sm font-medium mb-3">BEHAVIOR SCORE</h2>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="relative w-24 h-24">
            <svg viewBox="0 0 36 36" className="w-full h-full">
              <path
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#444"
                strokeWidth="2"
              />
              <path
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#00FFFF"
                strokeWidth="2"
                strokeDasharray={`${score}, 100`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white font-bold text-lg">NA</span>
            </div>
          </div>
        </div>
        <div className="flex-1 text-right">
          <p className="text-white text-sm font-semibold mb-2">Team Communication</p>
          <p className="text-gray-400 text-xs mb-1">Positive Attitude</p>
          <p className="text-gray-400 text-xs mb-1">Sportsmanship</p>
          <p className="text-gray-400 text-xs">Fair Play</p>
        </div>
      </div>
    </div>
  );
};

// Skill Score component
const SkillScore = () => {
  const score = 0;
  return (
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
      <h2 className="text-gray-400 text-sm font-medium mb-3">SKILL SCORE</h2>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="relative w-24 h-24">
            <svg viewBox="0 0 36 36" className="w-full h-full">
              <path
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#444"
                strokeWidth="2"
              />
              <path
                d="M18 2.0845
                  a 15.9155 15.9155 0 0 1 0 31.831
                  a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#4ADE80"
                strokeWidth="2"
                strokeDasharray={`${score}, 100`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white font-bold text-lg">NA</span>
            </div>
          </div>
        </div>
        <div className="flex-1 text-right">
          <p className="text-white text-sm font-semibold mb-2">Mechanical Skills</p>
          <p className="text-gray-400 text-xs mb-1">Game Sense</p>
          <p className="text-gray-400 text-xs mb-1">Positioning</p>
          <p className="text-gray-400 text-xs">Aim Accuracy</p>
        </div>
      </div>
    </div>
  );
};

// Large last matches section (up to 20)
const LastMatchesLarge = ({ overview }: { overview?: any }) => {
  const hasOverview = !!(overview && Array.isArray(overview.lastMatches) && overview.lastMatches.length > 0);

  const matches = hasOverview
    ? overview.lastMatches.slice(0, 20).map((m:any) => {
        const d = m.date ? new Date(m.date) : null;
        const month = d ? d.toLocaleString('en-US', { month: 'short' }).toUpperCase() : '';
        const day = d ? String(d.getDate()) : '';
        return {
          day: d ? `${month} ${day}` : 'N/A',
          result: m.won ? 'win' : 'loss',
          map: m.mapName || m.map || '-',
          score: 'NA',
          rr: 0,
          kda: `${m.kills ?? 'NA'}/${m.deaths ?? 'NA'}/${m.assists ?? 'NA'}`,
          adr: 'NA',
          acs: (typeof m.acs === 'number') ? m.acs : 'NA',
        };
      })
    : [{ day: 'NA', result: 'loss', map: 'NA', score: 'NA', rr: 0, kda: 'NA', adr: 'NA', acs: 'NA' }];

  return (
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-gray-400 text-sm font-medium">LAST 20 MATCHES</h2>
        <button className="text-[#00FFFF] text-xs hover:underline">All Matches</button>
      </div>
      <div className="divide-y divide-gray-800">
        {matches.map((m:any, i:number) => (
          <div key={i} className="py-3 flex flex-col md:flex-row md:items-center gap-3">
            <div className="text-gray-400 text-[10px] w-12">{m.day || 'N/A'}</div>
            <span className={`text-[10px] px-2 py-0.5 rounded-full border ${m.result === 'win' ? 'border-[#4ADE80] text-[#4ADE80]' : 'border-[#00FFFF] text-[#00FFFF]'}`}>{m.result === 'win' ? 'W' : 'L'}</span>
            <div className="flex-1 grid grid-cols-3 md:grid-cols-6 gap-2 items-center text-xs">
              <div className="col-span-1 md:col-span-2 text-white font-semibold">{m.map}</div>
              <div className="text-gray-300">{m.score}</div>
              <div className={`${(m.rr ?? 0) >= 0 ? 'text-[#4ADE80]' : 'text-[#F87171]'} text-xs`}>{m.rr ?? 0}</div>
              <div className="text-gray-300">K/D/A {m.kda}</div>
              <div className="text-gray-300">ADR {m.adr ?? '-'}</div>
              <div className="text-gray-300">ACS {m.acs ?? '-'}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Sidebar: current/peak rating
const RatingsPanel = ({ overview }: { overview?: any }) => {
  const current = typeof overview?.latestCompetitiveTier === "number" && overview.latestCompetitiveTier > 0 ? `Tier ${overview.latestCompetitiveTier}` : "NA";
  const peak = "NA";
  return (
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800 space-y-4">
      <div>
        <h3 className="text-gray-400 text-xs mb-2">CURRENT RATING</h3>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10" />
          <p className="text-white text-sm font-semibold">{current}</p>
        </div>
      </div>
      <div className="border-t border-gray-800 pt-3">
        <h3 className="text-gray-400 text-xs mb-2">PEAK RATING</h3>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10" />
          <p className="text-white text-sm font-semibold">{peak}</p>
        </div>
      </div>
    </div>
  );
};

// Sidebar: premier roster
const PremierRoster = () => {
  return (
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
      <h3 className="text-gray-400 text-sm mb-2">PREMIER ROSTER</h3>
      <p className="text-white text-sm font-semibold">NA</p>
      <p className="text-gray-400 text-xs mb-3">NA</p>
      <div className="space-y-2">
        <div className="text-gray-300 text-xs">NA</div>
      </div>
    </div>
  );
};

// Sidebar: accuracy and roles, maps, weapons
const AccuracyPanel = ({ overview }: { overview?: any }) => {
  const totals = useMemo(() => {
    const h = typeof overview?.headshots === "number" ? overview.headshots : 0;
    const b = typeof overview?.bodyshots === "number" ? overview.bodyshots : 0;
    const l = typeof overview?.legshots === "number" ? overview.legshots : 0;
    const sum = h + b + l;
    if (sum <= 0) return { head: "NA", body: "NA", leg: "NA", avgHs: "NA" } as const;
    const head = ((h / sum) * 100).toFixed(1);
    const body = ((b / sum) * 100).toFixed(1);
    const leg = ((l / sum) * 100).toFixed(1);
    const avgHs = typeof overview?.headshotPercentage === "number" ? overview.headshotPercentage.toFixed(1) : "NA";
    return { head: `${head}%`, body: `${body}%`, leg: `${leg}%`, avgHs } as const;
  }, [overview]);
  return (
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
      <h3 className="text-gray-400 text-sm mb-3">ACCURACY</h3>
      <div className="grid grid-cols-3 gap-2 text-center">
        <div>
          <p className="text-gray-400 text-xs">HEAD</p>
          <p className="text-white text-sm font-semibold">{totals.head}</p>
        </div>
        <div>
          <p className="text-gray-400 text-xs">BODY</p>
          <p className="text-white text-sm font-semibold">{totals.body}</p>
        </div>
        <div>
          <p className="text-gray-400 text-xs">LEG</p>
          <p className="text-white text-sm font-semibold">{totals.leg}</p>
        </div>
      </div>
      <p className="text-gray-400 text-xs mt-2">AVG HS% {totals.avgHs}</p>
    </div>
  );
};

const RolesPanel = () => {
  return (
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
      <h3 className="text-gray-400 text-sm mb-3">ROLES</h3>
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-gray-300">
          <span className="text-white">NA</span>
          <span>WR NA</span>
          <span>KDA NA</span>
        </div>
      </div>
    </div>
  );
};

const TopWeaponsList = ({ overview }: { overview?: any }) => {
  const items = overview?.topWeapon ? [{ name: overview.topWeapon.weaponName || 'NA', type: 'NA', kills: typeof overview.topWeapon.kills === 'number' ? overview.topWeapon.kills : 'NA' }] : [];
  return (
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
      <h3 className="text-gray-400 text-sm mb-3">TOP WEAPONS</h3>
      <div className="space-y-2">
        {(items.length > 0 ? items : [{ name: 'NA', type: 'NA', kills: 'NA' }]).map((w:any, i:number) => (
          <div key={i} className="flex items-center justify-between text-xs text-gray-300">
            <span className="text-white">{w.name}</span>
            <span>{w.type}</span>
            <span>{w.kills} Kills</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const TopMaps = ({ overview }: { overview?: any }) => {
  const maps = useMemo(() => {
    const list = Array.isArray(overview?.lastMatches) ? overview.lastMatches : [];
    if (list.length === 0) return [] as any[];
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
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
      <h3 className="text-gray-400 text-sm mb-3">TOP MAPS</h3>
      <div className="space-y-2">
        {(maps.length > 0 ? maps : [{ name: 'NA', winRate: 'NA' }]).map((m:any, i:number) => (
          <div key={i} className="flex items-center justify-between text-xs text-gray-300">
            <span className="text-white">{m.name}</span>
            <span>{m.winRate}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Main Dashboard component
const StatsIndex = ({user, overview}:{user:any, overview?: any}) => {
  return (
    <div className="flex min-h-screen text-white">
      
      <div className="flex-1 flex flex-col">
        <Navigation user={user}/>
        
        <div className="flex-1 p-4 overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-9 col-span-12">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-8 col-span-12">
                  <TopAgent overview={overview} />
                </div>
                <div className="md:col-span-4 col-span-12">
                  <OtherAgents overview={overview} />
                </div>
                <div className="md:col-span-6 col-span-12">
                  <BehaviorScore />
                </div>
                <div className="md:col-span-6 col-span-12">
                  <SkillScore />
                </div>
                <div className="col-span-12">
                  <CompetitiveOverview overview={overview} />
                </div>
                <div className="col-span-12">
                  <TopAgentsTable overview={overview} />
                </div>
                <div className="col-span-12">
                  <LastMatchesLarge overview={overview} />
                </div>
              </div>
            </div>
            
            <div className="md:col-span-3 col-span-12">
              <div className="space-y-4">
                <RatingsPanel overview={overview} />
                <PremierRoster />
                <AccuracyPanel overview={overview} />
                <RolesPanel />
                <TopWeaponsList overview={overview} />
                <TopMaps overview={overview} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsIndex;

