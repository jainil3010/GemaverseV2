import React, { useRef, useEffect } from "react";
import Image from "next/image";
// import Controller from "../../assets/controller.png";
import Valorant from "../../assets/Group 16126.png";
import clashroyal from "../../assets/loading_screen_the_flood_4k 1.png";
import coin from "../../assets/Asset 3 1.png";
const HomeIndex = () => {
  const controllerRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const controller: any = controllerRef.current!;

    const handleMouseMove = (event: React.MouseEvent<HTMLImageElement>) => {
      const { clientX, clientY } = event;
      const centerX = controller.offsetLeft + controller.offsetWidth / 2;
      const centerY = controller.offsetTop + controller.offsetHeight / 2;
      const deltaX = clientX - centerX;
      const deltaY = clientY - centerY;
      const percentX = deltaX / (controller.offsetWidth / 2);
      const percentY = deltaY / (controller.offsetHeight / 2);
      const maxAngle = 3;
      const angleX = -maxAngle * percentY;
      const angleY = maxAngle * percentX;

      controller.style.transition = "transform 0.2s ease-out"; // Add transition
      controller.style.transform = `rotateX(${angleX}deg) rotateY(${angleY}deg)`;
    };

    const handleMouseLeave = () => {
      controller.style.transition = "transform 0.5s ease-in"; // Add transition
      controller.style.transform = "";
    };

    if (controller) {
      controller.addEventListener("mousemove", handleMouseMove);
      controller.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      if (controller) {
        controller.removeEventListener("mousemove", handleMouseMove);
        controller.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [controllerRef]);

  return (
    <div className="homeIndexMainParent">
    <div className="grid grid-cols-2 ">
       <div> <p className=" proxonFont textline1 text-white mt-[110px] ml-[163px] ">
          THE HOME OF INDIAN GAMING COMMUNITIES
        </p>
        <br />
        <div className="text-start textLine2 AmericanCaptain text-white ml-[101px] tracking-widest ">
          <p>UNLEASE YOUR GAMING POTENTIAL</p> 
        </div>
        {/* <div className="flex justify-start text-white">
          <button
            className="flex justify-center items-center w-36 h-10 homePageButton orbitronFont text-xl -mt-14 ml-7"
          >
            JOIN THE BATTLE
          </button>
        </div> */}
        {/* <div className="flex justify-start text-white">
          <button
            className="flex justify-center items-center w-36 h-10 homePageButton orbitronFont text-xl -mt-14 ml-7"
          >
            JOIN THE BATTLE
          </button>
        </div> */}

        <div>
        <button
            className="flex homePageButton items-center  ml-[101px] mt-[40px]"
          >
            <p className="uppercase proxonFont cursor-pointer text-lg "> 
            JOIN THE BATTLE
          </p>
          </button>
        </div>
        <div className="flex justify-end w-full">
        <button
            className="flex homepageNavbarLOginButton items-center relative z-10 md:gap-4 justify-end w-auto mr-5"
          >
            <p className="text-white uppercase proxonFont cursor-pointer hover:text-blue-500 ">
            JOIN ANDROID TESTING
          </p>
          </button>
        </div>
      

      </div>
      
        {/* <p className="proxonFont text-center offWhite text-xl mt-2 font-normal">
          Level up your gaming skill and health, and earn rewards for
          <br />
          your victories on our platform.
        </p> */}
        <div>
        <div className="grid grid-cols-2 ">
      <div className="flex container justify-end relative ml-[180px]">
        <Image
          src={Valorant}
          alt="Valorant"
          quality={100}
          height={522}
          width={298}
        />
        <div className="w-[70px] h-[70px] absolute right-[-30px] top-[-16px] z-[-1]" >

        <Image
          src={coin}
          alt="Valorant"
          quality={100}

          
        />
        </div>
      </div>
      {/* <div className="flex container justify-end">
        <Image
          src={coin}
          alt="coin"
          quality={100}
        />
      </div> */}
      <div className="flex container justify-end">
        <Image
          src={clashroyal}
          alt="{Valorant"
          quality={100}
          height={522}
          
        />
      </div>
      </div></div>

      </div>

      {/* <div className="container">
        <Image
          src={Controller}
          alt="Controller"
          quality={100}
          className="mx-auto controller"
          ref={controllerRef}
        />
      </div> */}

      <div className="relative bottom-10">
        {/* <Image src={mouse} alt="mouse" quality={100} className="mx-auto" /> */}
        <div className="mouse">
          <div className="roll"></div>
          <div className="rollshadow"></div>
        </div>
      </div>

      <div className="divider mx-auto"></div>
    </div>
  );
};

export default HomeIndex;
