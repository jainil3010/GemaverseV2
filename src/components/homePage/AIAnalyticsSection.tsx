import React from "react";
import Image from "next/image";
import statsRobot from "../../assets/statsRobot.svg";
import { GlowingEffect } from "../ui/glowing-effect";

const AIAnalyticsSection = () => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  function handleLogIn() {
    window.location.href = `${API_BASE_URL}/auth/google`;
  }

  const features = [
    {
      icon: "📊",
      title: "Post-Match Analysis",
      description: "Get detailed AI-powered breakdowns of every match. Understand your performance, identify strengths and weaknesses, and receive actionable insights to improve your gameplay."
    },
    {
      icon: "🎯",
      title: "Ability Usage Analytics",
      description: "Analyze how effectively you use agent abilities. Our AI tracks ability casts, hit rates, and optimal usage patterns to help you maximize your agent&apos;s potential."
    },
    {
      icon: "📈",
      title: "Performance Tracking",
      description: "Track your progress over time with comprehensive statistics. Monitor K/D ratios, headshot percentages, average damage, and other key metrics across all your matches."
    },
    {
      icon: "🤖",
      title: "AI-Powered Coaching",
      description: "Receive personalized coaching recommendations from our AI. Get tips on positioning, timing, strategy, and decision-making based on your actual gameplay data."
    },
    {
      icon: "🏆",
      title: "Match History Insights",
      description: "Deep dive into your match history with intelligent analysis. Understand patterns in your wins and losses, and learn what strategies work best for you."
    },
    {
      icon: "⚡",
      title: "Real-Time Statistics",
      description: "Access real-time performance metrics and compare them with your historical data. See how you stack up against your own best performances and identify areas for growth."
    }
  ];

  const howItWorks = [
    {
      step: "01",
      title: "Connect Your Account",
      description: "Link your Valorant account securely through Riot Games OAuth. Your data is private and secure."
    },
    {
      step: "02",
      title: "Play Your Matches",
      description: "Just play Valorant as you normally would. Our system automatically tracks and analyzes your matches in the background."
    },
    {
      step: "03",
      title: "Get AI Analysis",
      description: "After each match, our AI analyzes your performance using advanced machine learning algorithms and OpenAI technology."
    },
    {
      step: "04",
      title: "Improve Your Game",
      description: "Review detailed insights, personalized recommendations, and actionable tips to level up your skills and climb the ranks."
    }
  ];

  return (
    <section className="relative py-8 md:py-10 bg-gradient-to-b from-purple-900/10 via-transparent to-purple-900/10">
      <div className="container mx-auto px-6 md:px-12 lg:px-24 xl:px-32 max-w-7xl">
        
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="inline-block px-2.5 py-1 bg-pink-500/20 rounded-full border border-pink-500/30 mb-3">
            <span className="proxonFont text-pink-300 text-[10px] uppercase tracking-wider">
              POWERED BY ADVANCED AI
            </span>
          </div>
          <h2 className="AmericanCaptain text-white text-2xl md:text-3xl lg:text-4xl mb-3">
            <span className="bg-gradient-to-r from-pink-300 via-purple-300 to-cyan-300 bg-clip-text text-transparent">
              AI MATCH ANALYSIS & STATS
            </span>
          </h2>
          <p className="proxonFont text-white/80 text-sm md:text-base max-w-3xl mx-auto leading-relaxed">
            Transform your Valorant gameplay with cutting-edge AI analytics. Get post-match feedback from your personal AI coach, 
            track performance metrics, and receive data-driven insights to help you improve faster than ever before.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative min-h-[14rem]"
            >
              <div className="relative h-full rounded-xl border border-white/10 p-2 overflow-hidden">
                <GlowingEffect
                  spread={40}
                  glow={true}
                  disabled={false}
                  proximity={64}
                  inactiveZone={0.01}
                  borderWidth={2}
                />
                <div className="relative flex h-full flex-col justify-between gap-4 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 p-4">
                  <div className="text-3xl mb-2">{feature.icon}</div>
                  <div className="space-y-2">
                    <h3 className="AmericanCaptain text-white text-base mb-1.5">{feature.title}</h3>
                    <p className="proxonFont text-white/70 text-xs leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* How It Works Section */}
        <div className="mb-8">
          <h3 className="AmericanCaptain text-white text-xl md:text-2xl text-center mb-6">
            HOW IT WORKS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {howItWorks.map((item, index) => (
              <div
                key={index}
                className="relative min-h-[14rem]"
              >
                <div className="relative h-full rounded-xl border border-white/10 p-2 overflow-hidden">
                  <GlowingEffect
                    spread={40}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                    borderWidth={2}
                  />
                  <div className="relative flex h-full flex-col bg-gradient-to-br from-white/5 to-white/0 rounded-lg border border-white/10 p-4">
                    <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 mb-3">
                      {item.step}
                    </div>
                    <div className="flex-1 flex flex-col justify-between space-y-2">
                      <h4 className="AmericanCaptain text-white text-base leading-tight uppercase">{item.title}</h4>
                      <p className="proxonFont text-white/70 text-xs leading-relaxed">{item.description}</p>
                    </div>
                    {index < howItWorks.length - 1 && (
                      <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 text-white/30 z-20">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Visual Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
          
          {/* Content */}
          <div className="space-y-3 order-2 lg:order-1 lg:pr-6">
            <h3 className="AmericanCaptain text-white text-xl md:text-2xl lg:text-3xl leading-tight">
              Get Post-Match Feedback From Your
              <br />
              <span className="bg-gradient-to-r from-pink-300 to-purple-300 bg-clip-text text-transparent">
                Personal AI Coach
              </span>
            </h3>
            
            <p className="proxonFont text-white/80 text-sm md:text-base leading-relaxed">
              Our AI analyzes every aspect of your gameplay using advanced machine learning and OpenAI&apos;s cutting-edge technology. 
              From ability usage to positioning, from aim accuracy to game sense—we break down what you did right and what you can improve.
            </p>

            <div className="space-y-2 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-pink-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-0.5 text-sm">Comprehensive Match Breakdown</h4>
                  <p className="text-white/70 text-xs">Detailed analysis of rounds, key moments, and decision-making</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-0.5 text-sm">Personalized Recommendations</h4>
                  <p className="text-white/70 text-xs">Actionable tips tailored to your playstyle and skill level</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-0.5 text-sm">Performance Trends</h4>
                  <p className="text-white/70 text-xs">Track your improvement over time with visual analytics</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={handleLogIn}
                className="px-5 py-2 bg-gradient-to-r from-pink-600 via-purple-600 to-cyan-600 rounded-lg text-white hover:scale-105 transition-transform uppercase tracking-wider font-semibold text-xs shadow-lg hover:shadow-pink-500/50"
              >
                Try AI Analysis Free
              </button>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
              <Image
                src={statsRobot}
                alt="AI Analytics"
                quality={100}
                width={300}
                height={300}
                className="relative z-10 w-40 h-40 md:w-44 md:h-44 lg:w-48 lg:h-48 object-contain animate-float"
              />
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="text-center p-3 bg-white/5 rounded-xl border border-white/10">
            <div className="text-2xl font-bold text-white mb-1">100K+</div>
            <div className="text-xs text-white/60 proxonFont">Matches Analyzed</div>
          </div>
          <div className="text-center p-3 bg-white/5 rounded-xl border border-white/10">
            <div className="text-2xl font-bold text-white mb-1">50K+</div>
            <div className="text-xs text-white/60 proxonFont">Active Users</div>
          </div>
          <div className="text-center p-3 bg-white/5 rounded-xl border border-white/10">
            <div className="text-2xl font-bold text-white mb-1">95%</div>
            <div className="text-xs text-white/60 proxonFont">Accuracy Rate</div>
          </div>
          <div className="text-center p-3 bg-white/5 rounded-xl border border-white/10">
            <div className="text-2xl font-bold text-white mb-1">24/7</div>
            <div className="text-xs text-white/60 proxonFont">Analysis Available</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIAnalyticsSection;

