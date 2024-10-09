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
    <div className="container mx-auto mt-[170px] mb-[158px]">
    <div className="grid grid-cols-1 md:grid-cols-2  gap-4">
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
      <div className="text-white ">
        <div>
        <p className=" proxonFont textLine1 text-center">GG COINS FOR EVERYONE</p>
        </div>
        <div>
        <p className="textLine2 AmericanCaptain tracking-widest text-center">EARN GG COINS WHILE YOU GAME</p>
        </div>
        <div>
        <p className=" proxonFont textLine3 mt-[30px] mb-[40px] text-center">THE BETTER YOU PLAY.THE MORE GG COINS YOU EARN-RECOGNIZING AND REWARDING YOUR DEDICATION</p>
        </div>
        <div>
        <button
            className="flex homepageNavbarLOginButton items-center text-center relative z-10 md:gap-4 justify-evenly w-auto"
          >
            <p className="text-white uppercase proxonFont cursor-pointer hover:text-blue-500 ">
            WHAT DO I DO WITH THEM?
          </p>
          </button>
        </div>
      </div>
    </div>
    </div>
    // <div>
    //   <div className="blackBoxFontOutline offWhite text-7xl mt-6 flex justify-start fadedHeading">
    //     Market
    //   </div>

    //   <div className="">
    //     <p className="offWhite flex justify-start proxonFont lg:text-5xl md:text-4xl text-3xl mt-24 md:mt-2 pl-6 relative -top-32">
    //       Unlock the power of <br />
    //       your tokens on our
    //       <br />
    //       marketplace!
    //     </p>

    //     <div className="flex justify-start">
    //       <button
    //         className="flex justify-center items-center w-36 h-10 homePageButton orbitronFont text-xl -mt-14 ml-7"
    //         onClick={handleLogIn}
    //       >
    //         Explore Now
    //       </button>
    //     </div>

    //     <div className="flex justify-end">
    //      <Image
    //         src={coin}
    //         alt="button"
    //         quality={100}
    //         className="relative lg:-top-36 md:-top-20 top-12 lg:w-80 w-64 cup"
    //       />
    //     </div>
    //   </div>
    // </div>
  );
};

export default HomePageMiddle3;
