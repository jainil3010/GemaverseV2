import React from "react";
import Image from "next/image";
import BgElement from "../../assets/bg element.png";

const HomePageMiddle1 = () => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  function handleLogIn() {
    window.location.href = `${API_BASE_URL}/auth/google`;
  }

  return (
    <div className="container md:px-[14rem] z-10">
      <div className="hidden md:flex justify-end mt-[40px] lg:mr-[166px] md:mr-[80px]">
        <Image src={BgElement} alt="Gemaverse Protocol" quality={100} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2  gap-4 lg:mt-[90px] md:mt-[60px] mt-[40pxs] items-center">
        {/* Left Column */}
        <div className="text-white">
          <div className="flex justify-center">
            {/* Overlaying text on the image */}
            <div className="inset-0 flex flex-col justify-center items-center md:item-start  ">
              <p className="AmericanCaptain text-black  lg:text-[80px] md:text-[60px] sm:text-[50px] text-[40px]  tracking-widest p-[1px] bg-white rounded-xl">
                <iframe
                  className="rounded-xl"
                  width="560"
                  height="315"
                  src="https://www.youtube.com/embed/K2xnrFQ6hFA?si=iB7jC8kWFVUeKLn7"
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                ></iframe>
              </p>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="text-white justify-start px-4 ">
          <div>
            <p className="lg:text-[70px] AmericanCaptain lg:tracking-widest md:text-[50px] sm:text-[40px] text-[40px] text-center md:text-left">
              WE&apos;VE UPGRADED YOUR PLAY
            </p>
          </div>
          <div>
            <p className="proxonFont md:text-[18px] lg:text-[24px] text-[16px] mt-[30px] mb-[44px] text-center md:text-left">
              DON&apos;T JUST PLAY THE GAME-CHANGE THE GAME. EMBRACE THE FUTURE
              OF GAMING REWARDS WITH GEMAVERSE AND MAKE EVERY SESSION COUNT!
            </p>
          </div>
          <div className="flex justify-center md:justify-start">
            <button
              className="flex homepageNavbarLOginButton relative z-10 md:gap-4 justify-evenly w-auto "
              onClick={handleLogIn}
            >
              <p className="text-white p-4 uppercase proxonFont cursor-pointer hover:text-blue-500 ">
                SIGN UP NOW
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePageMiddle1;
