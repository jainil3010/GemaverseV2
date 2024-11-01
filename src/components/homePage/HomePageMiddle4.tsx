import React from "react";
import Image from "next/image";
import redeem from "../../assets/Group 16131.png";

const HomePageMiddle4 = () => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  function handleLogIn() {
    window.location.href = `${API_BASE_URL}/auth/google`;
  }

  return (
    <div className="container md:px-[14rem] lg:mt-[170px] md:mt-[100px] sm:mt-[50px] mt-[50px] lg:mb-[158px] mb-[50px]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:ml-[104px] md:ml-[60px] ml-[16px]">
        {/* Left Section */}
        <div className="text-white">
          <div>
            <p className=" AmericanCaptain lg:tracking-widest md:text-widest lg:text-[70px] md:text-[60px] sm:text-[50px] text-[40px] text-center md:text-left">
              REDEEM AT THE MARKETPLACE
            </p>
          </div>
          <div>
            <p className="proxonFont  md:text-[18px] lg:text-[24px] text-[16px] mt-4 md:mt-[33px] mb-4 md:mb-[40px] text-center md:text-left">
              FROM VALORANT POINTS TO AMAZON AND SWIGGY GIFT CARDS, GAMING GEAR,
              AND STEAM KEYS-REDEEM YOUR GG COINS WITH GEMAVERSE!
            </p>
          </div>
          <div className="flex justify-center md:justify-start">
            <button className="flex homepageNavbarLOginButton relative z-10 md:gap-4 justify-evenly w-auto">
              <p className="text-white p-4 uppercase proxonFont cursor-pointer hover:text-blue-500 ">
              AWESOME! WHAT CAN I PLAY?
              </p>
            </button>   
          </div>
        </div>

        {/* Right Section */}
        <div className="text-white">
          {/* <div className="flex justify-center md:justify-start md:ml-[166px]">
            <Image
              src={redeem}
              alt="redeem"
              quality={100}
              className=""
              height={400}
              width={400}
              style={{ maxWidth: "100%", height: "auto" }}
            />
          </div> */}
          <div className="flex justify-center md:justify-center md:ml-[166px]">
          <Image
            src={redeem}
            alt="redeem"
            quality={100}
            className="w-[200px] sm:w-[300px] md:w-[350px] lg:w-[400px] h-auto"
          />
        </div>
 
        </div>
      </div>
    </div>  
  );
};

export default HomePageMiddle4;
