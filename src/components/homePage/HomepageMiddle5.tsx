import React from 'react';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import img1 from '../../assets/Rectangle 99.png';
import img2 from '../../assets/Rectangle 99 (1).png';
import img3 from '../../assets/Rectangle 99 (2).png';
import Image from 'next/image';
import useIsMobile from '../utils/useIsMobile'; // Import the custom hook

const HomePageMiddle5 = () => {
  const isMobile = useIsMobile(); // Check if the screen is mobile
  const images = [img1, img2, img3];

  // Group images in sets of 3 for desktop view
  const groupedImages = [];
  for (let i = 0; i < images.length; i += 3) {
    groupedImages.push(images.slice(i, i + 3));
  }

  return (
    <div className="mt-10 mb-10 md:mt-[109px] md:mb-[153px] md:px-[14rem]" id="games-section">
      {/* Title */}
      <div className="AmericanCaptain text-white text-center mb-8 md:mb-[46px]">
        <p className="lg:tracking-widest md:text-widest lg:text-[80px] md:text-[60px] sm:text-[50px] text-[40px]">
          GAMES WE PLAY
        </p>
      </div>

      {/* Carousel */}
      <Carousel
        showArrows={false}
        showThumbs={false}
        autoPlay={false}
        infiniteLoop={true}
        showIndicators={true}
        showStatus={false}
        className="custom-carousel"
      >
        {isMobile
          ? // Mobile view: Show one image per slide
          images.map((img, idx) => (
            <div key={idx} className="flex justify-center w-full p-4">
              <Image
                src={img}
                alt={`Game ${idx + 1}`}
                width={300}
                height={200}
                className="object-cover rounded"
                style={{ width: '100%', height: 'auto' }}
              />
            </div>
          ))
          : // Desktop view: Group images in sets of 3
          groupedImages.map((group, groupIndex) => (
            <div key={groupIndex} className="flex justify-center space-x-4">
              {group.map((img, idx) => (
                <div key={idx} className="w-full md:w-1/3 p-4">
                  <Image
                    src={img}
                    alt={`Game ${groupIndex * 3 + idx + 1}`}
                    width={300}
                    height={200}
                    className="object-cover rounded"
                    style={{ width: '100%', height: 'auto' }}
                  />
                </div>
              ))}
            </div>
          ))}
      </Carousel>
    </div>
  );
};

export default HomePageMiddle5;
