import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trophy, Zap } from "lucide-react";
import { useSelector } from "react-redux";
import { AppState } from "@/utils/store";
import confetti from "canvas-confetti";

interface StreakData {
  streakDay: number;
  xpAwarded: number;
  message: string;
}

const StreakLoginPopup: React.FC = () => {
  const userId = useSelector((state: AppState) => state.auth.userId);
  const [showPopup, setShowPopup] = useState(false);
  const [streakData, setStreakData] = useState<StreakData | null>(null);
  const [hasChecked, setHasChecked] = useState(false);

  useEffect(() => {
    const checkStreak = async () => {
      if (!userId || hasChecked) return;

      try {
        // Check if we've already shown the popup today
        const lastShown = localStorage.getItem(`streakPopupShown_${userId}`);
        const today = new Date().toDateString();
        
        if (lastShown === today) {
          setHasChecked(true);
          return;
        }

        // Fetch streak data from backend
        const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
        const response = await fetch(`${API_BASE_URL}/user/check-login-streak?uid=${userId}`, {
          credentials: 'include',
        });
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        
        const data = await response.json() as StreakData;
        
        if (data && data.streakDay > 0) {
          setStreakData(data);
          setShowPopup(true);
          localStorage.setItem(`streakPopupShown_${userId}`, today);
          
          // Trigger confetti
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#FFD700', '#FF4655', '#3B82F6', '#1E40AF', '#FFA500'],
          });
        }
        
        setHasChecked(true);
      } catch (error) {
        console.error("Error checking login streak:", error);
        setHasChecked(true);
      }
    };

    if (userId) {
      checkStreak();
    }
  }, [userId, hasChecked]);

  const getStreakMessage = (day: number) => {
    const messages: { [key: number]: string } = {
      1: "1st",
      2: "2nd",
      3: "3rd",
      7: "7th",
    };
    return messages[day] || `${day}th`;
  };

  const handleClose = () => {
    setShowPopup(false);
  };

  return (
    <AnimatePresence>
      {showPopup && streakData && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-sm px-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-gradient-to-br from-[#1E40AF]/20 via-[#0F1419] to-[#FF4655]/20 border-2 border-[#FFD700]/50 rounded-2xl p-8 w-fit max-w-md relative overflow-hidden"
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Content */}
            <div className="flex flex-col items-center text-center">
              {/* Icon */}
              <div className="mb-4">
                {streakData.streakDay === 7 ? (
                  <Trophy className="w-16 h-16 text-[#FFD700]" />
                ) : (
                  <Zap className="w-16 h-16 text-[#FFD700]" />
                )}
              </div>

              {/* Title */}
              <h2 className="text-3xl font-bold text-white mb-2">
                It&apos;s your {getStreakMessage(streakData.streakDay)} streak!
              </h2>

              {/* XP Awarded */}
              <div className="bg-gradient-to-r from-[#1E40AF]/30 to-[#FF4655]/30 border border-[#FFD700]/30 rounded-lg px-6 py-3 mb-4">
                <p className="text-sm text-gray-300 mb-1">XP Awarded</p>
                <p className="text-2xl font-bold text-[#FFD700]">
                  +{streakData.xpAwarded.toLocaleString()} XP
                </p>
              </div>

              {/* Message */}
              {streakData.message && (
                <p className="text-gray-400 text-sm mb-6">{streakData.message}</p>
              )}

              {/* Close Button */}
              <button
                onClick={handleClose}
                className="px-6 py-2 bg-gradient-to-r from-[#1E40AF] to-[#FF4655] text-white rounded-lg font-medium hover:scale-105 transition-transform"
              >
                Awesome!
              </button>
            </div>

            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
              <div className="absolute top-10 left-10 w-20 h-20 bg-[#FFD700] rounded-full blur-3xl" />
              <div className="absolute bottom-10 right-10 w-20 h-20 bg-[#FF4655] rounded-full blur-3xl" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StreakLoginPopup;
