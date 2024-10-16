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
//     <nav className=" text-white bg-transparent p-2">
//       <div className="max-w-6xl mx-auto px-4">
//         <div className="flex justify-between items-center">
//           <Link href="/">
//             <p className="md:text-5xl text-3xl md:text-[32px] proxonFont text-white cursor-pointer">
//               GEMAVERSE
//             </p>
//           </Link>

//           <div className="flex items-center space-x-7">
//             <div className="hidden md:flex items-center space-x-1">
//               <Link href="/premium">
//                 <p className="py-4 px-6 text-white proxonFont font-bold tracking-wider hover:text-blue-400">
//                   Pricing
//                 </p>
//               </Link>
//               <Link href="/aboutus">
//                 <p className="py-4 px-6 md-text[] text-white proxonFont font-bold tracking-wider hover:text-blue-400">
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
//                 className="flex  homepageNavbarLOginButton items-center relative z-10 md:gap-4 justify-evenly ml-20"
//               >
//                 <p className="text-white uppercase proxonFont cursor-pointer hover:text-blue-500">
//                   log in with
//                 </p>
//                 <div className="bg-white rounded cursor-pointer md:w-9 h-8 flex justify-center items-center md:h-9 w-8">
//                   <FcGoogle className="md:text-2xl text-xl" />
//                 </div>
//               </div>
//             </div>
//             {/* Mobile menu button */}
//             <div className="md:hidden flex items-center">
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
//       <div className={`md:hidden ${isOpen ? "block" : "hidden"}`}>
//         {/* <Link href="/">
//           <p className="block text-sm px-2 py-4 text-white font-bold tracking-wider transition duration-300">
//             Home
//           </p>
//         </Link> */}
//         <Link href="/premium">
//           <p className="block text-sm px-2 py-4 text-white font-bold tracking-wider  transition duration-300">
//             Pricing
//           </p>
//         </Link>
//         <Link href="/aboutus">
//           <p className="block text-sm px-2 py-4 text-white font-bold tracking-wider transition duration-300">
//             About Us
//           </p>
//         </Link>
//         <Link href="/ContactUs">
//           <p className="block text-sm px-2 py-4 text-white font-bold tracking-wider  transition duration-300">
//             Contact Us
//           </p>
//         </Link>
//         <div
//           onClick={handleLogIn}
//           className="flex gap-4 homepageNavbarLOginButton items-center relative z-10 md:gap-4 justify-evenly"
//         >
//           <p className="text-white uppercase cursor-pointer hover:text-blue-500 pr-5">
//             log in with
//           </p>
//           <div className="bg-white rounded cursor-pointer md:w-9 h-8 flex justify-center items-center md:h-9 w-8">
//             <FcGoogle className="md:text-2xl text-xl" />
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default HomepageNavbar;
import { useState } from "react";
import Link from "next/link";
import { FcGoogle } from "react-icons/fc";
import React from "react";
import { useRouter } from "next/router";

const HomepageNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const router = useRouter();
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  function handleLogIn() {
    window.location.href = `${API_BASE_URL}/auth/google`;
  }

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

            {/* Mobile menu button */}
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

      {/* Mobile Menu */}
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
    </nav>
  );
};

export default HomepageNavbar;
