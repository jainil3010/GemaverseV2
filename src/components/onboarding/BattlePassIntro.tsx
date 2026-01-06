import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Gift, Trophy, Zap } from "lucide-react";

interface BattlePassIntroProps {
  onContinue: () => void;
}

const BattlePassIntro: React.FC<BattlePassIntroProps> = ({ onContinue }) => {
  return (
    <div className="relative min-h-screen bg-[#0F1419] text-white flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl w-full"
      >
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 AmericanCaptain">
            Here&apos;s Your Battle Pass
          </h1>
          <p className="text-gray-400 text-lg font-sans">
            You&apos;re at <span className="text-[#FFD700] font-bold text-2xl">Tier 1</span>
          </p>
        </div>

        {/* Battle Pass Visual */}
        <div className="bg-[#0F1419] border border-white/10 rounded-2xl p-8 mb-8 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-sm text-gray-400 font-sans mb-1">Current Tier</p>
              <p className="text-5xl font-bold text-[#FFD700]">1</p>
            </div>
            <div className="flex-1 mx-8">
              <div className="bg-white/5 rounded-full h-3 overflow-hidden">
                <div className="bg-gradient-to-r from-[#1E40AF] to-[#FF4655] h-full w-0 rounded-full transition-all duration-500" />
              </div>
              <p className="text-sm text-gray-400 mt-2 font-sans text-center">
                0 / 2,000 XP to Tier 2
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-400 font-sans mb-1">Next Tier</p>
              <p className="text-5xl font-bold text-white">2</p>
            </div>
          </div>

          {/* Tier Preview */}
          <div className="grid grid-cols-3 gap-4 mt-8">
            {[2, 5, 10].map((tier) => (
              <div
                key={tier}
                className="bg-white/5 border border-white/10 rounded-xl p-4 text-center"
              >
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gradient-to-br from-[#1E40AF]/30 to-[#FF4655]/30 flex items-center justify-center border-2 border-[#1E40AF]/50">
                  <Gift className="w-6 h-6 text-[#FFD700]" />
                </div>
                <p className="text-sm font-semibold text-white mb-1">Tier {tier}</p>
                <p className="text-xs text-gray-400 font-sans">Reward Unlock</p>
              </div>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-gradient-to-br from-[#1E40AF]/10 to-[#FF4655]/10 border border-[#1E40AF]/20 rounded-2xl p-6 mb-8 backdrop-blur-sm">
          <h3 className="text-xl font-bold mb-4 text-center">How It Works</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[#1E40AF]/20 flex items-center justify-center">
                <Zap className="w-6 h-6 text-[#1E40AF]" />
              </div>
              <p className="font-semibold mb-2">Play Ranked</p>
              <p className="text-sm text-gray-400 font-sans">Earn XP from every match</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[#FF4655]/20 flex items-center justify-center">
                <Trophy className="w-6 h-6 text-[#FF4655]" />
              </div>
              <p className="font-semibold mb-2">Complete Quests</p>
              <p className="text-sm text-gray-400 font-sans">Bonus XP for challenges</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[#FFD700]/20 flex items-center justify-center">
                <Gift className="w-6 h-6 text-[#FFD700]" />
              </div>
              <p className="font-semibold mb-2">Unlock Rewards</p>
              <p className="text-sm text-gray-400 font-sans">Every few tiers</p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={onContinue}
            className="group relative px-8 py-4 bg-gradient-to-r from-[#1E40AF] to-[#FF4655] text-white font-bold font-bg-blackbox text-lg skew-x-[-12deg] hover:shadow-[0_0_30px_rgba(30,64,175,0.5)] transition-all duration-300"
          >
            <div className="skew-x-[12deg] flex items-center gap-2">
              <span>Continue</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default BattlePassIntro;
