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
    <section className="relative py-8 md:py-10 bg-gradient-to-b from-purple-900/10 to-transparent">
      <div className="container mx-auto px-6 md:px-12 lg:px-24 xl:px-32 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
          
          {/* Image */}
          <div className="order-2 lg:order-1 flex justify-center lg:justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-full blur-3xl"></div>
              <Image
                src={Asset3}
                alt="Trophy"
                quality={100}
                width={250}
                height={250}
                className="relative z-10 w-40 h-40 md:w-44 md:h-44 lg:w-48 lg:h-48 animate-float"
              />
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 space-y-3 lg:pl-6">
            <div className="inline-block px-2.5 py-1 bg-purple-500/20 rounded-full border border-purple-500/30">
              <span className="proxonFont text-purple-300 text-[10px] uppercase tracking-wider">
                START COMPETING IN CHALLENGES
              </span>
            </div>
            
            <h2 className="AmericanCaptain text-white text-2xl md:text-3xl lg:text-4xl leading-tight">
              JOIN COMMUNITY
              <br />
              <span className="bg-gradient-to-r from-purple-300 to-cyan-300 bg-clip-text text-transparent">
                CHALLENGES
              </span>
            </h2>
            
            <p className="proxonFont text-white/80 text-sm md:text-base leading-relaxed max-w-lg">
              Dive into thrilling community challenges where gamers unite to conquer epic quests together. 
              Collaborate, compete, and earn rewards while building lasting friendships in the gaming community.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <div className="flex-1 min-w-[120px] p-2.5 bg-white/5 rounded-lg border border-white/10">
                <div className="text-lg font-bold text-white">24/7</div>
                <div className="text-[10px] text-white/60">Active Challenges</div>
              </div>
              <div className="flex-1 min-w-[120px] p-2.5 bg-white/5 rounded-lg border border-white/10">
                <div className="text-lg font-bold text-white">₹50K+</div>
                <div className="text-[10px] text-white/60">Prize Pool</div>
              </div>
            </div>

            <div className="pt-1">
              <button
                onClick={handleLogIn}
                className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white hover:bg-white/20 transition-all duration-300 uppercase tracking-wider text-xs"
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
