import React from "react";
import Image from "next/image";
import BgElement from "../../assets/bg element.png";

const HomePageMiddle1 = () => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  function handleLogIn() {
    window.location.href = `${API_BASE_URL}/auth/google`;
  }

  const features = [
    {
      icon: "🎮",
      title: "Daily Challenges",
      description: "Fresh challenges every day to test your skills and earn rewards"
    },
    {
      icon: "🏆",
      title: "Community Competitions",
      description: "Compete with gamers worldwide in epic community challenges"
    },
    {
      icon: "🤖",
      title: "AI-Powered Analysis",
      description: "Get personalized insights and improve your gameplay with AI coaching"
    },
    {
      icon: "💰",
      title: "Earn Real Rewards",
      description: "Redeem your coins for gaming gear, gift cards, and exclusive items"
    }
  ];

  return (
    <section className="relative py-20 md:py-32 bg-gradient-to-b from-transparent to-purple-900/10">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        {/* Video Section */}
        <div className="mb-20">
          <div className="max-w-5xl mx-auto">
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/K2xnrFQ6hFA?si=iB7jC8kWFVUeKLn7"
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="AmericanCaptain text-white text-xl mb-2">{feature.title}</h3>
              <p className="proxonFont text-white/70 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="AmericanCaptain text-white text-4xl md:text-5xl lg:text-6xl mb-6">
            WE&apos;VE UPGRADED YOUR PLAY
          </h2>
          <p className="proxonFont text-white/80 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Don&apos;t just play the game—change the game. Embrace the future of gaming rewards with Gemaverse and make every session count!
          </p>
          <button
            onClick={handleLogIn}
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-lg font-bold text-white text-lg uppercase tracking-wider hover:scale-105 transition-transform shadow-lg hover:shadow-purple-500/50"
          >
            GET STARTED FREE
          </button>
        </div>
      </div>
    </section>
  );
};

export default HomePageMiddle1;
