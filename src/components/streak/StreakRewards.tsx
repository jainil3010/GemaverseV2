import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Trophy, Lock, CheckCircle2, Info } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { useSelector } from "react-redux";
import { AppState } from "@/utils/store";

interface StreakDay {
  day: number;
  reward: number | string;
  claimed: boolean;
  locked: boolean;
  isSpecial?: boolean; // Day 7 special reward
}

const StreakRewards: React.FC = () => {
  const userId = useSelector((state: AppState) => state.auth.userId);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [streakDays, setStreakDays] = useState<StreakDay[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStreakData = async () => {
      try {
        // TODO: Replace with actual API call
        // For now, use mock data
        const mockStreak = 2; // Current streak day
        
        const days: StreakDay[] = [
          { day: 1, reward: 5, claimed: true, locked: false },
          { day: 2, reward: 50, claimed: false, locked: false },
          { day: 3, reward: 100, claimed: false, locked: true },
          { day: 4, reward: 200, claimed: false, locked: true },
          { day: 5, reward: 400, claimed: false, locked: true },
          { day: 6, reward: 800, claimed: false, locked: true },
          { day: 7, reward: "100 - 50K", claimed: false, locked: true, isSpecial: true },
        ];

        // Update based on current streak
        days.forEach((day, index) => {
          if (index < mockStreak) {
            day.claimed = true;
            day.locked = false;
          } else if (index === mockStreak) {
            day.locked = false;
          }
        });

        setCurrentStreak(mockStreak);
        setStreakDays(days);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching streak data:", error);
        setLoading(false);
      }
    };

    if (userId) {
      fetchStreakData();
    }
  }, [userId]);

  const handleClaim = async (day: number) => {
    try {
      // TODO: Implement claim API call
      console.log(`Claiming reward for day ${day}`);
      // Update local state
      setStreakDays(prev => prev.map(d => 
        d.day === day ? { ...d, claimed: true } : d
      ));
    } catch (error) {
      console.error("Error claiming reward:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#1E40AF]"></div>
      </div>
    );
  }

  return (
    <div className="bg-[#0F1419] border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4">
          <h3 className="text-2xl font-bold text-white">7 Day Streak Rewards</h3>
          <button className="text-gray-400 hover:text-white transition-colors">
            <Info className="w-5 h-5" />
          </button>
        </div>
        <div className="relative">
          <Trophy className="w-16 h-16 text-[#FFD700]" />
          <button className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-white/10 hover:bg-white/20 text-white text-xs px-3 py-1 rounded-full border border-white/20">
            About rewards
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {streakDays.map((day) => (
          <motion.div
            key={day.day}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: day.day * 0.1 }}
            className={`flex-shrink-0 w-32 rounded-xl p-4 border-2 ${
              day.isSpecial
                ? "bg-gradient-to-br from-[#FFD700]/20 to-[#FFD700]/10 border-[#FFD700]/50"
                : day.claimed
                ? "bg-white/5 border-green-500/50"
                : day.locked
                ? "bg-white/5 border-white/10"
                : "bg-white/5 border-[#1E40AF]/50"
            }`}
          >
            <div className="text-center">
              <p className="text-xs text-gray-400 mb-2">Day {day.day}</p>
              <div className="w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                {day.isSpecial ? (
                  <div className="w-10 h-10 rounded-lg bg-[#FFD700]/20 flex items-center justify-center">
                    <span className="text-[#FFD700] text-xl">💎</span>
                  </div>
                ) : (
                  <div className={`w-10 h-10 rounded-lg ${
                    day.claimed ? "bg-green-500/20" : "bg-[#1E40AF]/20"
                  } flex items-center justify-center`}>
                    <span className={`text-xl ${
                      day.claimed ? "text-green-400" : "text-[#1E40AF]"
                    }`}>💎</span>
                  </div>
                )}
              </div>
              <p className={`text-lg font-bold mb-3 ${
                day.isSpecial ? "text-[#FFD700]" : "text-white"
              }`}>
                {typeof day.reward === "string" ? day.reward : day.reward}
              </p>
              {day.claimed ? (
                <div className="bg-green-500/20 text-green-400 text-xs py-2 rounded-lg flex items-center justify-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Claimed</span>
                </div>
              ) : day.locked ? (
                <div className="bg-white/10 text-gray-400 text-xs py-2 rounded-lg flex items-center justify-center gap-1">
                  <Lock className="w-3 h-3" />
                  <span>Locked</span>
                </div>
              ) : (
                <button
                  onClick={() => handleClaim(day.day)}
                  className="w-full bg-[#1E40AF] hover:bg-[#1E40AF]/80 text-white text-xs py-2 rounded-lg transition-colors"
                >
                  Claim
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default StreakRewards;
