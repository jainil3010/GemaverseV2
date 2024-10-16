import React, { useRef, useEffect } from "react";
import Image from "next/image";
import phoenix from "../../assets/Phoenix_artwork.png";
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
    <div className="container mx-auto">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
       <div> <p className=" proxonFont text-white tracking-wider text-[14px] md:text-[16px] lg:text-[20px] lg:mt-[110px] md:mt-[110px] sm:mt-[mt-50px] mt-[30px] lg:ml-[163px] md:ml-[163px] sm:ml-[0px] ml-[16px] text-center md:text-left  ">
          THE HOME OF INDIAN GAMING COMMUNITIES
        </p>
        <br />
        <div className=" text-center md:text-left  AmericanCaptain text-white lg:ml-[101px] md:ml-[100px] sm:ml-[16px] ml-[16px] tracking-widest text-center ">
          <p className="lg:text-[80px] md:text-[60px] sm:text-[50px] text-[40px]">UNLEASE YOUR GAMING POTENTIAL</p> 
        </div>
       
        <div className="flex items-center gap-4" >
        <button
            className="flex homePageButton items-center  lg:ml-[101px] md:[101px] sm:ml-[16px] ml-[16px] "
          >
            <p className="uppercase proxonFont cursor-pointer lg:text-lg md:text-lg sm:text-[16px] text-[16px] "> 
            JOIN THE BATTLE
          </p>
        </button>

        <div>
        <button
            className="flex homepageNavbarLOginButton items-center relative z-10 md:gap-4 justify-end w-auto mr-5"
          >
          <p className="text-white uppercase proxonFont cursor-pointer hover:text-blue-500 p-4 ">
            JOIN ANDROID TESTING
          </p>
          </button>
        </div>
        </div>
      </div>
      
        <div>
        <div className="grid lg:grid-cols-2 md:grid-cols-2 grid-cols-1 ">
      <div className="hidden md:flex container justify-end relative ml-[180px] lg:mt-[50px]">
        <Image
          src={Valorant}
          alt="Valorant"
          quality={100}
          height={522}
          width={298}
        />
        <div className="w-[70px] h-[70px] absolute right-[-30px] top-[-16px] z-[-1] " >
        <Image
          src={coin}
          alt="Valorant"
          quality={100}       
        />
        </div>
      </div>
      
      <div className="hidden md:flex container justify-end md:hidden">
        <Image
          src={clashroyal}
          alt="{Valorant"
          quality={100}
          height={522}     
        />
      </div>
      <div className="flex md:hidden justify-center items-center h-full">
              <Image src={phoenix} alt="phoenix" quality={100} width={300} height={400} />
            </div>
      </div>
      </div>
      </div>

      <div className="relative bottom-10">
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
