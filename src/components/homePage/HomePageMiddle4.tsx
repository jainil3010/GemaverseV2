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

  return (
    <div
      className="container md:px-[10rem] lg:mt-[170px] md:mt-[100px] sm:mt-[50px] mt-[50px] lg:mb-[158px] mb-[50px]"
      id="marketplace-section"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:ml-[104px] md:ml-[60px] ml-[16px]">
        {/* Right Section (Image) - appears first on mobile */}
        <div className="text-white order-1 md:order-2">
          <div className="flex justify-center md:justify-center md:ml-[166px]">
            <Image
              src={redeem}
              alt="redeem"
              quality={100}
              className="w-[200px] sm:w-[300px] md:w-[350px] lg:w-[400px] h-auto"
            />
          </div>
        </div>

        {/* Left Section (Text) - appears second on mobile */}
        <div className="text-white order-2 md:order-1">
          <div>
            <p className="AmericanCaptain lg:tracking-widest md:text-widest lg:text-[70px] md:text-[60px] sm:text-[50px] text-[40px] text-center md:text-left">
              REDEEM AT THE MARKETPLACE
            </p>
          </div>
          <div>
            <p className="proxonFont md:text-[18px] lg:text-[24px] text-[16px] mt-4 md:mt-[33px] mb-4 md:mb-[40px] text-center md:text-left">
              FROM VALORANT POINTS TO AMAZON AND SWIGGY GIFT CARDS, GAMING GEAR, AND
              STEAM KEYS - REDEEM YOUR GG COINS WITH GEMAVERSE!
            </p>
          </div>
          <div className="flex justify-center md:justify-start">
            <button
              className="flex homepageNavbarLOginButton relative z-10 md:gap-4 justify-evenly w-auto"
              onClick={handleLogIn}
            >
              <p className="text-white p-4 uppercase proxonFont cursor-pointer hover:text-blue-500">
                AWESOME! WHAT CAN I PLAY?
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>

  );
};

export default HomePageMiddle4;
