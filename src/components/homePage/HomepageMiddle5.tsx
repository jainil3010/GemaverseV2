import React from 'react';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css'; // requires a loader
import img1 from '../../assets/Rectangle 99.png';
import img2 from '../../assets/Rectangle 99 (1).png';
import img3 from '../../assets/Rectangle 99 (2).png';
import Image from 'next/image';

const HomePageMiddle5 = () => { 
  return (
    <div>
            <div className="textLine2 americanCaptainFont text-white text-center ">
          <p>GAMES WE PLAY</p>
        </div>
    <Carousel
      showArrows={false}      // Hides the navigation arrows
      showThumbs={false}      // Hides the thumbnail navigation
      autoPlay={false}        // Disables automatic transition
      infiniteLoop={false}    // Disables infinite looping
      showIndicators={true}   // Optional: Show/Hide slide indicators
      showStatus={true}       // Optional: Show/Hide status (slide number)
    >
      <div >
        <Image src={img1} 
         alt="First Slide" 
         width={100} 
         height={50}/>
      </div>
      <div>
        <Image src={img2} 
        alt="Second Slide" 
        width={100} 
        height={50}/>
      </div>
      <div>
        <Image src={img3} 
         alt="Third Slide" 
         width={100}
         height={50} />
      </div>
    </Carousel>
    <style jsx>{`
        .carouselImageWrapper {
          width: 100%;
          max-width: 300px;   // Set max width for small images
          margin: 0 auto;     // Center images in the container
        }
      `}</style>
    </div>
  );
};

export default HomePageMiddle5;
