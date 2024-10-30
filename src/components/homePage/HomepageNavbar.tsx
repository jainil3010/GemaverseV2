// import { useState } from "react";
// import Link from "next/link";
// import { FcGoogle } from "react-icons/fc";
// import React from "react";
// import { useRouter } from "next/router";

// const HomepageNavbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   const toggleMenu = () => {
//     setIsOpen(!isOpen);
//   };

//   const router = useRouter();
//   const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

//   function handleLogIn() {
//     window.location.href = `${API_BASE_URL}/auth/google`;
//   }

//   return (
//     <nav className="text-white bg-transparent p-2">
//       <div className="max-w-6xl mx-auto px-4 lg:px-8">
//         <div className="flex justify-between items-center">
//           <Link href="/">
//             <p className="md:text-5xl text-3xl lg:text-4xl proxonFont text-white cursor-pointer">
//               GEMAVERSE
//             </p>
//           </Link>

//           <div className="flex items-center space-x-7">
//             <div className="hidden lg:flex items-center space-x-1">
//               <Link href="/premium">
//                 <p className="py-4 px-6 text-white proxonFont font-bold tracking-wider hover:text-blue-400">
//                   Pricing
//                 </p>
//               </Link>
//               <Link href="/aboutus">
//                 <p className="py-4 px-6 text-white proxonFont font-bold tracking-wider hover:text-blue-400">
//                   About Us
//                 </p>
//               </Link>
//               <Link href="/Contactus">
//                 <p className="py-4 px-7 text-white proxonFont font-bold tracking-wider hover:text-blue-400">
//                   Contact Us
//                 </p>
//               </Link>
//               <div
//                 onClick={handleLogIn}
//                 className="flex homepageNavbarLOginButton items-center relative z-10 gap-4 justify-evenly ml-20"
//               >
//                 <p className="text-white uppercase proxonFont cursor-pointer hover:text-blue-500">
//                   log in with
//                 </p>
//                 <div className="bg-white rounded cursor-pointer w-9 h-9 flex justify-center items-center">
//                   <FcGoogle className="text-2xl" />
//                 </div>
//               </div>
              
//             </div>

//             {/* Mobile menu button */}
//             <div className="lg:hidden flex items-center">
//               <button
//                 onClick={toggleMenu}
//                 className="outline-none mobile-menu-button"
//               >
//                 <svg
//                   className="w-6 h-6 text-gray-500 hover:text-gray-400"
//                   fill="none"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path d="M4 6h16M4 12h16m-7 6h7"></path>
//                 </svg>
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       <div className={`lg:hidden ${isOpen ? "block" : "hidden"}`}>
//         <Link href="/premium">
//           <p className="block text-sm px-2 py-4 text-white font-bold tracking-wider transition duration-300">
//             Pricing
//           </p>
//         </Link>
//         <Link href="/aboutus">
//           <p className="block text-sm px-2 py-4 text-white font-bold tracking-wider transition duration-300">
//             About Us
//           </p>
//         </Link>
//         <Link href="/ContactUs">
//           <p className="block text-sm px-2 py-4 text-white font-bold tracking-wider transition duration-300">
//             Contact Us
//           </p>
//         </Link>
//         <div
//           onClick={handleLogIn}
//           className="flex gap-4 homepageNavbarLOginButton items-center relative z-10 justify-evenly"
//         >
//           <p className="text-white uppercase cursor-pointer hover:text-blue-500 pr-5">
//             log in with
//           </p>
//           <div className="bg-white rounded cursor-pointer w-9 h-9 flex justify-center items-center">
//             <FcGoogle className="text-2xl" />
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default HomepageNavbar;
// import { useState, useEffect } from "react";
// import Link from "next/link";
// import { FcGoogle } from "react-icons/fc";
// import { useRouter } from "next/router";
// import { Modal, ModalOverlay, ModalContent, ModalBody } from "@chakra-ui/react";
// import Image from "next/image";


// const HomepageNavbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [authVerifyModel, setAuthVerifyModel] = useState(false);
//   const router = useRouter();
//   const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

//   const toggleMenu = () => {
//     setIsOpen(!isOpen);
//   };

//   function handleLogIn() {
//     window.location.href = `${API_BASE_URL}/auth/google`;
//   }

//   // Handle modal visibility after login
//   useEffect(() => {
//     // Check if user is logged in, then show modal
//     const userLoggedIn = true; // Replace with actual login check
//     if (userLoggedIn) {
//       setAuthVerifyModel(true);
//     }
//   }, []);

//   const closeAuthVerifyModel = () => {
//     setAuthVerifyModel(false);
//   };

//   return (
//     <nav className="text-white bg-transparent p-2">
//       <div className="max-w-6xl mx-auto px-4 lg:px-8">
//         <div className="flex justify-between items-center">
//           <Link href="/">
//             <p className="md:text-5xl text-3xl lg:text-4xl proxonFont text-white cursor-pointer">
//               GEMAVERSE
//             </p>
//           </Link>

//           <div className="flex items-center space-x-7">
//             <div className="hidden lg:flex items-center space-x-1">
//               <Link href="/premium">
//                 <p className="py-4 px-6 text-white proxonFont font-bold tracking-wider hover:text-blue-400">
//                   Pricing
//                 </p>
//               </Link>
//               <Link href="/aboutus">
//                 <p className="py-4 px-6 text-white proxonFont font-bold tracking-wider hover:text-blue-400">
//                   About Us
//                 </p>
//               </Link>
//               <Link href="/Contactus">
//                 <p className="py-4 px-7 text-white proxonFont font-bold tracking-wider hover:text-blue-400">
//                   Contact Us
//                 </p>
//               </Link>
//               <div
//                 onClick={handleLogIn}
//                 className="flex homepageNavbarLOginButton items-center relative z-10 gap-4 justify-evenly ml-20"
//               >
//                 <p className="text-white uppercase proxonFont cursor-pointer hover:text-blue-500">
//                   log in with
//                 </p>
//                 <div className="bg-white rounded cursor-pointer w-9 h-9 flex justify-center items-center">
//                   <FcGoogle className="text-2xl" />
//                 </div>
//               </div>
//             </div>

//             <div className="lg:hidden flex items-center">
//               <button
//                 onClick={toggleMenu}
//                 className="outline-none mobile-menu-button"
//               >
//                 <svg
//                   className="w-6 h-6 text-gray-500 hover:text-gray-400"
//                   fill="none"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path d="M4 6h16M4 12h16m-7 6h7"></path>
//                 </svg>
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className={`lg:hidden ${isOpen ? "block" : "hidden"}`}>
//         <Link href="/premium">
//           <p className="block text-sm px-2 py-4 text-white font-bold tracking-wider transition duration-300">
//             Pricing
//           </p>
//         </Link>
//         <Link href="/aboutus">
//           <p className="block text-sm px-2 py-4 text-white font-bold tracking-wider transition duration-300">
//             About Us
//           </p>
//         </Link>
//         <Link href="/ContactUs">
//           <p className="block text-sm px-2 py-4 text-white font-bold tracking-wider transition duration-300">
//             Contact Us
//           </p>
//         </Link>
//         <div
//           onClick={handleLogIn}
//           className="flex gap-4 homepageNavbarLOginButton items-center relative z-10 justify-evenly"
//         >
//           <p className="text-white uppercase cursor-pointer hover:text-blue-500 pr-5">
//             log in with
//           </p>
//           <div className="bg-white rounded cursor-pointer w-9 h-9 flex justify-center items-center">
//             <FcGoogle className="text-2xl" />
//           </div>
//         </div>
//       </div>

//       {/* Premium Subscription Modal */}
//       <Modal isOpen={authVerifyModel} onClose={closeAuthVerifyModel}>
//         <ModalOverlay />
//         <ModalContent>
//           <div className="flex justify-center relative -top-[1.34rem]">
//             <div className="flex flex-col items-center">
//               <Image src={modalTop} alt="Modal Header" quality={100} />
//             </div>
//           </div>

//           <div className="flex w-full justify-end cursor-pointer relative -top-5">
//             {/* <Image
//               src={}
//               alt="Close Button"
//               quality={100}
//               onClick={closeAuthVerifyModel}
//             /> */}
//           </div>
//           <ModalBody>
//             <div className="flex justify-center">
//               <div>
//                 <p className="text-[#EBEBEB] montestratFont text-center uppercase text-lg md:text-2xl tracking-[0.065em]">
//                   VERIFY YOUR PREMIUM SUBSCRIPTION
//                 </p>
//                 <div className="flex justify-center">
//                   <p className="purpleDividerModal"></p>
//                 </div>
//                 <br />
//                 <div className="text-white w-[82%] mx-auto">
//                   <p className="text-center text-lg">
//                     Unlock premium features and benefits with a subscription.
//                   </p>
//                 </div>
//                 <br />
//                 <div className="flex justify-evenly">
//                   <button
//                     onClick={closeAuthVerifyModel}
//                     className="dashBoardHeroBtn text-white h-10"
//                   >
//                     No, Thanks
//                   </button>
//                   <button
//                     onClick={() => {
//                       closeAuthVerifyModel();
//                       router.push("/premium");
//                     }}
//                     className="dashBoardHeroBtn text-white h-10"
//                   >
//                     Subscribe Now
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </ModalBody>
//         </ModalContent>
//       </Modal>
//     </nav>
//   );
// };

// export default HomepageNavbar;
import { useState, useEffect } from "react";
import Link from "next/link";
import { FcGoogle } from "react-icons/fc";
import { useRouter } from "next/router";
import { Modal, ModalOverlay, ModalContent, ModalBody } from "@chakra-ui/react";
import Image from "next/image";

const HomepageNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [authVerifyModel, setAuthVerifyModel] = useState(false);
  const router = useRouter();
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  function handleLogIn() {
    window.location.href = `${API_BASE_URL}/auth/google`;
  }

  // Show modal only if the user has not seen it before
  useEffect(() => {
    const userLoggedIn = true; // Replace with actual login check
    const hasSeenModal = localStorage.getItem("hasSeenPremiumModal");

    if (userLoggedIn && !hasSeenModal) {
      setAuthVerifyModel(true);
      localStorage.setItem("hasSeenPremiumModal", "true");
    }
  }, []);

  const closeAuthVerifyModel = () => {
    setAuthVerifyModel(false);
  };

  return (
    <nav className="text-white bg-transparent p-2">
      <div className="max-w-6xl mx-auto px-4 lg:px-8">
        <div className="flex justify-between items-center">
          <Link href="/">
            <p className="md:text-5xl text-3xl lg:text-4xl proxonFont text-white cursor-pointer">
              GEMAVERSE
            </p>
          </Link>

          <div className="flex items-center space-x-7">
            <div className="hidden lg:flex items-center space-x-1">
              <Link href="/premium">
                <p className="py-4 px-6 text-white proxonFont font-bold tracking-wider hover:text-blue-400">
                  Pricing
                </p>
              </Link>
              <Link href="/aboutus">
                <p className="py-4 px-6 text-white proxonFont font-bold tracking-wider hover:text-blue-400">
                  About Us
                </p>
              </Link>
              <Link href="/Contactus">
                <p className="py-4 px-7 text-white proxonFont font-bold tracking-wider hover:text-blue-400">
                  Contact Us
                </p>
              </Link>
              <div
                onClick={handleLogIn}
                className="flex homepageNavbarLOginButton items-center relative z-10 gap-4 justify-evenly ml-20"
              >
                <p className="text-white uppercase proxonFont cursor-pointer hover:text-blue-500">
                  log in with
                </p>
                <div className="bg-white rounded cursor-pointer w-9 h-9 flex justify-center items-center">
                  <FcGoogle className="text-2xl" />
                </div>
              </div>
            </div>

            <div className="lg:hidden flex items-center">
              <button
                onClick={toggleMenu}
                className="outline-none mobile-menu-button"
              >
                <svg
                  className="w-6 h-6 text-gray-500 hover:text-gray-400"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M4 6h16M4 12h16m-7 6h7"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className={`lg:hidden ${isOpen ? "block" : "hidden"}`}>
        <Link href="/premium">
          <p className="block text-sm px-2 py-4 text-white font-bold tracking-wider transition duration-300">
            Pricing
          </p>
        </Link>
        <Link href="/aboutus">
          <p className="block text-sm px-2 py-4 text-white font-bold tracking-wider transition duration-300">
            About Us
          </p>
        </Link>
        <Link href="/ContactUs">
          <p className="block text-sm px-2 py-4 text-white font-bold tracking-wider transition duration-300">
            Contact Us
          </p>
        </Link>
        <div
          onClick={handleLogIn}
          className="flex gap-4 homepageNavbarLOginButton items-center relative z-10 justify-evenly"
        >
          <p className="text-white uppercase cursor-pointer hover:text-blue-500 pr-5">
            log in with
          </p>
          <div className="bg-white rounded cursor-pointer w-9 h-9 flex justify-center items-center">
            <FcGoogle className="text-2xl" />
          </div>
        </div>
      </div>

      {/* Premium Subscription Modal */}
      <Modal isOpen={authVerifyModel} onClose={closeAuthVerifyModel}>
        <ModalOverlay />
        <ModalContent>
          <div className="flex justify-center relative -top-[1.34rem]">
            <div className="flex flex-col items-center">
              {/* <Image src={} alt="Modal Header" quality={100} /> */}
            </div>
          </div>

          <div className="flex w-full justify-end cursor-pointer relative -top-5">
            {/* <Image
              src={}
              alt="Close Button"
              quality={100}
              onClick={closeAuthVerifyModel}
            /> */}
          </div>
          <ModalBody>
            <div className="flex justify-center">
              <div>
                <p className="text-[#EBEBEB] montestratFont text-center uppercase text-lg md:text-2xl tracking-[0.065em]">
                  VERIFY YOUR PREMIUM SUBSCRIPTION
                </p>
                <div className="flex justify-center">
                  <p className="purpleDividerModal"></p>
                </div>
                <br />
                <div className="text-white w-[82%] mx-auto">
                  <p className="text-center text-lg">
                    Unlock premium features and benefits with a subscription.
                  </p>
                </div>
                <br />
                <div className="flex justify-evenly">
                  <button
                    onClick={closeAuthVerifyModel}
                    className="dashBoardHeroBtn text-white h-10"
                  >
                    No, Thanks
                  </button>
                  <button
                    onClick={() => {
                      closeAuthVerifyModel();
                      router.push("/premium");
                    }}
                    className="dashBoardHeroBtn text-white h-10"
                  >
                    Subscribe Now
                  </button>
                </div>
              </div>
            </div>
          </ModalBody>
        </ModalContent>
      </Modal>
    </nav>
  );
};

export default HomepageNavbar;
