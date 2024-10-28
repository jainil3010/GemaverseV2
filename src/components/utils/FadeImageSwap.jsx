import React, { useState, useEffect } from "react";
import Image from "next/image";
import Valorant from "../../assets/Group 16126.png";
import ClashRoyal from "../../assets/loading_screen_the_flood_4k 1.png";
import coin from "../../assets/Asset 3 1.png";

const FadeImageSwap = () => {
  const images = [
    { src: Valorant, alt: "Valorant" },
    { src: ClashRoyal, alt: "ClashRoyal" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [fadeProp, setFadeProp] = useState({
    fade: "fade-in",
  });

  useEffect(() => {
    const fadeTimeout = setInterval(() => {
      setFadeProp({ fade: "fade-out" });
    }, 4000);

    const imageTimeout = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
      setFadeProp({ fade: "fade-in" });
    }, 5000);

    return () => {
      clearInterval(fadeTimeout);
      clearInterval(imageTimeout);
    };
  }, [images.length]);

  return (
    <div className="hidden md:flex container justify-end relative lg:mt-[50px]">
      <div className={`fade-image ${fadeProp.fade}`}>
        <Image
          src={images[currentIndex].src}
          alt={images[currentIndex].alt}
          quality={100}
          height={522}
          width={298}
        />
        <div className="w-[70px] h-[70px] absolute right-[-30px] top-[-16px] z-[-1] animate-up-down">
          <Image src={coin} alt="Coin" quality={100} />
        </div>
      </div>
    </div>
  );
};

export default FadeImageSwap;
