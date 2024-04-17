import React from "react";
import Image from "next/image";
import Spring from "./../../assets/spring.png";
const HomePageMiddle1 = () => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  function handleLogIn() {
    window.location.href = `${API_BASE_URL}/auth/google`;
  }
  return (
    <div>
      <div className="blackBoxFontOutline offWhite text-7xl mt-6 flex justify-end fadedHeading">
        HEALTH
      </div>

      <div>
        <p className="offWhite proxonFont lg:text-5xl md:text-4xl text-3xl mt-24 md:mt-2 pl-4 relative -top-32">
          Mental and Physical goals meet Rewards : <br />
          Join our Gamer’s Health challenge <br />
          revolution!
        </p>
        <div className="flex justify-start">
          <button
            className="flex justify-center items-center w-36 h-10 homePageButton orbitronFont text-xl -mt-14 ml-7"
            onClick={handleLogIn}
          >
            Explore Now
          </button>
        </div>
        <div className="flex justify-end">
          <Image
            src={Spring}
            alt="button"
            quality={100}
            className="relative lg:-top-36 md:-top-20 top-12 lg:w-80 w-64 cup"
          />
        </div>
      </div>
    </div>
  );
};

export default HomePageMiddle1;
//
