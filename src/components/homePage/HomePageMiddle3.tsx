import React from "react";
import Image from "next/image";
import Asset3 from "../../assets/Asset 3 1.png";

const HomePageMiddle3 = () => {
  function handleLogIn() {
    const nextSection = document.getElementById("marketplace-section");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    } else {
      console.error("Element not found");
    }
  }
  
  return (
    <section
      className="relative py-8 md:py-10 bg-gradient-to-b from-transparent to-purple-900/10"
      id="coin-section"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-24 xl:px-32 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
          
          {/* Content */}
          <div className="space-y-3 order-2 lg:order-1 lg:pr-6">
            <div className="inline-block px-2.5 py-1 bg-cyan-500/20 rounded-full border border-cyan-500/30">
              <span className="proxonFont text-cyan-300 text-[10px] uppercase tracking-wider">
                GG COINS FOR EVERYONE
              </span>
            </div>
            
            <h2 className="AmericanCaptain text-white text-2xl md:text-3xl lg:text-4xl leading-tight">
              EARN GG COINS
              <br />
              <span className="bg-gradient-to-r from-cyan-300 to-yellow-300 bg-clip-text text-transparent">
                WHILE YOU GAME
              </span>
            </h2>
            
            <p className="proxonFont text-white/80 text-sm md:text-base leading-relaxed max-w-lg">
              The better you play, the more GG coins you earn—recognizing and rewarding your dedication. 
              Every match, every challenge, every victory counts towards your rewards.
            </p>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="p-2.5 bg-white/5 rounded-lg border border-white/10">
                <div className="text-lg font-bold text-white">1:1</div>
                <div className="text-[10px] text-white/60">Win Ratio</div>
              </div>
              <div className="p-2.5 bg-white/5 rounded-lg border border-white/10">
                <div className="text-lg font-bold text-white">100+</div>
                <div className="text-[10px] text-white/60">Coins Per Challenge</div>
              </div>
            </div>

            <div className="pt-1">
              <button
                onClick={handleLogIn}
                className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-lg text-white hover:scale-105 transition-transform uppercase tracking-wider font-semibold text-xs"
              >
                View Marketplace
              </button>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-yellow-500/20 rounded-full blur-3xl"></div>
              <Image
                src={Asset3}
                alt="GG Coins"
                quality={100}
                width={250}
                height={250}
                className="relative z-10 w-40 h-40 md:w-44 md:h-44 lg:w-48 lg:h-48 animate-float"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomePageMiddle3;
