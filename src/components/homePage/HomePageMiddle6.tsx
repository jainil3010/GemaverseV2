import React from "react";
import Image from "next/image";
import statsRobot from "../../assets/statsRobot.svg";
import { GlowingEffect } from "../ui/glowing-effect";

const HomePageMiddle6 = () => {
  function handleLogIn() {
    const nextSection = document.getElementById("games-section");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    } else {
      console.error("Element not found");
    }
  }

  const aiFeatures = [
    "Performance Analysis",
    "Strategy Recommendations",
    "Skill Improvement Tips",
    "Match Breakdown"
  ];

  return (
    <section
      className="relative py-20 md:py-32 bg-gradient-to-b from-transparent to-purple-900/10"
      id="ai-analysis-section"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-24 xl:px-32 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Content */}
          <div className="space-y-6 order-2 lg:order-1">
            <div className="inline-block px-4 py-2 bg-pink-500/20 rounded-full border border-pink-500/30">
              <span className="proxonFont text-pink-300 text-sm uppercase tracking-wider">
                POWERED BY AI
              </span>
            </div>
            
            <h2 className="AmericanCaptain text-white text-4xl md:text-5xl lg:text-6xl leading-tight">
              AI MATCH ANALYSIS
              <br />
              <span className="bg-gradient-to-r from-pink-300 to-purple-300 bg-clip-text text-transparent">
                & STATS
              </span>
            </h2>
            
            <p className="proxonFont text-white/80 text-lg md:text-xl leading-relaxed">
              Get post-match feedback from your personal Valorant AI coach. Analyze your gameplay, 
              identify weaknesses, and level up your skills with data-driven insights.
            </p>

            {/* AI Features */}
            <div className="grid grid-cols-2 gap-3 pt-4">
              {aiFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="relative min-h-[6rem]"
                >
                  <div className="relative h-full rounded-lg border border-white/10 p-2 overflow-hidden">
                    <GlowingEffect
                      spread={40}
                      glow={true}
                      disabled={false}
                      proximity={64}
                      inactiveZone={0.01}
                      borderWidth={2}
                    />
                    <div className="relative flex h-full items-center bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 p-4">
                      <div className="text-white font-semibold">{feature}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <button
                onClick={handleLogIn}
                className="px-6 py-3 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg text-white hover:scale-105 transition-transform uppercase tracking-wider font-semibold"
              >
                Try AI Analysis
              </button>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-full blur-3xl"></div>
            <Image
              src={statsRobot}
              alt="AI Analysis"
              quality={100}
                width={500}
                height={500}
                className="relative z-10 w-full max-w-md h-auto animate-float"
            />
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomePageMiddle6;
