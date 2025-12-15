import React from "react";
import Image from "next/image";
import statsRobot from "../../assets/statsRobot.svg";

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
      description: "Analyze how effectively you use agent abilities. Our AI tracks ability casts, hit rates, and optimal usage patterns to help you maximize your agent's potential."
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
    <section className="relative py-20 md:py-32 bg-gradient-to-b from-purple-900/10 via-transparent to-purple-900/10">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-pink-500/20 rounded-full border border-pink-500/30 mb-6">
            <span className="proxonFont text-pink-300 text-sm uppercase tracking-wider">
              POWERED BY ADVANCED AI
            </span>
          </div>
          <h2 className="AmericanCaptain text-white text-4xl md:text-5xl lg:text-6xl mb-6">
            <span className="bg-gradient-to-r from-pink-300 via-purple-300 to-cyan-300 bg-clip-text text-transparent">
              AI MATCH ANALYSIS & STATS
            </span>
          </h2>
          <p className="proxonFont text-white/80 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Transform your Valorant gameplay with cutting-edge AI analytics. Get post-match feedback from your personal AI coach, 
            track performance metrics, and receive data-driven insights to help you improve faster than ever before.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:border-pink-500/30"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="AmericanCaptain text-white text-xl mb-3">{feature.title}</h3>
              <p className="proxonFont text-white/70 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* How It Works Section */}
        <div className="mb-20">
          <h3 className="AmericanCaptain text-white text-3xl md:text-4xl text-center mb-12">
            HOW IT WORKS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((item, index) => (
              <div
                key={index}
                className="relative p-6 bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-xl hover:border-pink-500/30 transition-all duration-300"
              >
                <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 mb-4">
                  {item.step}
                </div>
                <h4 className="AmericanCaptain text-white text-xl mb-3">{item.title}</h4>
                <p className="proxonFont text-white/70 text-sm leading-relaxed">{item.description}</p>
                {index < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 text-white/20">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Visual Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Content */}
          <div className="space-y-6 order-2 lg:order-1">
            <h3 className="AmericanCaptain text-white text-3xl md:text-4xl leading-tight">
              Get Post-Match Feedback From Your
              <br />
              <span className="bg-gradient-to-r from-pink-300 to-purple-300 bg-clip-text text-transparent">
                Personal AI Coach
              </span>
            </h3>
            
            <p className="proxonFont text-white/80 text-lg leading-relaxed">
              Our AI analyzes every aspect of your gameplay using advanced machine learning and OpenAI's cutting-edge technology. 
              From ability usage to positioning, from aim accuracy to game sense—we break down what you did right and what you can improve.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-pink-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-5 h-5 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Comprehensive Match Breakdown</h4>
                  <p className="text-white/70 text-sm">Detailed analysis of rounds, key moments, and decision-making</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Personalized Recommendations</h4>
                  <p className="text-white/70 text-sm">Actionable tips tailored to your playstyle and skill level</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Performance Trends</h4>
                  <p className="text-white/70 text-sm">Track your improvement over time with visual analytics</p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={handleLogIn}
                className="px-8 py-4 bg-gradient-to-r from-pink-600 via-purple-600 to-cyan-600 rounded-lg text-white hover:scale-105 transition-transform uppercase tracking-wider font-semibold text-lg shadow-lg hover:shadow-pink-500/50"
              >
                Try AI Analysis Free
              </button>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
              <Image
                src={statsRobot}
                alt="AI Analytics"
                quality={100}
                width={500}
                height={500}
                className="relative z-10 w-full max-w-md h-auto animate-float"
              />
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-white/5 rounded-xl border border-white/10">
            <div className="text-4xl font-bold text-white mb-2">100K+</div>
            <div className="text-sm text-white/60 proxonFont">Matches Analyzed</div>
          </div>
          <div className="text-center p-6 bg-white/5 rounded-xl border border-white/10">
            <div className="text-4xl font-bold text-white mb-2">50K+</div>
            <div className="text-sm text-white/60 proxonFont">Active Users</div>
          </div>
          <div className="text-center p-6 bg-white/5 rounded-xl border border-white/10">
            <div className="text-4xl font-bold text-white mb-2">95%</div>
            <div className="text-sm text-white/60 proxonFont">Accuracy Rate</div>
          </div>
          <div className="text-center p-6 bg-white/5 rounded-xl border border-white/10">
            <div className="text-4xl font-bold text-white mb-2">24/7</div>
            <div className="text-sm text-white/60 proxonFont">Analysis Available</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIAnalyticsSection;

