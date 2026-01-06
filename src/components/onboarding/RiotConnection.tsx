import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, AlertCircle, X } from "lucide-react";
import { useSelector } from "react-redux";
import { AppState } from "@/utils/store";

interface RiotConnectionProps {
  onConnect: () => void;
  onSkip: () => void;
}

const RiotConnection: React.FC<RiotConnectionProps> = ({ onConnect, onSkip }) => {
  const [showSkipWarning, setShowSkipWarning] = useState(false);
  const userId = useSelector((state: AppState) => state.auth.userId);

  const handleRiotConnect = () => {
    // Redirect to Riot OAuth with userId in query
    if (userId) {
      window.location.href = `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/riot?uid=${userId}&onboarding=true`;
    } else {
      console.error("No userId available for Riot connection");
      // Fallback: try to get userId from session
      onConnect();
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0F1419] text-white flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full text-center"
      >
        <div className="mb-8">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#1E40AF]/30 to-[#FF4655]/30 flex items-center justify-center border-2 border-[#1E40AF]/50">
            <span className="text-3xl font-bold text-[#1E40AF]">R</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 AmericanCaptain">
            Connect Your Riot Account
          </h1>
          <p className="text-gray-400 text-lg md:text-xl leading-relaxed font-sans">
            We need access to your match history to provide personalized coaching and track your battle pass progress.
          </p>
        </div>

        <div className="bg-[#0F1419] border border-white/10 rounded-2xl p-8 mb-8 backdrop-blur-sm">
          <div className="flex items-start gap-4 mb-6">
            <AlertCircle className="w-6 h-6 text-[#1E40AF] flex-shrink-0 mt-1" />
            <div className="text-left">
              <h3 className="text-lg font-semibold mb-2">Why we need this:</h3>
              <ul className="text-gray-400 space-y-2 text-sm font-sans">
                <li>• Analyze your gameplay to identify strengths and weaknesses</li>
                <li>• Generate personalized Weekly Focus Goals</li>
                <li>• Track your ranked matches for battle pass XP</li>
                <li>• Provide real-time coaching insights</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6">
            <p className="text-sm text-gray-500 font-sans mb-4">
              We only request access to your match history. Your account credentials are never stored.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={handleRiotConnect}
            className="group relative px-8 py-4 bg-gradient-to-r from-[#1E40AF] to-[#FF4655] text-white font-bold font-bg-blackbox text-lg skew-x-[-12deg] hover:shadow-[0_0_30px_rgba(30,64,175,0.5)] transition-all duration-300"
          >
            <div className="skew-x-[12deg] flex items-center gap-2">
              <span>Connect Riot Account</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          <button
            onClick={() => setShowSkipWarning(true)}
            className="px-8 py-4 bg-transparent border-2 border-white/20 text-white font-bold font-bg-blackbox text-lg skew-x-[-12deg] hover:border-white/40 transition-all duration-300 backdrop-blur-sm"
          >
            <div className="skew-x-[12deg]">Skip for now</div>
          </button>
        </div>

        {showSkipWarning && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4"
            onClick={() => setShowSkipWarning(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#0F1419] border border-white/20 rounded-2xl p-8 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-bold">Skip Riot Connection?</h3>
                <button
                  onClick={() => setShowSkipWarning(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-gray-400 mb-6 font-sans">
                Without connecting your Riot account, you won&apos;t be able to:
              </p>
              <ul className="text-gray-400 space-y-2 mb-6 text-sm font-sans">
                <li>• Earn XP from ranked matches</li>
                <li>• Get personalized coaching insights</li>
                <li>• Complete most daily and weekly quests</li>
                <li>• Receive Weekly Focus Goals</li>
              </ul>
              <div className="flex gap-4">
                <button
                  onClick={onSkip}
                  className="flex-1 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors font-medium"
                >
                  Skip Anyway
                </button>
                <button
                  onClick={() => setShowSkipWarning(false)}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-[#1E40AF] to-[#FF4655] text-white rounded-lg font-medium"
                >
                  Connect Account
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default RiotConnection;
