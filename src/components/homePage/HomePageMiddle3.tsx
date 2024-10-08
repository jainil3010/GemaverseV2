import React from "react";
import Image from "next/image";
//import coin from "../../assets/coin 1.png";
import Asset3 from "../../assets/Asset 3 1.png"

const HomePageMiddle3 = () => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  function handleLogIn() {
    window.location.href = `${API_BASE_URL}/auth/google`;
  }
  return (
    <div className="mt-[170px] mb-[158px]">
    <div className="grid grid-cols-2 gap-4">
       <div className=" text-white">
        <div className="flex justify-center mt-[98px] ml-[165px] mb-[84px] mr-[204px]">
          <Image
            src={Asset3}
            alt="button"
            quality={100}
            className=""
            height={300}
            width={300}
          />
        </div>
       </div>
      <div className="text-white mr-[147px]">
        <div>
        <p className=" proxonFont textLine1">GG COINS FOR EVERYONE</p>
        </div>
        <div>
        <p className="textLine2 AmericanCaptain tracking-widest">EARN GG COINS WHILE YOU GAME</p>
        </div>
        <div>
        <p className=" proxonFont textLine3 mt-[30px] mb-[40px]">THE BETTER YOU PLAY.THE MORE GG COINS YOU EARN-RECOGNIZING AND REWARDING YOUR DEDICATION</p>
        </div>
        <div>
        <button
            className="flex homepageNavbarLOginButton items-center relative z-10 md:gap-4 justify-evenly w-auto"
          >
            <p className="text-white uppercase proxonFont cursor-pointer hover:text-blue-500 ">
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
