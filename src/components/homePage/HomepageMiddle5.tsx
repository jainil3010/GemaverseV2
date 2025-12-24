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
    <section className="relative py-20 md:py-32 bg-gradient-to-b from-purple-900/10 to-transparent" id="games-section">
      <div className="container mx-auto px-6 md:px-12 lg:px-24 xl:px-32 max-w-7xl">
        {/* Title */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-block px-4 py-2 bg-blue-500/20 rounded-full border border-blue-500/30 mb-6">
            <span className="proxonFont text-blue-300 text-sm uppercase tracking-wider">
              SUPPORTED GAMES
            </span>
          </div>
          <h2 className="AmericanCaptain text-white lg:tracking-widest lg:text-[80px] md:text-[60px] sm:text-[50px] text-[40px]">
            <span className="bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">
              GAMES WE PLAY
            </span>
          </h2>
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
    </section>
  );
};

export default HomePageMiddle5;
