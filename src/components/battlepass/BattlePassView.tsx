import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/router";
import { ArrowLeft } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { useSelector } from "react-redux";
import { AppState } from "@/utils/store";
import { Gift, Lock, CheckCircle2, Star, Zap, Trophy, Award, Crown } from "lucide-react";
import confetti from "canvas-confetti";

interface Reward {
  tier: number;
  type: string;
  name: string;
  description: string;
  isPremium?: boolean;
}

interface TierProgress {
  tier: number;
  totalXP: number;
  xpInCurrentTier: number;
  xpNeededForNextTier: number;
  progressPercentage: number;
  seasonId: string;
  seasonEndDate?: string;
}

const BattlePassView: React.FC = () => {
  const router = useRouter();
  const userId = useSelector((state: AppState) => state.auth.userId);
  const [tierProgress, setTierProgress] = useState<TierProgress | null>(null);
  const [rewards, setRewards] = useState<Reward[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTier, setSelectedTier] = useState<number | null>(null);
  const [expandedClaimableTier, setExpandedClaimableTier] = useState<number | null>(null);
  const [leaderboardStats, setLeaderboardStats] = useState<{ rank: number; totalPlayers: number; topPercent: number } | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [progressData, rewardsData, leaderboardData] = await Promise.all([
          apiFetch<TierProgress>(`/battlepass/tier-progress?uid=${userId}`),
          apiFetch<{ rewards: Reward[] }>(`/battlepass/rewards?uid=${userId}`),
          apiFetch<{ rank: number; totalPlayers: number; topPercent: number }>(`/battlepass/leaderboard-stats?uid=${userId}`).catch(() => null),
        ]);

        setTierProgress(progressData);
        setRewards(rewardsData.rewards || []);
        if (leaderboardData) {
          setLeaderboardStats(leaderboardData);
        } else {
          // Fallback data for demo
          setLeaderboardStats({ rank: 1500, totalPlayers: 50000, topPercent: 3 });
        }
        setLoading(false);
      } catch (error) {
        console.error("Error fetching battle pass data:", error);
        // Set fallback leaderboard data
        setLeaderboardStats({ rank: 1500, totalPlayers: 50000, topPercent: 3 });
        setLoading(false);
      }
    };

    if (userId) {
      fetchData();
    }
  }, [userId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#1E40AF]"></div>
      </div>
    );
  }

  if (!tierProgress) {
    return <div className="text-center p-8 text-gray-400">Failed to load battle pass data</div>;
  }

  const currentTier = tierProgress.tier;
  const premiumTierStart = 51;

  return (
    <div className="px-4 md:px-8 lg:px-16 pb-6">
      <div className="max-w-7xl md:mx-16">
        {/* Back Button */}
        <motion.button
          onClick={() => router.push("/dashboard")}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors duration-200 group"
          whileHover={{ x: -4 }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft className="w-5 h-5 group-hover:text-[#1E40AF] transition-colors" />
          <span className="text-sm font-medium">Back to Dashboard</span>
        </motion.button>

        {/* Current Tier Display */}
        <div className="bg-gradient-to-br from-[#1E40AF]/20 to-[#FF4655]/20 border border-[#1E40AF]/30 rounded-2xl p-6 mb-6 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-400 font-sans mb-1">Current Tier</p>
              <p className="text-5xl font-bold text-[#FFD700]">{currentTier}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-400 font-sans mb-1">Total XP</p>
              <p className="text-2xl font-bold text-white">{tierProgress.totalXP.toLocaleString()}</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-4">
            <div className="flex justify-between text-sm text-gray-400 mb-2 font-sans">
              <span>Tier {currentTier}</span>
              <span>Tier {currentTier + 1}</span>
            </div>
            <div className="bg-white/5 rounded-full h-4 overflow-hidden relative shadow-lg">
              {/* Animated Progress Fill */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${tierProgress.progressPercentage}%` }}
                transition={{ 
                  duration: 1.2,
                  ease: [0.43, 0.13, 0.23, 0.96],
                  delay: 0.2
                }}
                className="relative h-full rounded-full overflow-hidden"
              >
                {/* Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#1E40AF] via-[#3B82F6] to-[#FF4655] rounded-full" />
                
                {/* Glow Effect */}
                <motion.div
                  animate={{
                    opacity: [0.5, 1, 0.5],
                    boxShadow: [
                      '0 0 10px rgba(30, 64, 175, 0.5)',
                      '0 0 20px rgba(255, 70, 85, 0.8)',
                      '0 0 10px rgba(30, 64, 175, 0.5)'
                    ]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                  className="absolute inset-0 rounded-full"
                  style={{
                    boxShadow: '0 0 15px rgba(30, 64, 175, 0.6), 0 0 25px rgba(255, 70, 85, 0.4)'
                  }}
                />
              </motion.div>
              
              {/* Shine Effect - Only after animation completes */}
              {tierProgress.progressPercentage > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ 
                    opacity: [0, 1, 1, 0],
                    x: ['-30%', `${tierProgress.progressPercentage + 30}%`]
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    repeatDelay: 1,
                    ease: 'linear',
                    delay: 1.4 // Wait for progress bar animation to complete
                  }}
                  className="absolute top-0 left-0 h-full w-1/3 pointer-events-none z-10"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.6), transparent)',
                    filter: 'blur(8px)',
                    clipPath: `inset(0 ${100 - tierProgress.progressPercentage}% 0 0)`
                  }}
                />
              )}
            </div>
            <motion.p 
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-xs text-gray-500 mt-2 text-center font-sans"
            >
              {tierProgress.xpInCurrentTier} / {tierProgress.xpNeededForNextTier} XP to next tier
            </motion.p>
          </div>

          {/* Season Info */}
          {tierProgress.seasonEndDate && (
            <div className="text-center">
              <p className="text-sm text-gray-400 font-sans">
                Season ends: {new Date(tierProgress.seasonEndDate).toLocaleDateString()}
              </p>
            </div>
          )}
        </div>

        {/* Tier List - All Tiers 1-100 */}
        <div className="bg-gradient-to-br from-[#1E40AF]/10 via-[#0F1419] to-[#FF4655]/10 border border-white/20 rounded-2xl p-6 backdrop-blur-md shadow-[0_8px_32px_0_rgba(30,64,175,0.15)] overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold text-white">Battle Pass Tiers</h3>
              <p className="text-sm text-gray-400 mt-1">
                <span className="text-white font-semibold">Session 1:</span> Ascent
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span className="text-[#1E40AF]">Free (1-50)</span>
              <span className="text-gray-500">|</span>
              <span className="text-[#FFD700]">Premium (51-100)</span>
            </div>
          </div>
          
          {/* All Tiers 1-100 in one scrollable row - Rewards Track Style */}
          <div className="flex items-start gap-4 overflow-x-auto pb-6 scrollbar-hide">
            {Array.from({ length: 100 }, (_, i) => {
              const tier = i + 1;
              const reward = rewards.find(r => r.tier === tier);
              const isUnlocked = tier < currentTier;
              const isCurrent = tier === currentTier;
              const isUnlockable = tier === currentTier + 1;
              const isLocked = tier > currentTier + 1;
              const isPremium = tier >= premiumTierStart;
              
              // Get reward icon
              const getRewardIcon = () => {
                if (isLocked) return <Lock className="w-8 h-8 text-gray-400" />;
                if (isUnlockable) return isPremium ? <Star className="w-8 h-8 text-[#FFD700]" /> : <Zap className="w-8 h-8 text-[#3B82F6]" />;
                if (isUnlocked) return <Trophy className="w-8 h-8 text-[#3B82F6]" />;
                return <Gift className="w-8 h-8 text-[#FF4655]" />;
              };

              const handleCardClick = () => {
                if (isUnlockable) {
                  setExpandedClaimableTier(tier);
                } else {
                  setSelectedTier(tier);
                }
              };

              return (
                <div
                  key={tier}
                  onClick={handleCardClick}
                  className="relative flex flex-col items-center cursor-pointer group flex-shrink-0"
                  style={{ width: '120px' }}
                >
                  {/* Reward Card */}
                  <motion.div
                    className={`
                      relative w-[100px] h-[100px] rounded-lg transition-all duration-200
                      flex items-center justify-center
                      ${isCurrent 
                        ? 'bg-gradient-to-br from-purple-900/80 to-purple-800/60 border-2 border-pink-500 shadow-[0_0_20px_rgba(236,72,153,0.6)]' 
                        : isUnlocked
                          ? isPremium
                            ? 'bg-gradient-to-br from-purple-900/60 to-purple-800/40 border-2 border-[#FFD700] shadow-[0_0_15px_rgba(255,215,0,0.6)]'
                            : 'bg-gradient-to-br from-blue-900/60 to-blue-800/40 border-2 border-blue-500'
                          : isPremium
                            ? 'bg-gray-800/60 border-2 border-[#FFD700]/50 shadow-[0_0_10px_rgba(255,215,0,0.4)]'
                            : 'bg-gray-800/60 border border-gray-600'
                      }
                      group-hover:scale-105
                    `}
                    animate={isUnlockable && expandedClaimableTier === tier ? {
                      rotateY: 180,
                      scale: 1.2,
                    } : {}}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {/* Reward Icon */}
                    <div className="flex items-center justify-center">
                      {getRewardIcon()}
                    </div>

                    {/* Status Indicators */}
                    {isUnlocked && (
                      <div className="absolute top-2 right-2">
                        <CheckCircle2 className="w-5 h-5 text-green-500" fill="currentColor" />
                      </div>
                    )}
                    
                    {isCurrent && (
                      <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2">
                        <span className="text-[10px] font-bold text-red-500 bg-black/50 px-1.5 py-0.5 rounded">
                          NEW!
                        </span>
                      </div>
                    )}
                  </motion.div>

                  {/* Tier Number and Description */}
                  <div className="mt-2 text-center w-full">
                    <p className={`text-xs font-medium ${isCurrent ? 'text-red-500' : 'text-white'}`}>
                      Tier {tier}
                    </p>
                    {reward && (
                      <p className="text-[10px] text-gray-400 mt-0.5 truncate">
                        {reward.description || reward.name}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Leaderboard Stats Section */}
        {leaderboardStats && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-[#1E40AF]/10 via-[#0F1419] to-[#FF4655]/10 border border-white/20 rounded-2xl p-6 backdrop-blur-md shadow-[0_8px_32px_0_rgba(30,64,175,0.15)] mt-6"
          >
            <div className="flex flex-col items-center text-center">
              <div className="mb-2">
                <p className="text-3xl font-bold text-white">
                  You&apos;re in the top <span className="text-[#FFD700]">{leaderboardStats.topPercent}%</span>
                </p>
              </div>
              <div className="mt-2">
                <p className="text-sm text-gray-400 font-sans">
                  Your rank is <span className="text-white font-semibold">{leaderboardStats.rank.toLocaleString()}</span> from <span className="text-white font-semibold">{leaderboardStats.totalPlayers.toLocaleString()}</span> players • Keep grinding
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Premium Upgrade Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 border border-white/20 rounded-2xl p-6 backdrop-blur-md shadow-lg mt-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <Crown className="w-6 h-6 text-[#FFD700]" fill="#FFD700" />
            <h3 className="text-2xl font-bold text-white">Unlock Premium</h3>
          </div>
          
          <div className="space-y-3 mb-6">
            <div className="flex items-start gap-2">
              <Star className="w-4 h-4 text-[#FFD700] mt-0.5 flex-shrink-0" fill="#FFD700" />
              <p className="text-white text-sm font-sans">Tiers 51-100 with exclusive rewards</p>
            </div>
            <div className="flex items-start gap-2">
              <Star className="w-4 h-4 text-[#FFD700] mt-0.5 flex-shrink-0" fill="#FFD700" />
              <p className="text-white text-sm font-sans">1.5x XP boost on all activities</p>
            </div>
            <div className="flex items-start gap-2">
              <Star className="w-4 h-4 text-[#FFD700] mt-0.5 flex-shrink-0" fill="#FFD700" />
              <p className="text-white text-sm font-sans">5 daily quests instead of 3</p>
            </div>
            <div className="flex items-start gap-2">
              <Star className="w-4 h-4 text-[#FFD700] mt-0.5 flex-shrink-0" fill="#FFD700" />
              <p className="text-white text-sm font-sans">Instant unlock: All agent learning paths</p>
            </div>
          </div>

          <button
            onClick={() => router.push("/premium")}
            className="w-full bg-gradient-to-b from-[#FFA500] to-[#FF8C00] hover:from-[#FF8C00] hover:to-[#FFA500] text-black font-bold py-3 px-6 rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
          >
            Upgrade Now - $20
          </button>
        </motion.div>

        {/* Expanded Claimable Card Modal */}
        {expandedClaimableTier !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4"
            onClick={() => setExpandedClaimableTier(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotateY: 180 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="bg-[#0F1419] border border-white/20 rounded-2xl p-8 w-fit max-w-md"
              onClick={(e) => e.stopPropagation()}
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="flex flex-col items-center">
                {/* Expanded Card */}
                <div
                  className={`
                    relative w-[200px] h-[200px] rounded-lg mb-6
                    flex items-center justify-center
                    ${expandedClaimableTier >= premiumTierStart
                      ? 'bg-gradient-to-br from-purple-900/60 to-purple-800/40 border-2 border-[#FFD700] shadow-[0_0_30px_rgba(255,215,0,0.8)]'
                      : 'bg-gradient-to-br from-blue-900/60 to-blue-800/40 border-2 border-[#3B82F6] shadow-[0_0_30px_rgba(59,130,246,0.8)]'
                    }
                  `}
                >
                  <div className="flex items-center justify-center">
                    {expandedClaimableTier >= premiumTierStart 
                      ? <Star className="w-16 h-16 text-[#FFD700]" />
                      : <Zap className="w-16 h-16 text-[#3B82F6]" />
                    }
                  </div>
                </div>

                {/* Reward Info */}
                <h3 className="text-2xl font-bold mb-2 text-white">Tier {expandedClaimableTier}</h3>
                {rewards.find(r => r.tier === expandedClaimableTier) && (
                  <p className="text-gray-400 mb-6 text-center font-sans">
                    {rewards.find(r => r.tier === expandedClaimableTier)?.description}
                  </p>
                )}

                {/* Claim Button */}
                <button
                  onClick={async (e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = rect.left + rect.width / 2;
                    const y = rect.top + rect.height / 2;
                    
                    // Trigger confetti from button position
                    confetti({
                      particleCount: 100,
                      spread: 70,
                      origin: { 
                        x: x / window.innerWidth, 
                        y: y / window.innerHeight 
                      },
                      colors: ['#FFD700', '#FF4655', '#3B82F6', '#1E40AF', '#FFA500', '#FFFFFF'],
                      startVelocity: 30,
                      gravity: 0.8,
                      ticks: 200,
                    });
                    
                    // Additional burst effect
                    setTimeout(() => {
                      confetti({
                        particleCount: 50,
                        angle: 60,
                        spread: 55,
                        origin: { 
                          x: x / window.innerWidth, 
                          y: y / window.innerHeight 
                        },
                        colors: ['#FFD700', '#FF4655', '#3B82F6'],
                      });
                      confetti({
                        particleCount: 50,
                        angle: 120,
                        spread: 55,
                        origin: { 
                          x: x / window.innerWidth, 
                          y: y / window.innerHeight 
                        },
                        colors: ['#FFD700', '#FF4655', '#3B82F6'],
                      });
                    }, 250);
                    
                    // Claim the reward
                    try {
                      // TODO: Implement actual claim logic
                      // await apiFetch(`/battlepass/claim-reward`, { method: 'POST', body: { tier: expandedClaimableTier } });
                      
                      // Close modal after a short delay
                      setTimeout(() => {
                        setExpandedClaimableTier(null);
                        // Refresh data
                        if (userId) {
                          apiFetch<TierProgress>(`/battlepass/tier-progress?uid=${userId}`).then(setTierProgress);
                        }
                      }, 2000);
                    } catch (error) {
                      console.error("Error claiming reward:", error);
                    }
                  }}
                  className={`
                    w-full px-6 py-3 rounded-lg font-semibold text-white transition-all duration-200 relative overflow-hidden
                    ${expandedClaimableTier >= premiumTierStart
                      ? 'bg-gradient-to-r from-[#FFD700] to-[#FFA500] hover:from-[#FFA500] hover:to-[#FFD700]'
                      : 'bg-gradient-to-r from-[#1E40AF] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#1E40AF]'
                    }
                    hover:scale-105 active:scale-95
                  `}
                >
                  Claim
                </button>

                {/* Close Button */}
                <button
                  onClick={() => setExpandedClaimableTier(null)}
                  className="mt-4 text-gray-400 hover:text-white text-sm transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}


        {/* Reward Detail Modal */}
        {selectedTier !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4"
            onClick={() => setSelectedTier(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-[#0F1419] border border-white/20 rounded-2xl p-8 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-2">Tier {selectedTier}</h3>
                {rewards.find(r => r.tier === selectedTier) ? (
                  <>
                    <p className="text-gray-400 mb-4 font-sans">
                      {rewards.find(r => r.tier === selectedTier)?.description}
                    </p>
                    {selectedTier >= premiumTierStart && (
                      <p className="text-[#FFD700] text-sm font-semibold mb-4">
                        Premium Tier - Upgrade to unlock
                      </p>
                    )}
                  </>
                ) : (
                  <p className="text-gray-400 font-sans">No reward at this tier</p>
                )}
                <button
                  onClick={() => setSelectedTier(null)}
                  className="px-6 py-2 bg-gradient-to-r from-[#1E40AF] to-[#FF4655] text-white rounded-lg font-medium"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default BattlePassView;
