import React from "react";
import Image from "next/image";
import redeem from "../../assets/Group 16131.png";

const HomePageMiddle4 = () => {
  function handleLogIn() {
    const nextSection = document.getElementById("games-section");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    } else {
      console.error("Element not found");
    }
  }

  const rewards = [
    "Valorant Points",
    "Amazon Gift Cards",
    "Swiggy Gift Cards",
    "Gaming Gear",
    "Steam Keys",
    "Premium Subscriptions"
  ];

  return (
    <section
      className="relative py-8 md:py-10 bg-gradient-to-b from-purple-900/10 to-transparent"
      id="marketplace-section"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-24 xl:px-32 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
          
          {/* Image */}
          <div className="order-1 lg:order-1 flex justify-center lg:justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-full blur-3xl"></div>
              <Image
                src={redeem}
                alt="Redeem Rewards"
                quality={100}
                width={300}
                height={300}
                className="relative z-10 w-40 h-40 md:w-44 md:h-44 lg:w-48 lg:h-48 object-contain animate-float"
              />
            </div>
          </div>

          {/* Content */}
          <div className="space-y-3 order-2 lg:order-2 lg:pl-6">
            <div className="inline-block px-2.5 py-1 bg-yellow-500/20 rounded-full border border-yellow-500/30">
              <span className="proxonFont text-yellow-300 text-[10px] uppercase tracking-wider">
                REDEEM YOUR REWARDS
              </span>
            </div>
            
            <h2 className="AmericanCaptain text-white text-2xl md:text-3xl lg:text-4xl leading-tight">
              REDEEM AT THE
              <br />
              <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                MARKETPLACE
              </span>
            </h2>
            
            <p className="proxonFont text-white/80 text-sm md:text-base leading-relaxed max-w-lg">
              From Valorant Points to Amazon and Swiggy Gift Cards, gaming gear, and Steam keys—redeem your GG coins with Gemaverse!
            </p>

            {/* Rewards Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 pt-1">
              {rewards.map((reward, index) => (
                <div
                  key={index}
                  className="p-2 bg-white/5 rounded-lg border border-white/10 text-center hover:bg-white/10 transition-colors"
                >
                  <div className="text-xs text-white/80 proxonFont">{reward}</div>
                </div>
              ))}
            </div>

            <div className="pt-1">
              <button
                onClick={handleLogIn}
                className="px-4 py-2 bg-gradient-to-r from-yellow-600 to-orange-600 rounded-lg text-white hover:scale-105 transition-transform uppercase tracking-wider font-semibold text-xs"
              >
                Explore Marketplace
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomePageMiddle4;
