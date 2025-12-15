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
      className="relative py-20 md:py-32 bg-gradient-to-b from-transparent to-purple-900/10"
      id="coin-section"
    >
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Content */}
          <div className="space-y-6 order-2 lg:order-1">
            <div className="inline-block px-4 py-2 bg-cyan-500/20 rounded-full border border-cyan-500/30">
              <span className="proxonFont text-cyan-300 text-sm uppercase tracking-wider">
                GG COINS FOR EVERYONE
              </span>
            </div>
            
            <h2 className="AmericanCaptain text-white text-4xl md:text-5xl lg:text-6xl leading-tight">
              EARN GG COINS
              <br />
              <span className="bg-gradient-to-r from-cyan-300 to-yellow-300 bg-clip-text text-transparent">
                WHILE YOU GAME
              </span>
            </h2>
            
            <p className="proxonFont text-white/80 text-lg md:text-xl leading-relaxed">
              The better you play, the more GG coins you earn—recognizing and rewarding your dedication. 
              Every match, every challenge, every victory counts towards your rewards.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                <div className="text-2xl font-bold text-white">1:1</div>
                <div className="text-sm text-white/60">Win Ratio</div>
              </div>
              <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                <div className="text-2xl font-bold text-white">100+</div>
                <div className="text-sm text-white/60">Coins Per Challenge</div>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={handleLogIn}
                className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-lg text-white hover:scale-105 transition-transform uppercase tracking-wider font-semibold"
              >
                View Marketplace
              </button>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-start">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-yellow-500/20 rounded-full blur-3xl"></div>
              <Image
                src={Asset3}
                alt="GG Coins"
                quality={100}
                width={400}
                height={400}
                className="relative z-10 w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 animate-float"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomePageMiddle3;
