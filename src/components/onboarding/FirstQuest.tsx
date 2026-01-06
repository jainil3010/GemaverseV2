import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Target } from "lucide-react";
import { useRouter } from "next/router";

interface FirstQuestProps {
  onComplete: () => void;
}

const FirstQuest: React.FC<FirstQuestProps> = ({ onComplete }) => {
  const router = useRouter();

  const handleStartPlaying = () => {
    onComplete();
    router.push("/dashboard");
  };

  const quests = [
    { id: 1, description: "Play 3 ranked games", xp: 500, progress: 0, target: 3 },
    { id: 2, description: "Win 1 ranked game", xp: 750, progress: 0, target: 1 },
    { id: 3, description: "Check out the lineup library", xp: 500, progress: 0, target: 1 },
  ];

  return (
    <div className="relative min-h-screen bg-[#0F1419] text-white flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl w-full"
      >
        <div className="text-center mb-12">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#1E40AF]/30 to-[#FF4655]/30 flex items-center justify-center border-2 border-[#1E40AF]/50">
            <Target className="w-10 h-10 text-[#FFD700]" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 AmericanCaptain">
            Your First Daily Quests Are Ready
          </h1>
          <p className="text-gray-400 text-lg font-sans">
            Complete these quests to earn XP and unlock Tier 2!
          </p>
        </div>

        {/* Quest Cards */}
        <div className="space-y-4 mb-8">
          {quests.map((quest, index) => (
            <motion.div
              key={quest.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#0F1419] border border-white/10 rounded-xl p-6 backdrop-blur-sm hover:border-[#1E40AF]/50 transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 rounded-full bg-[#1E40AF]/20 flex items-center justify-center border-2 border-[#1E40AF]/50">
                    <span className="text-lg font-bold text-[#1E40AF]">{quest.id}</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-white mb-1">{quest.description}</p>
                    <div className="flex items-center gap-2 text-sm text-gray-400 font-sans">
                      <span>Progress: {quest.progress}/{quest.target}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2 text-[#FFD700] font-bold">
                    <span>+{quest.xp}</span>
                    <span className="text-sm">XP</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Info Box */}
        <div className="bg-gradient-to-br from-[#1E40AF]/20 to-[#FF4655]/20 border border-[#1E40AF]/30 rounded-2xl p-6 mb-8 backdrop-blur-sm">
          <div className="flex items-start gap-4">
            <CheckCircle2 className="w-6 h-6 text-[#FFD700] flex-shrink-0 mt-1" />
            <div>
              <p className="text-white font-semibold mb-2">
                Complete at least 1 quest today to unlock Tier 2!
              </p>
              <p className="text-sm text-gray-400 font-sans">
                New daily quests refresh every day at midnight UTC. Weekly quests reset every Monday.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={handleStartPlaying}
            className="group relative px-8 py-4 bg-gradient-to-r from-[#1E40AF] to-[#FF4655] text-white font-bold font-bg-blackbox text-lg skew-x-[-12deg] hover:shadow-[0_0_30px_rgba(30,64,175,0.5)] transition-all duration-300"
          >
            <div className="skew-x-[12deg] flex items-center gap-2">
              <span>Start Playing</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default FirstQuest;
