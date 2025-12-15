import Image from "next/image";
import React from "react";
import Asset3 from "../../assets/cup.png";

const HomePageMiddle2 = () => {
  function handleLogIn() {
    const nextSection = document.getElementById("coin-section");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    } else {
      console.error("Element not found");
    }
  }
  
  return (
    <section className="relative py-20 md:py-32 bg-gradient-to-b from-purple-900/10 to-transparent">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Image */}
          <div className="order-2 lg:order-1 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-full blur-3xl"></div>
              <Image
                src={Asset3}
                alt="Trophy"
                quality={100}
                width={400}
                height={400}
                className="relative z-10 w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 animate-float"
              />
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 space-y-6">
            <div className="inline-block px-4 py-2 bg-purple-500/20 rounded-full border border-purple-500/30">
              <span className="proxonFont text-purple-300 text-sm uppercase tracking-wider">
                START COMPETING IN CHALLENGES
              </span>
            </div>
            
            <h2 className="AmericanCaptain text-white text-4xl md:text-5xl lg:text-6xl leading-tight">
              JOIN COMMUNITY
              <br />
              <span className="bg-gradient-to-r from-purple-300 to-cyan-300 bg-clip-text text-transparent">
                CHALLENGES
              </span>
            </h2>
            
            <p className="proxonFont text-white/80 text-lg md:text-xl leading-relaxed">
              Dive into thrilling community challenges where gamers unite to conquer epic quests together. 
              Collaborate, compete, and earn rewards while building lasting friendships in the gaming community.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex-1 min-w-[150px] p-4 bg-white/5 rounded-lg border border-white/10">
                <div className="text-2xl font-bold text-white">24/7</div>
                <div className="text-sm text-white/60">Active Challenges</div>
              </div>
              <div className="flex-1 min-w-[150px] p-4 bg-white/5 rounded-lg border border-white/10">
                <div className="text-2xl font-bold text-white">₹50K+</div>
                <div className="text-sm text-white/60">Prize Pool</div>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={handleLogIn}
                className="px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white hover:bg-white/20 transition-all duration-300 uppercase tracking-wider"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomePageMiddle2;
