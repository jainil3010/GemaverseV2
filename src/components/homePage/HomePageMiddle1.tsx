import React from "react";
import Image from "next/image";
import BgElement from "../../assets/bg element.png";
import { GlowingEffect } from "../ui/glowing-effect";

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
    <section className="relative py-8 md:py-10 bg-gradient-to-b from-transparent to-purple-900/10">
      <div className="container mx-auto px-6 md:px-12 lg:px-24 xl:px-32 max-w-7xl">
        {/* Video Section */}
        <div className="mb-8 max-w-xl mx-auto">
          <div className="mx-auto px-4">
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/YAqS4MTqDMs?si=cb-7f5WUopISQpei"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative min-h-[14rem]"
            >
              <div className="relative h-full rounded-xl border border-white/10 p-4 overflow-hidden">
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

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="AmericanCaptain text-white text-2xl md:text-3xl lg:text-4xl mb-3">
            EVERY MATCH MAKES YOU BETTER
          </h2>
          <p className="proxonFont text-white/80 text-sm md:text-base mb-4 max-w-2xl mx-auto">
            Get instant AI feedback after every Valorant match. Understand your performance, earn GG coins, 
            and redeem them for real rewards. Start improving today—it&apos;s completely free!
          </p>
          <button
            onClick={handleLogIn}
            className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-lg font-bold text-white text-sm uppercase tracking-wider hover:scale-105 transition-transform shadow-lg hover:shadow-purple-500/50"
          >
            CONNECT YOUR ACCOUNT
          </button>
        </div>
      </div>
    </section>
  );
};

export default HomePageMiddle1;
