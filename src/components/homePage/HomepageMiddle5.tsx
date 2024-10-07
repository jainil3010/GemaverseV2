import React from 'react';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css'; // requires a loader
import img1 from '../../assets/Rectangle 99.png';
import img2 from '../../assets/Rectangle 99 (1).png';
import img3 from '../../assets/Rectangle 99 (2).png';
import Image from 'next/image';

const HomePageMiddle5 = () => { 
  const imageGroups = [
    [img1, img2, img3]  
  ];

  return (
    <div className='mt-[109px] mb-[153px]'>
            <div className="textLine2 AmericanCaptain tracking-widest text-white text-center   mb-[46px]">
          <p>GAMES WE PLAY</p>
        </div>
   <Carousel
        showArrows={false}
        showThumbs={false}
        autoPlay={false}
        infiniteLoop={false}
        showIndicators={true}
        showStatus={false}
        className="custom-carousel"
      >
        {imageGroups.map((group, index) => (
          <div key={index} className="flex justify-center space-x-4">
            {group.map((img, idx) => (
              <div key={idx} className="w-1/3 p-10">
                <Image
                  src={img}
                  alt={`Game ${index * 3 + idx + 1}`}
                  width={300}
                  height={200} 
                  className="object-cover rounded"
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
