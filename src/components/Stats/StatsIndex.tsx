import React, { useEffect, useState } from "react";
import Image from "next/image";
import { mockData } from "../mockData";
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
        <span className="text-white text-sm">✓ {user?.name} #{user?.tag}</span>
        <div className="w-8 h-8 rounded-full bg-gray-700 overflow-hidden">
          <Image src={user?.avatar} alt="User avatar" width={32} height={32} className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  );
};

// Profile header (banner-like)
const ProfileHeader = ({user}:{user:any}) => {
  return (
    <div className="bg-gradient-to-r from-[#0F1923] to-[#1A1A27] p-4 border-b border-gray-800">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-700">
            <Image src={user?.avatar} alt="User avatar" width={48} height={48} className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-white text-lg font-semibold">{user?.name} <span className="text-[#00FFFF] text-xs align-top">#{user?.tag}</span></p>
            <p className="text-gray-400 text-xs">Overview • Matches • Performance • Agents • Maps • Weapons</p>
          </div>
        </div>
        <div>
          <button className="dashBoardRedBtn text-white px-4 py-2 uppercase">Premium</button>
        </div>
      </div>
    </div>
  );
};

// Top Agent component
const TopAgent = () => {
  const { topAgent } = mockData;
  
  return (
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-[#00FFFF] shadow-glow">
      <h2 className="text-gray-400 text-sm font-medium mb-2">TOP AGENT</h2>
      <div className="flex">
        <div className="flex-1">
          <h3 className="text-[#00FFFF] text-3xl font-bold">{topAgent.name}</h3>
          <p className="text-gray-400 text-xs">PLAYED {topAgent.playTime}</p>
          
          <div className="mt-4 grid grid-cols-3 gap-4">
            <div>
              <p className="text-gray-400 text-xs">Win Ratio</p>
              <p className="text-white font-bold">{topAgent.winRatio}</p>
            </div>
            <div>
              <p className="text-gray-400 text-xs">K/D Ratio</p>
              <p className="text-white font-bold">{topAgent.kdRatio}</p>
            </div>
            <div>
              <p className="text-gray-400 text-xs">Dmg/Round</p>
              <p className="text-white font-bold">{topAgent.dmgPerRound}</p>
            </div>
          </div>
          
          <div className="mt-4">
            <p className="text-gray-400 text-xs mb-2">Ability Kills/Match</p>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-[#1E293B] flex items-center justify-center">
                <Image src={topAgent.abilityKillsPerMatch.icon} alt="Ability kills" width={16} height={16} className="w-4 h-4" />
              </div>
              <span className="text-white font-bold">{topAgent.abilityKillsPerMatch.value}</span>
              
              <div className="w-6 h-6 rounded-full bg-[#1E293B] flex items-center justify-center ml-4">
                <Image src={topAgent.utilityPerRound.icon} alt="Utility" width={16} height={16} className="w-4 h-4" />
              </div>
              <span className="text-white font-bold">{topAgent.utilityPerRound.value}</span>
              
              <div className="w-6 h-6 rounded-full bg-[#1E293B] flex items-center justify-center ml-4">
                <Image src={topAgent.firstBloodsPerMatch.icon} alt="First bloods" width={16} height={16} className="w-4 h-4" />
              </div>
              <span className="text-white font-bold">{topAgent.firstBloodsPerMatch.value}</span>
            </div>
          </div>
        </div>
        <div className="w-1/3 relative hidden md:block">
          <Image src={topAgent.image} alt={topAgent.name} width={256} height={256} className="absolute bottom-0 right-0 h-full w-auto" />
        </div>
      </div>
    </div>
  );
};

// Top Agents table (summary list)
const TopAgentsTable = () => {
  const { topAgentsTable } = mockData;
  return (
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-gray-400 text-sm font-medium">TOP AGENTS</h2>
        <button className="text-[#00FFFF] text-xs hover:underline">View All Agents</button>
      </div>
      <div className="divide-y divide-gray-800">
        {topAgentsTable.map((a:any, i:number) => (
          <div key={i} className="py-3 grid grid-cols-6 gap-2 items-center text-xs md:text-[13px]">
            <div className="col-span-3 md:col-span-2 text-white font-semibold">{a.name}</div>
            <div className="text-gray-300">{a.matches} matches</div>
            <div className="text-gray-300">{a.winRate}</div>
            <div className="text-gray-300">K/D {a.kd}</div>
            <div className="text-gray-300">ADR {a.adr} <span className="text-[#4ADE80] ml-1">{a.dda}</span></div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Other Agents component
const OtherAgents = () => {
  const { otherAgents } = mockData;
  
  return (
    <div className="space-y-4">
      {otherAgents.map((agent, index) => (
        <div key={index} className="bg-[#1A1A27] rounded-lg p-4 flex items-center border border-gray-800 hover:border-[#00FFFF] transition-colors duration-300">
          <div className="flex-1">
            <h3 className="text-white font-bold">{agent.name}</h3>
            <p className="text-gray-400 text-xs">Win Rate</p>
            <p className="text-white font-bold">{agent.winRate}</p>
          </div>
          <div className="w-24 h-24 relative hidden md:block">
            <Image src={agent.image} alt={agent.name} width={96} height={96} className="absolute bottom-0 right-0 h-full w-auto" />
          </div>
        </div>
      ))}
    </div>
  );
};

// Last Match component
const LastMatch = () => {
  const { lastMatches } = mockData;
  
  return (
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-gray-400 text-sm font-medium">LAST MATCH</h2>
        <button className="text-[#00FFFF] text-xs hover:underline">View All Matches</button>
      </div>
      
      {lastMatches[0].date && (
        <p className="text-gray-400 text-xs mb-2">{lastMatches[0].date}</p>
      )}
      
      <div className="space-y-2">
        {lastMatches.map((match, index) => (
          <div key={index} className={`flex items-center p-2 rounded ${match.result === 'win' ? 'border-l-4 border-[#4ADE80]' : 'border-l-4 border-[#00FFFF]'} bg-gradient-to-r from-[#1A1A27] to-[#0F1923] hover:from-[#1E293B] transition-colors duration-300`}>
            <div className="w-8 h-8 mr-2">
              <Image src={match.agent.image} alt={match.agent.name} width={32} height={32} className="w-full h-full object-cover rounded" />
            </div>
            <div className="flex-1">
              <p className="text-white text-xs">{match.agent.name}</p>
            </div>
            <div className="text-right">
              <p className="text-white text-xs">{match.score}</p>
              <p className="text-gray-400 text-xs">{match.kda}</p>
            </div>
            <div className="ml-2 w-6 h-6 rounded-full bg-gray-700 overflow-hidden">
              <Image src={mockData.user.avatar} alt="User avatar" width={24} height={24} className="w-full h-full object-cover" />
            </div>
          </div>
        ))}
      </div>
      
      {lastMatches[4].date && (
        <p className="text-gray-400 text-xs mt-2">{lastMatches[4].date}</p>
      )}
    </div>
  );
};

// Rating component
const Rating = () => {
  const { rating } = mockData;
  
  return (
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
      <h2 className="text-gray-400 text-sm font-medium mb-2">RATING</h2>
      <div className="flex flex-col items-center">
        <div className="w-16 h-16 glow-effect">
          <Image src={rating.icon} alt="Rank" width={64} height={64} className="w-full h-full" />
        </div>
        <p className="text-[#00FFFF] font-bold mt-2">{rating.tier}</p>
      </div>
    </div>
  );
};

// Competitive Overview component
const CompetitiveOverview = ({ overview }: { overview?: any }) => {
  const fallback = mockData.competitiveOverview;
  const computed = overview ? {
    winRate: `${(Number(overview.winRate) || 0).toFixed(1)}%`,
    wins: Number(overview.wins) || 0,
    losses: Number(overview.losses) || 0,
    act: '',
    stats: {
      kills: Number(overview.kills) || 0,
      headshots: Number(overview.headshots) || 0,
      deaths: Number(overview.deaths) || 0,
    },
    ratios: {
      killsPerRound: Number(overview.killsPerRound)?.toFixed?.(2) || 0,
      headshotPercentage: Number(overview.headshotPercentage)?.toFixed?.(1) || 0,
      deathsPerRound: Number(overview.deathsPerRound)?.toFixed?.(2) || 0,
    },
  } : fallback as any;
  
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
              strokeDasharray={`${Number(String(computed.winRate).replace('%', '')) || 0}, 100`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white font-bold text-sm">{computed.winRate}</span>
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
const TopWeapon = () => {
  const { topWeapon } = mockData;
  
  return (
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
      <h2 className="text-gray-400 text-sm font-medium mb-2">TOP WEAPON</h2>
      <div className="flex items-center">
        <div className="flex-1">
          <Image src={topWeapon.image} alt={topWeapon.name} width={400} height={120} className="w-full h-auto" />
        </div>
      </div>
      <div className="mt-2">
        <h3 className="text-[#00FFFF] font-bold">{topWeapon.name}</h3>
        <p className="text-gray-400 text-xs">{topWeapon.type}</p>
      </div>
    </div>
  );
};

// Behavior Score component
const BehaviorScore = () => {
  const score = 85; // Example score, you can make this dynamic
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
              <span className="text-white font-bold text-lg">{score}</span>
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
  const score = 72; // Example score, you can make this dynamic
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
              <span className="text-white font-bold text-lg">{score}</span>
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
  if (overview && Array.isArray(overview.lastMatches) && overview.lastMatches.length > 0) {
    const matches = overview.lastMatches.slice(0, 20).map((m:any) => {
      const d = m.date ? new Date(m.date) : null;
      const month = d ? d.toLocaleString('en-US', { month: 'short' }).toUpperCase() : '';
      const day = d ? String(d.getDate()) : '';
      return {
        day: d ? `${month} ${day}` : 'N/A',
        result: m.won ? 'win' : 'loss',
        map: m.map || '-',
        score: '-',
        rr: 0,
        kda: `${m.kills ?? 0}/${m.deaths ?? 0}/${m.assists ?? 0}`,
        adr: '-',
        acs: m.acs ?? '-',
      };
    });

    return (
      <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-gray-400 text-sm font-medium">LAST 20 MATCHES</h2>
          <button className="text-[#00FFFF] text-xs hover:underline">All Matches</button>
        </div>
        <div className="divide-y divide-gray-800">
          {matches.map((m:any, i:number) => (
            <div key={i} className="py-3 flex flex-col md:flex-row md:items-center gap-3">
              <div className="text-gray-400 text-[10px] w-12">{m.day}</div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full border ${m.result === 'win' ? 'border-[#4ADE80] text-[#4ADE80]' : 'border-[#00FFFF] text-[#00FFFF]'}`}>{m.result === 'win' ? 'W' : 'L'}</span>
              <div className="flex-1 grid grid-cols-3 md:grid-cols-6 gap-2 items-center text-xs">
                <div className="col-span-1 md:col-span-2 text-white font-semibold">{m.map}</div>
                <div className="text-gray-300">{m.score}</div>
                <div className={`${(m.rr ?? 0) >= 0 ? 'text-[#4ADE80]' : 'text-[#F87171]'} text-xs`}>{m.rr ?? 0}</div>
                <div className="text-gray-300">K/D/A {m.kda}</div>
                <div className="text-gray-300">ADR {m.adr}</div>
                <div className="text-gray-300">ACS {m.acs}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const data: any = mockData as any;
  const source = data.last18Matches || data.lastMatches || [];
  const matches = source.slice(0, 20);
  const [mapNameById, setMapNameById] = useState<Record<string, string>>({});

  useEffect(() => {
    (async () => {
      try {
        const content = await apiFetch<any>(`/valorant-content?locale=en-US`);
        setMapNameById((content?.byId?.maps as Record<string, string>) || {});
      } catch (_) {
        // ignore
      }
    })();
  }, []);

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
              <div className="col-span-1 md:col-span-2 text-white font-semibold">{m.mapName || mapNameById[m.map] || m.map}</div>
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
const RatingsPanel = () => {
  const { currentRating, peakRating } = mockData as any;
  return (
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800 space-y-4">
      <div>
        <h3 className="text-gray-400 text-xs mb-2">CURRENT RATING</h3>
        <div className="flex items-center gap-3">
          <Image src={currentRating.icon} alt="Current" width={40} height={40} />
          <p className="text-white text-sm font-semibold">{currentRating.tier}</p>
        </div>
      </div>
      <div className="border-t border-gray-800 pt-3">
        <h3 className="text-gray-400 text-xs mb-2">PEAK RATING</h3>
        <div className="flex items-center gap-3">
          <Image src={peakRating.icon} alt="Peak" width={40} height={40} />
          <p className="text-white text-sm font-semibold">{peakRating.tier}</p>
        </div>
      </div>
    </div>
  );
};

// Sidebar: premier roster
const PremierRoster = () => {
  const { premierRoster } = mockData as any;
  return (
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
      <h3 className="text-gray-400 text-sm mb-2">PREMIER ROSTER</h3>
      <p className="text-white text-sm font-semibold">{premierRoster.teamName}</p>
      <p className="text-gray-400 text-xs mb-3">{premierRoster.server}</p>
      <div className="space-y-2">
        {premierRoster.members.map((m:any, i:number) => (
          <div key={i} className="text-gray-300 text-xs">{m.name}</div>
        ))}
      </div>
    </div>
  );
};

// Sidebar: accuracy and roles, maps, weapons
const AccuracyPanel = () => {
  const { accuracy } = mockData as any;
  return (
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
      <h3 className="text-gray-400 text-sm mb-3">ACCURACY</h3>
      <div className="grid grid-cols-3 gap-2 text-center">
        <div>
          <p className="text-gray-400 text-xs">HEAD</p>
          <p className="text-white text-sm font-semibold">{accuracy.head}%</p>
        </div>
        <div>
          <p className="text-gray-400 text-xs">BODY</p>
          <p className="text-white text-sm font-semibold">{accuracy.body}%</p>
        </div>
        <div>
          <p className="text-gray-400 text-xs">LEG</p>
          <p className="text-white text-sm font-semibold">{accuracy.leg}%</p>
        </div>
      </div>
      <p className="text-gray-400 text-xs mt-2">AVG HS% {accuracy.avgHs}</p>
    </div>
  );
};

const RolesPanel = () => {
  const { roles } = mockData as any;
  return (
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
      <h3 className="text-gray-400 text-sm mb-3">ROLES</h3>
      <div className="space-y-2">
        {roles.map((r:any, i:number) => (
          <div key={i} className="flex items-center justify-between text-xs text-gray-300">
            <span className="text-white">{r.name}</span>
            <span>WR {r.wr}</span>
            <span>KDA {r.kda}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const TopWeaponsList = () => {
  const { topWeaponsList } = mockData as any;
  return (
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
      <h3 className="text-gray-400 text-sm mb-3">TOP WEAPONS</h3>
      <div className="space-y-2">
        {topWeaponsList.map((w:any, i:number) => (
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

const TopMaps = () => {
  const { topMaps } = mockData as any;
  return (
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
      <h3 className="text-gray-400 text-sm mb-3">TOP MAPS</h3>
      <div className="space-y-2">
        {topMaps.map((m:any, i:number) => (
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
                  <TopAgent />
                </div>
                <div className="md:col-span-4 col-span-12">
                  <OtherAgents />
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
                  <TopAgentsTable />
                </div>
                <div className="col-span-12">
                  <LastMatchesLarge overview={overview} />
                </div>
              </div>
            </div>
            
            <div className="md:col-span-3 col-span-12">
              <div className="space-y-4">
                <RatingsPanel />
                <PremierRoster />
                <AccuracyPanel />
                <RolesPanel />
                <TopWeaponsList />
                <TopMaps />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsIndex;

