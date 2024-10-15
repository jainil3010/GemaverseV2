// import React from 'react';
// import { Carousel } from 'react-responsive-carousel';
// import 'react-responsive-carousel/lib/styles/carousel.min.css'; // requires a loader
// import img1 from '../../assets/Rectangle 99.png';
// import img2 from '../../assets/Rectangle 99 (1).png';
// import img3 from '../../assets/Rectangle 99 (2).png';
// import Image from 'next/image';

// const HomePageMiddle5 = () => { 
//   const imageGroups = [
//     [img1, img2, img3]  
//   ];

//   return (
//     <div className='mt-[109px] mb-[153px]'>
//             <div className="textLine2 AmericanCaptain tracking-widest text-white text-center   mb-[46px]">
//           <p>GAMES WE PLAY</p>
//         </div>
//    <Carousel
//         showArrows={false}
//         showThumbs={false}
//         autoPlay={false}
//         infiniteLoop={false}
//         showIndicators={true}
//         showStatus={false}
//         className="custom-carousel"
//       >
//         {imageGroups.map((group, index) => (
//           <div key={index} className="flex justify-center space-x-4">
//             {group.map((img, idx) => (
//               <div key={idx} className="w-1/3 p-10">
//                 <Image
//                   src={img}
//                   alt={`Game ${index * 3 + idx + 1}`}
//                   width={300}
//                   height={200} 
//                   className="object-cover rounded"
//                 />
//               </div>
//             ))}
//           </div>
//         ))}
//       </Carousel>
//     </div>
//   );
// };

// export default HomePageMiddle5;
import React from 'react';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css'; // requires a loader
import img1 from '../../assets/Rectangle 99.png';
import img2 from '../../assets/Rectangle 99 (1).png';
import img3 from '../../assets/Rectangle 99 (2).png';
import Image from 'next/image';

const HomePageMiddle5 = () => {
  const imageGroups = [[img1, img2, img3]];

  return (
    <div className='mt-10 mb-10 md:mt-[109px] md:mb-[153px] px-4'>
      {/* Title */}
      <div className=" AmericanCaptain  text-white text-center mb-8 md:mb-[46px]">
        <p className='lg:tracking-widest md:text-widest lg:text-[80px] md:text-[60px] sm:text-[50px] text-[40px]' >GAMES WE PLAY</p>
      </div>

      {/* Carousel */}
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
          <div key={index} className="flex flex-col md:flex-row justify-center md:space-x-4 space-y-4 md:space-y-0">
            {group.map((img, idx) => (
              <div key={idx} className="md:w-1/3 w-full p-2 md:p-4">
                <Image
                  src={img}
                  alt={`Game ${index * 3 + idx + 1}`}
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
