import React from "react";
import Image from "next/image";
import redeem from "../../assets/Group 16131.png"
 
const HomePageMiddle4 = () => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  function handleLogIn() {
    window.location.href = `${API_BASE_URL}/auth/google`;
  }
  return (
    <div>
    <div className="grid grid-cols-2 gap-4">
      <div className="text-white">
        <div>
        <p className="textLine2 americanCaptainFont ">REDEEM AT THE MARKETPLACE</p>
        </div>
        <div>
        <p className=" proxonFont textLine3">FROM VALORANT POINTS TO AMAZON AND SWIGGY GIFT CARDS, GAMING GEAR, AND STEAM KEYS-REDEEM YOUR GG COINS WITH GEMAVERSE!</p>
        </div>
        <div>
        <button
            className="flex homepageNavbarLOginButton items-center relative z-10 md:gap-4 justify-evenly w-auto"
          >
            <p className="text-white uppercase proxonFont cursor-pointer hover:text-blue-500 ">
            AWESOME! WHAT CAN! PLAY?
          </p>
          </button>
        </div>
        <div className=" text-white">
        {/* <div className="flex justify-center">
          <Image
            src={redeem}
            alt="button"
            quality={100}
            className=""
          />
        </div> */}
       </div>
      </div>
    </div>
    </div>
  );
};

export default HomePageMiddle4;
