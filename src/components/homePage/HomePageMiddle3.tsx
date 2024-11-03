import React from "react";
import Image from "next/image";
//import coin from "../../assets/coin 1.png";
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
    <div
      className="container md:px-[14rem] lg:mt-[170px] md:mt-[100px] sm:mt-[50px] mt-[50px] lg:mb-[158px] mb-[50px]"
      id="coin-section"
    >
      <div className="grid grid-cols-1 md:grid-cols-2  gap-4">
        <div className=" text-white ">
          <div className="flex justify-center lg:mt-[98px] mt-0 lg:ml-[165px] lg:mb-[84px] lg:mr-[204px] lg:h-[300px] md:w-[300px]">
            <Image
              src={Asset3}
              alt="Asset3"
              quality={100}
              width={100}
              height={100}
              className="w-[150px] h-[150px] sm:w-[200px] sm:h-[200px] md:w-[250px] md:h-[250px] lg:w-[200px] lg:h-[200px]"
            />
          </div>
        </div>
        <div className="text-white lg:px-4 md:px-4 sm:px-4 px-4 ">
          <div>
            <p className=" proxonFont text-[14px] md:text-[16px] lg:text-[20px] text-center md:text-left">
              GG COINS FOR EVERYONE
            </p>
          </div>
          <div>
            <p className="  AmericanCaptain lg:tracking-widest text-widest lg:text-[70px] md:text-[60px] sm:text-[50px] text-[40px] text-center md:text-left">
              EARN GG COINS WHILE YOU GAME
            </p>
          </div>
          <div>
            <p className=" proxonFont md:text-[18px] lg:text-[24px] text-[16px] mt-[33px] mb-[40px] text-center md:text-left">
              THE BETTER YOU PLAY.THE MORE GG COINS YOU EARN-RECOGNIZING AND
              REWARDING YOUR DEDICATION
            </p>
          </div>
          <div className="flex justify-center md:justify-start">
            <button
              className="flex homepageNavbarLOginButton relative z-10 md:gap-4 justify-evenly w-auto"
              onClick={handleLogIn}
            >
              <p className="text-white p-4 uppercase proxonFont cursor-pointer hover:text-blue-500 ">
                WHAT DO I DO WITH THEM?
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePageMiddle3;
