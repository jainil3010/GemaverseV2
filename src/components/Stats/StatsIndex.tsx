import React from "react";
import Image from "next/image";
import { mockData } from "../mockData";

// Navigation component (platform-style colors)
const Navigation = ({user}:{user:any}) => {
  return (
    <div className="bg-black/60 backdrop-blur p-4 flex justify-between items-center border-b border-gray-800">
      <div className="flex gap-6">
        <button className="dashBoardRedBtn text-white px-4 py-1 rounded text-sm font-medium">ALL</button>
        <button className="text-gray-300 px-4 py-1 rounded text-sm font-medium">COMPETITIVE</button>
        <button className="text-gray-300 px-4 py-1 rounded text-sm font-medium">UNRATED</button>
        <button className="text-gray-300 px-4 py-1 rounded text-sm font-medium">DEATHMATCH</button>
        <button className="text-gray-300 px-4 py-1 rounded text-sm font-medium">SPIKE RUSH</button>
        <button className="text-gray-300 px-4 py-1 rounded text-sm font-medium">POST ANALYSIS (LAST MATCH)</button>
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
        <div className="w-1/3 relative">
          <Image src={topAgent.image} alt={topAgent.name} width={256} height={256} className="absolute bottom-0 right-0 h-full w-auto" />
        </div>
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
          <div className="w-24 h-24 relative">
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
const CompetitiveOverview = () => {
  const { competitiveOverview } = mockData;
  
  return (
    <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-gray-400 text-sm font-medium">COMPETITIVE OVERVIEW</h2>
        <span className="text-[#00FFFF] text-xs">{competitiveOverview.act}</span>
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
              strokeDasharray={`${Number(String(competitiveOverview.winRate).replace('%', '')) || 0}, 100`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white font-bold text-sm">{competitiveOverview.winRate}</span>
          </div>
        </div>
        
        <div className="flex-1 flex">
          <div className="flex-1 bg-[#00FFFF] bg-opacity-20 border border-[#00FFFF] rounded p-2 mr-2">
            <p className="text-[#00FFFF] font-bold text-center">{competitiveOverview.wins} WINS</p>
          </div>
          <div className="flex-1 bg-[#00FFFF] bg-opacity-10 border border-[#00FFFF] rounded p-2">
            <p className="text-[#00FFFF] font-bold text-center">{competitiveOverview.losses} LOSE</p>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-4">
        <div>
          <p className="text-gray-400 text-xs">Kills</p>
          <p className="text-white font-bold">{competitiveOverview.stats.kills}</p>
        </div>
        <div>
          <p className="text-gray-400 text-xs">Headshots</p>
          <p className="text-white font-bold">{competitiveOverview.stats.headshots}</p>
        </div>
        <div>
          <p className="text-gray-400 text-xs">Deaths</p>
          <p className="text-white font-bold">{competitiveOverview.stats.deaths}</p>
        </div>
        <div>
          <p className="text-gray-400 text-xs">Kills/Round</p>
          <p className="text-white font-bold">{competitiveOverview.ratios.killsPerRound}</p>
        </div>
        <div>
          <p className="text-gray-400 text-xs">Headshot %</p>
          <p className="text-white font-bold">{competitiveOverview.ratios.headshotPercentage}</p>
        </div>
        <div>
          <p className="text-gray-400 text-xs">Deaths/Round</p>
          <p className="text-white font-bold">{competitiveOverview.ratios.deathsPerRound}</p>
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

// Main Dashboard component
const StatsIndex = ({user}:{user:any}) => {

  console.log(user);
  return (
    <div className="flex h-screen text-white">
      
      <div className="flex-1 flex flex-col">
        <Navigation user={user}/>
        
        <div className="flex-1 p-4 overflow-auto">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-8">
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-8">
                  <TopAgent />
                </div>
                <div className="col-span-4">
                  <OtherAgents />
                </div>
                <div className="col-span-12">
                  <CompetitiveOverview />
                </div>
              </div>
            </div>
            
            <div className="col-span-4">
              <div className="space-y-4">
                <LastMatch />
                <Rating />
                <TopWeapon />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsIndex;

