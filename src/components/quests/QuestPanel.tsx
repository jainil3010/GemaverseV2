import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Target, Clock, Zap, RefreshCw, Gamepad2, MapPin, Crosshair, ArrowRight, Instagram, Twitter, Youtube } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { useSelector } from "react-redux";
import { AppState } from "@/utils/store";

interface Quest {
  id: string;
  description: string;
  target: number;
  progress: number;
  xpReward: number;
  completed: boolean;
  expiresAt: string;
  isClaimable?: boolean;
}

interface Challenge {
  _id: string;
  Title: string;
  difficulty: string;
  Amount: number;
  XP: number;
  Token: number;
}

interface FocusGoal {
  description: string;
  target: number;
  progress: number;
  completed: boolean;
  expiresAt: string;
}

const QuestPanel: React.FC = () => {
  const userId = useSelector((state: AppState) => state.auth.userId);
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
  const [dailyQuests, setDailyQuests] = useState<Quest[]>([]);
  const [weeklyQuests, setWeeklyQuests] = useState<Quest[]>([]);
  const [focusGoal, setFocusGoal] = useState<FocusGoal | null>(null);
  const [loading, setLoading] = useState(true);
  const [resetDate, setResetDate] = useState<string>("");
  const [timeRemaining, setTimeRemaining] = useState<string>("00h 00m 00s");

  useEffect(() => {
    const fetchQuests = async () => {
      try {
        // Fetch daily challenges and user data in parallel
        const [challengesResponse, userDataResponse, weeklyData, focusGoalData] = await Promise.all([
          fetch(`${API_BASE_URL}/challenge/getValorantChallenges`, {
            credentials: 'include',
          }),
          apiFetch<any>(`/user/getuserdata?uid=${userId}`),
          apiFetch<{ quests: Quest[] }>(`/quests/weekly?uid=${userId}`).catch(() => ({ quests: [] })),
          apiFetch<{ focusGoal: FocusGoal }>(`/quests/focus-goal?uid=${userId}`).catch(() => ({ focusGoal: null })),
        ]);

        const challengesData = await challengesResponse.json();
        
        // Extract reset date (last item without _id)
        const resetDateObj = challengesData.find((item: any) => !item._id);
        if (resetDateObj?.newDate) {
          setResetDate(new Date(resetDateObj.newDate).toISOString());
        }

        // Filter out the date object and map challenges to Quest format
        const challenges: Challenge[] = challengesData.filter((item: any) => item._id);
        const userProgress = userDataResponse?.Valorant_progress || 0;
        const challengeCompleted = userDataResponse?.ChallengeCompleted || [];
        const challengeOngoing = userDataResponse?.ChallengeOngoing;

        const mappedQuests: Quest[] = challenges.map((challenge) => {
          const isOngoing = challengeOngoing?.toString() === challenge._id;
          // All challenges show progress - use userProgress if it's the ongoing one, otherwise 0
          const progress = isOngoing ? userProgress : 0;
          const isCompleted = Array.isArray(challengeCompleted) 
            ? challengeCompleted.includes(challenge._id) 
            : challengeCompleted === challenge._id;
          // Challenge is claimable when progress >= target and not already completed
          const isClaimable = !isCompleted && progress >= challenge.Amount;

          return {
            id: challenge._id,
            description: challenge.Title,
            target: challenge.Amount,
            progress: progress,
            xpReward: challenge.XP,
            completed: isCompleted,
            expiresAt: resetDateObj?.newDate ? new Date(resetDateObj.newDate).toISOString() : new Date().toISOString(),
            isClaimable: isClaimable,
          };
        });

        setDailyQuests(mappedQuests);
        setWeeklyQuests(weeklyData.quests || []);
        setFocusGoal(focusGoalData.focusGoal || null);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching quests:", error);
        setLoading(false);
      }
    };

    if (userId) {
      fetchQuests();
    }
  }, [userId, API_BASE_URL]);

  // Timer useEffect - must be before any conditional returns
  useEffect(() => {
    const targetDate = resetDate || dailyQuests[0]?.expiresAt;
    if (!targetDate) return;

    const formatTimeRemaining = (expiresAt: string) => {
      const timeDiff = Math.max(0, new Date(expiresAt).getTime() - Date.now());
      const hours = Math.floor(timeDiff / (1000 * 60 * 60));
      const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);
      return `${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m ${String(seconds).padStart(2, '0')}s`;
    };

    const updateTimer = () => {
      setTimeRemaining(formatTimeRemaining(targetDate));
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [resetDate, dailyQuests]);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#1E40AF]"></div>
      </div>
    );
  }

  const getQuestIcon = (description: string) => {
    const desc = description.toLowerCase();
    if (desc.includes("instagram")) return <Instagram className="w-5 h-5 text-[#E1306C]" />;
    if (desc.includes("twitter")) return <Twitter className="w-5 h-5 text-[#1DA1F2]" />;
    if (desc.includes("youtube")) return <Youtube className="w-5 h-5 text-[#FF0000]" />;
    if (desc.includes("play") || desc.includes("ranked")) return <Gamepad2 className="w-5 h-5" />;
    if (desc.includes("haven") || desc.includes("map") || desc.includes("win")) return <MapPin className="w-5 h-5" />;
    if (desc.includes("first blood") || desc.includes("kill")) return <Crosshair className="w-5 h-5" />;
    return <Target className="w-5 h-5" />;
  };

  const QuestCard = ({ quest, type }: { quest: Quest; type: "daily" | "weekly" }) => {
    const progressPercentage = Math.min((quest.progress / quest.target) * 100, 100);
    const timeRemaining = new Date(quest.expiresAt).getTime() - Date.now();
    const hoursRemaining = Math.floor(timeRemaining / (1000 * 60 * 60));
    const minutesRemaining = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));

    // Check if quest is completed/claimed
    const isClaimed = quest.completed;

    return (
      <div className="bg-gradient-to-br from-[#1E40AF]/10 via-[#0F1419] to-[#FF4655]/10 border border-white/20 rounded-xl p-4 backdrop-blur-md shadow-[0_4px_16px_0_rgba(30,64,175,0.1)] hover:border-[#1E40AF]/40 transition-all duration-300">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#1E40AF]/20 to-[#FF4655]/20 border border-white/10 flex items-center justify-center flex-shrink-0 backdrop-blur-sm">
            {getQuestIcon(quest.description)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-white mb-1">{quest.description}</p>
            <div className="flex items-center gap-1 text-sm text-gray-400">
              <span>XP earned:</span>
              <span className="text-[#FFD700] font-semibold">{quest.xpReward}</span>
            </div>
          </div>
          {isClaimed ? (
            <button className="bg-white/10 text-gray-400 px-4 py-2 rounded-lg font-medium text-sm flex-shrink-0 cursor-not-allowed border border-white/10">
              Claimed
            </button>
          ) : quest.isClaimable ? (
            <button className="bg-gradient-to-r from-[#1E40AF] to-[#3B82F6] hover:from-[#1E40AF]/80 hover:to-[#3B82F6]/80 text-white px-4 py-2 rounded-lg font-medium text-sm flex-shrink-0 transition-all duration-300 shadow-[0_4px_12px_0_rgba(30,64,175,0.3)]">
              Claim
            </button>
          ) : null}
        </div>
        {/* Progress Bar */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span>{quest.progress} / {quest.target}</span>
            <span>{Math.round(progressPercentage)}%</span>
          </div>
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className={`h-full rounded-full relative ${
                isClaimed
                  ? "bg-gradient-to-r from-green-500 to-green-400"
                  : progressPercentage === 100
                  ? "bg-gradient-to-r from-[#1E40AF] via-[#3B82F6] to-[#FF4655]"
                  : "bg-gradient-to-r from-[#1E40AF] to-[#3B82F6]"
              }`}
            >
              {progressPercentage === 100 && !isClaimed && (
                <motion.div
                  animate={{
                    opacity: [0.5, 1, 0.5],
                    boxShadow: [
                      '0 0 8px rgba(30, 64, 175, 0.5)',
                      '0 0 16px rgba(255, 70, 85, 0.8)',
                      '0 0 8px rgba(30, 64, 175, 0.5)'
                    ]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                  className="absolute inset-0 rounded-full"
                />
              )}
            </motion.div>
          </div>
        </div>
      </div>
    );
  };


  const getDaysRemaining = (expiresAt: string) => {
    const timeRemaining = new Date(expiresAt).getTime() - Date.now();
    return Math.ceil(timeRemaining / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="space-y-8">
      {/* Daily Quests Section */}
      <div className="bg-gradient-to-br from-[#1E40AF]/10 via-[#0F1419] to-[#FF4655]/10 border border-white/20 rounded-2xl p-6 backdrop-blur-md shadow-[0_8px_32px_0_rgba(30,64,175,0.15)]">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-white">Daily Quests</h3>
          <div className="flex items-center gap-2 text-gray-400 text-sm bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
            <RefreshCw className="w-4 h-4" />
            <span>Resets in {timeRemaining || "00h 00m 00s"}</span>
          </div>
        </div>
        <p className="text-gray-400 text-sm mb-6">
          Complete daily quests to earn XP and progress your battle pass.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {dailyQuests.slice(0, 3).map((quest) => (
            <QuestCard key={quest.id} quest={quest} type="daily" />
          ))}
        </div>
      </div>

      {/* Weekly Focus Goal Section */}
      {focusGoal && (
        <div className="bg-gradient-to-br from-[#1E40AF]/10 via-[#0F1419] to-[#FF4655]/10 border border-white/20 rounded-2xl p-6 backdrop-blur-md shadow-[0_8px_32px_0_rgba(30,64,175,0.15)]">
          <div className="flex items-center gap-2 mb-6">
            <Target className="w-6 h-6 text-[#FFD700]" />
            <h3 className="text-2xl font-bold text-white">Your Focus This Week</h3>
          </div>
          <p className="text-gray-300 text-lg mb-6 font-sans">{focusGoal.description}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-gradient-to-br from-[#1E40AF]/20 to-[#0F1419] border border-white/20 rounded-xl p-6 backdrop-blur-sm shadow-[0_4px_16px_0_rgba(30,64,175,0.1)]">
              <p className="text-4xl font-bold text-white mb-1">
                {focusGoal.progress}/{focusGoal.target} Games
              </p>
            </div>
            <div className="bg-gradient-to-br from-[#FF4655]/20 to-[#0F1419] border border-white/20 rounded-xl p-6 backdrop-blur-sm shadow-[0_4px_16px_0_rgba(255,70,85,0.1)]">
              <p className="text-4xl font-bold text-green-400 mb-1">
                {Math.max(0, focusGoal.target - focusGoal.progress)} Solo Deaths
              </p>
              <p className="text-gray-400 text-sm">(Goal: &lt;{focusGoal.target})</p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-gray-400 text-sm">
              {getDaysRemaining(focusGoal.expiresAt)} days left
            </p>
            <button className="flex items-center gap-2 text-white hover:text-[#1E40AF] transition-colors font-medium">
              View Progress <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuestPanel;
