// import React from "react";
// import Image from "next/image";
// //import Spring from "./../../assets/spring.png";
// import Rectangle from "../../assets/Rectangle 98.png";
// import BgElement from "../../assets/bg element.png";
// const HomePageMiddle1 = () => {
//   const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

//   function handleLogIn() {
//     window.location.href = `${API_BASE_URL}/auth/google`;
//   }
//   return (
//     <div className="mx-5 my-5">
//       <div className="flex justify-end">
//           <Image
//             src={BgElement}
//             alt="BgElement"
//             quality={100}
//             className=""
//           />
//         </div>
//       <div className="grid grid-cols-2 gap-4">
//        <div className=" text-white">
//         <div className="flex justify-center m-5 mt-5">
//           <Image
//             src={Rectangle}
//             alt="Rectangle"
//             quality={100}
//             className=""
//             height={250}
//           />
//         </div>
//        </div>
//       <div className="text-white">
//         <div>
//         <p className="textLine2 AmericanCaptain ">WE'VE UPGRADED YOUR PLAY</p>
//         </div>
//         <div>
//         <p className=" proxonFont textLine3">DON'T JUST PLAY THE GAME-CHANGE THE GAME.EMBRACE THE FUTURE OF GAMING REWARDS WITH GEMAVERSE AND MAKE EVERY SESSION COUNT!</p>
//         </div>
//         <div>
//         <button
//             className="flex homepageNavbarLOginButton items-center relative z-10 md:gap-4 justify-evenly w-auto"
//           >
//             <p className="text-white uppercase proxonFont cursor-pointer hover:text-blue-500 ">
//             SIGN UP NOW
//           </p>
//           </button>
//         </div>
//       </div>
//     </div>
//     </div>
//     // <div>
//     //   <div className="blackBoxFontOutline offWhite text-7xl mt-6 flex justify-end fadedHeading">
//     //     HEALTH
//     //   </div>

//     //   <div>
//     //     <p className="offWhite proxonFont lg:text-5xl md:text-4xl text-3xl mt-24 md:mt-2 pl-4 relative -top-32">
//     //       Mental and Physical goals meet Rewards : <br />
//     //       Join our Gamer’s Health challenge <br />
//     //       revolution!
//     //     </p>
//     //     <div className="flex justify-start">
//     //       <button
//     //         className="flex justify-center items-center w-36 h-10 homePageButton orbitronFont text-xl -mt-14 ml-7"
//     //         onClick={handleLogIn}
//     //       >
//     //         Explore Now
//     //       </button>
//     //     </div>
//     //     <div className="flex justify-end">
//     //       <Image
//     //         src={Spring}
//     //         alt="button"
//     //         quality={100}
//     //         className="relative lg:-top-36 md:-top-20 top-12 lg:w-80 w-64 cup"
//     //       />
//     //     </div>
//     //   </div>
//     // </div>
//   );
// };

// export default HomePageMiddle1;
// //

import React from "react";
import Image from "next/image";
import Rectangle from "../../assets/Rectangle 98.png";
import BgElement from "../../assets/bg element.png";

const HomePageMiddle1 = () => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  function handleLogIn() {
    window.location.href = `${API_BASE_URL}/auth/google`;
  }

  return (
    <div className="">
      <div className="flex justify-end mt-[40px] mr-[166px]">
        <Image src={BgElement} alt="BgElement" quality={100} />
      </div>

      <div className="grid grid-cols-2 gap-4 mt-[90px]">
        {/* Left Column */}
        <div className="text-white">
          <div className="relative flex justify-center mr-[68px] mt-[72px] mb-[93px] ml-[104px]">
            {/* Image */}
            <Image src={Rectangle} alt="Rectangle" quality={100} height={300} width={500}/>

            {/* Overlaying text on the image */}

            <div className="absolute inset-0 flex flex-col justify-center items-center w ">
              <p className="AmericanCaptain text-black textLine2 text-[96px] tracking-widest">Video</p>

            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="text-white justify-start mr-[122px]">
          <div>
            <p className="textLine2 AmericanCaptain tracking-widest ">
              WE'VE UPGRADED YOUR PLAY
            </p>
          </div>
          <div>
            <p className="proxonFont textLine3 mt-[30px] mb-[44px]">
              DON'T JUST PLAY THE GAME-CHANGE THE GAME. EMBRACE THE FUTURE OF
              GAMING REWARDS WITH GEMAVERSE AND MAKE EVERY SESSION COUNT!

            </p>
          </div>
          <div>
            <button className="flex homepageNavbarLOginButton relative z-10 md:gap-4 justify-evenly w-auto">
              <p className="text-white uppercase proxonFont cursor-pointer hover:text-blue-500 ">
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
