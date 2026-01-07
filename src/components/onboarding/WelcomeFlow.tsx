import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, TrendingDown, Target, Loader2 } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { useSelector } from "react-redux";
import { AppState } from "@/utils/store";

interface WelcomeFlowProps {
  onContinue: () => void;
}

const WelcomeFlow: React.FC<WelcomeFlowProps> = ({ onContinue }) => {
  const userId = useSelector((state: AppState) => state.auth.userId);
  const [loading, setLoading] = useState(true);
  const [baselineData, setBaselineData] = useState<any>(null);

  useEffect(() => {
    const analyzeBaseline = async () => {
      try {
        setLoading(true);
        
        // Call Riot API to analyze last 20 games
        const data = await apiFetch<any>(`/riot/analyze-baseline`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ uid: userId }),
        });
        
        setBaselineData({
          strengths: data.strengths || [
            { label: "Headshot Accuracy", value: "22%", rank: "Above average" },
            { label: "First Blood Rate", value: "18%", rank: "Good" },
          ],
          weaknesses: data.weaknesses || [
            { label: "Post-plant Survival", value: "32%", rank: "Needs improvement" },
            { label: "Clutch Win Rate", value: "15%", rank: "Below average" },
          ],
          focusGoal: data.focusGoal || "Survive 5 post-plant rounds this week"
        });
        setLoading(false);
      } catch (error) {
        console.error("Error analyzing baseline:", error);
        // Fallback to mock data if API fails
        setBaselineData({
          strengths: [
            { label: "Headshot Accuracy", value: "22%", rank: "Above average" },
            { label: "First Blood Rate", value: "18%", rank: "Good" },
          ],
          weaknesses: [
            { label: "Post-plant Survival", value: "32%", rank: "Needs improvement" },
            { label: "Clutch Win Rate", value: "15%", rank: "Below average" },
          ],
          focusGoal: "Survive 5 post-plant rounds this week"
        });
        setLoading(false);
      }
    };

    if (userId) {
      analyzeBaseline();
    }
  }, [userId]);

  return (
    <div className="relative min-h-screen bg-[#0F1419] text-white flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl w-full"
      >
        {loading ? (
          <div className="text-center">
            <Loader2 className="w-16 h-16 mx-auto mb-6 text-[#1E40AF] animate-spin" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4 AmericanCaptain">
              Let&apos;s see where you are now
            </h1>
            <p className="text-gray-400 text-lg font-sans">
              Analyzing your gameplay...
            </p>
          </div>
        ) : (
          <>
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 AmericanCaptain">
                Here&apos;s Your Baseline Report
              </h1>
              <p className="text-gray-400 text-lg font-sans">
                We analyzed your last 20 ranked games to understand your strengths and areas for improvement.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Strengths */}
              <div className="bg-[#0F1419] border border-green-500/20 rounded-2xl p-6 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-4">
                  <TrendingUp className="w-6 h-6 text-green-400" />
                  <h2 className="text-xl font-bold">Your Strengths</h2>
                </div>
                <div className="space-y-4">
                  {baselineData?.strengths.map((strength: any, index: number) => (
                    <div key={index} className="border-l-2 border-green-500/50 pl-4">
                      <div className="flex justify-between items-start mb-1">
                        <span className="font-semibold text-white">{strength.label}</span>
                        <span className="text-green-400 font-bold">{strength.value}</span>
                      </div>
                      <p className="text-sm text-gray-400 font-sans">{strength.rank}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Weaknesses */}
              <div className="bg-[#0F1419] border border-[#FF4655]/20 rounded-2xl p-6 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-4">
                  <TrendingDown className="w-6 h-6 text-[#FF4655]" />
                  <h2 className="text-xl font-bold">Areas to Improve</h2>
                </div>
                <div className="space-y-4">
                  {baselineData?.weaknesses.map((weakness: any, index: number) => (
                    <div key={index} className="border-l-2 border-[#FF4655]/50 pl-4">
                      <div className="flex justify-between items-start mb-1">
                        <span className="font-semibold text-white">{weakness.label}</span>
                        <span className="text-[#FF4655] font-bold">{weakness.value}</span>
                      </div>
                      <p className="text-sm text-gray-400 font-sans">{weakness.rank}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Weekly Focus Goal Preview */}
            <div className="bg-gradient-to-br from-[#1E40AF]/20 to-[#FF4655]/20 border border-[#1E40AF]/30 rounded-2xl p-6 mb-8 backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <Target className="w-8 h-8 text-[#FFD700] flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">Your Weekly Focus Goal</h3>
                  <p className="text-gray-300 text-lg mb-2 font-sans">
                    {baselineData?.focusGoal || "Survive 5 post-plant rounds this week"}
                  </p>
                  <p className="text-sm text-gray-400 font-sans">
                    Complete this goal to earn 10,000 XP and unlock Tier 2!
                  </p>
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
          </>
        )}
      </motion.div>
    </div>
  );
};

export default WelcomeFlow;
