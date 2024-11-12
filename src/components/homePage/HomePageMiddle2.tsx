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
    <div className="container md:px-[10rem] lg:mt-[179px] md:mt-[60px] sm:mt-[40px] mt-[40px]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:ml-[104px] md:ml-[60px] ml-[16px]">
        {/* Image Div - appears first on mobile, second on desktop */}
        <div className="text-white order-1 md:order-2">
          <div className="flex justify-center lg:mt-[98px] mt-0 lg:ml-[150px] lg:mb-[84px] lg:mr-[204px] lg:h-[300px] md:w-[300px]">
            <Image
              src={Asset3}
              alt="Asset3"
              quality={100}
              className="w-[150px] h-[150px] sm:w-[200px] sm:h-[200px] md:w-[250px] md:h-[250px] lg:w-[200px] lg:h-[200px]"
            />
          </div>
        </div>

        {/* Text Div - appears second on mobile, first on desktop */}
        <div className="text-white order-2 md:order-1">
          <div>
            <p className="proxonFont text-[14px] md:text-[16px] lg:text-[20px] text-center md:text-left">
              START COMPETING IN CHALLENGES
            </p>
          </div>
          <div>
            <p className="lg:text-[70px] md:text-[60px] sm:text-[50px] text-[40px] AmericanCaptain lg:tracking-widest mt-[21px] text-center md:text-left">
              JOIN COMMUNITY CHALLENGES
            </p>
          </div>
          <div>
            <p className="proxonFont md:text-[18px] lg:text-[24px] text-[16px] mt-[33px] mb-[40px] text-center md:text-left">
              DIVE INTO THRILLING COMMUNITY CHALLENGES WHERE GAMERS UNITE TO
              CONQUER EPIC QUESTS TOGETHER. COLLABORATE, COMPETE, AND EARN!
            </p>
          </div>
          <div className="flex justify-center md:justify-start">
            <button
              className="flex homepageNavbarLOginButton relative z-10 md:gap-4 justify-evenly w-auto"
              onClick={handleLogIn}
            >
              <p className="text-white p-4 uppercase proxonFont cursor-pointer hover:text-blue-500">
                FOR WHAT?
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>

  );
};

export default HomePageMiddle2;
