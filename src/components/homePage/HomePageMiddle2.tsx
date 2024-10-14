import React from "react";
import Image from "next/image";
import cup from "../../assets/cup.png";
import Asset3 from "../../assets/Asset 3 1.png"

const HomePageMiddle2 = () => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  function handleLogIn() {
    window.location.href = `${API_BASE_URL}/auth/google`;
  }
  return (

    <div className="container mx-auto lg:mt-[179px] md:mt-[60px] sm:mt-[40px] mt-[40px]">
    <div className="grid grid-cols-1 md:grid-cols-2  gap-4 lg:ml-[104px] md:ml-[60px] ml-[16px]">
      <div className="text-white">
        <div>
        <p className=" proxonFont textLine1">START COMPETING IN CHALLENGES</p>
        </div>
        <div>
        <p className="lg:text-[80px]  md:text-[80px] sm:text-[40px] text-[40px] AmericanCaptain tracking-widest mt-[21px]">JOIN COMMUNITY CHALLENGES</p>
        </div>
        <div>
        <p className=" proxonFont textLine3 mt-[33px] mb-[40px]">DIVE INTO THRILLING COMMUNITY CHALLENGES WHERE GAMERS UNITE TO CONQUER EPIC QUESTS TOGETHER. COLLABORATE, COMPETE, AND EARN!</p>
        </div>
        <div>
        <button
            className="flex homepageNavbarLOginButton items-center relative z-10 md:gap-4 justify-evenly w-auto"
          >
            <p className="text-white uppercase proxonFont cursor-pointer hover:text-blue-500 ">
            FOR WHAT?
          </p>
          </button>
        </div>
        <div className=" text-white">
  
       </div>
      </div>
    </div>
    </div>
    
  );
};

export default HomePageMiddle2;
