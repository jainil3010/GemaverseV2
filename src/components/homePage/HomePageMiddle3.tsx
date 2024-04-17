import React from "react";
import Image from "next/image";
import coin from "../../assets/coin 1.png";

const HomePageMiddle3 = () => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  function handleLogIn() {
    window.location.href = `${API_BASE_URL}/auth/google`;
  }
  return (
    <div>
      <div className="blackBoxFontOutline offWhite text-7xl mt-6 flex justify-start fadedHeading">
        Market
      </div>

      <div className="">
        <p className="offWhite flex justify-start proxonFont lg:text-5xl md:text-4xl text-3xl mt-24 md:mt-2 pl-6 relative -top-32">
          Unlock the power of <br />
          your tokens on our
          <br />
          marketplace!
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
            src={coin}
            alt="button"
            quality={100}
            className="relative lg:-top-36 md:-top-20 top-12 lg:w-80 w-64 cup"
          />
        </div>
      </div>
    </div>
  );
};

export default HomePageMiddle3;
