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
       <div> <p className=" proxonFont text-white tracking-wider text-[20px] md:text-[20px] mt-[110px] ml-[163px] ">
          THE HOME OF INDIAN GAMING COMMUNITIES
        </p>
        <br />
        <div className="text-start textLine2 AmericanCaptain text-white ml-[101px] tracking-widest text-center ">
          <p>UNLEASE YOUR GAMING POTENTIAL</p> 
        </div>
       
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
      
        <div>
        <div className="grid grid-cols-2 ">
      <div className="hidden md:flex container justify-end relative ml-[180px]">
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
      
      <div className="hidden md:flex container justify-end">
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
