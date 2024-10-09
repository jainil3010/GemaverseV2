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

    <div className="container mx-auto mt-[179px]">
    <div className="grid grid-cols-1 md:grid-cols-2  gap-4 ml-[104px]">
      <div className="text-white">
        <div>
        <p className=" proxonFont textLine1">START COMPETING IN CHALLENGES</p>
        </div>
        <div>
        <p className="textLine2  AmericanCaptain tracking-widest mt-[21px]">JOIN COMMUNITY CHALLENGES</p>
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
