import React, { useEffect } from "react";
import Image from "next/image";
import phoenix from "../../assets/Phoenix_artwork.png";
import FadeImageSwap from "../utils/FadeImageSwap";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { redirectToGoogleAuth, handlePostLogin } from "../../utils/auth";

const HomeIndex = () => {
  useEffect(() => {
    // Check if this is a redirect after login
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('from') === 'login') {
      handlePostLogin();
    }
  }, []);

  const setCookie = (name: string, value: string, days: number) => {
    try {
      const expires = new Date(Date.now() + days * 864e5).toUTCString();
      document.cookie = `${name}=${value}; expires=${expires}; path=/`;
    } catch (error) {
      console.error('Error setting cookie:', error);
    }
  };

  const handleLogin = () => {
    try {
      // Handle referral code if present
      const urlParams = new URLSearchParams(window.location.search);
      const ref = urlParams.get("ref");
      
      if (ref) {
        setCookie("referralCode", ref, 1);
      }
      
      // Start the Google OAuth flow
      redirectToGoogleAuth();
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Failed to start login process. Please try again.");
    }
  };

  const handleAndroid = () => {
    window.location.href = "https://play.google.com/store/apps/details?id=in.gemaverse.twa&hl=en";
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      <div className="container md:pl-[14rem] heroNavbarHold">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
          <div>
            <p className="proxonFont text-white tracking-wider text-[14px] md:text-[16px] lg:text-[20px] lg:mt-[110px] md:mt-[110px] sm:mt-[mt-50px] mt-[30px] text-center md:text-left">
              THE HOME OF INDIAN GAMING COMMUNITIES
            </p>
            <br />
            <div className=" text-center md:text-left  AmericanCaptain text-white tracking-widest ">
              <h1 className="lg:text-[80px] md:text-[60px] sm:text-[50px] text-[60px]">
                UNLEASE YOUR GAMING POTENTIAL
              </h1>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-4">
              <button
                className="homePageButton flex items-center w-full md:w-auto"
                onClick={handleLogin}
              >
                <p className="uppercase proxonFont cursor-pointer px-4 text-[16px] sm:text-[16px] md:text-lg lg:text-lg">
                  JOIN THE BATTLE
                </p>
              </button>

              <button
                className="flex items-center bg-white text-black px-6 py-2 rounded-lg hover:bg-white-800 transition-colors"
                onClick={() => window.open('https://play.google.com/store/apps/details?id=in.gemaverse.twa', '_blank')}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  xmlSpace="preserve"
                  className='w-8 h-8 mr-2'
                  viewBox="0 0 96 96"
                >
                  <path fill="none" d="M0 0h96v96H0z" />
                  <path fill="#EA4335" d="M46.884 45.762 10.337 84.18a.745.745 0 0 0 .006.023c1.121 4.171 4.967 7.243 9.534 7.243a9.918 9.918 0 0 0 5.008-1.346l.116-.069 41.138-23.509-19.255-20.76z" />
                  <path fill="#FBBC04" d="m83.858 39.22-.035-.023-17.76-10.198-20.009 17.635 20.079 19.883L83.8 56.422c3.097-1.657 5.2-4.89 5.2-8.618 0-3.705-2.074-6.921-5.142-8.584z" />
                  <path fill="#4285F4" d="M10.335 11.264A9.54 9.54 0 0 0 10 13.78v67.886c.036.974.115 1.715.337 2.514l37.804-37.434-37.806-35.482z" />
                  <path fill="#34A853" d="m47.154 47.723 18.915-18.73L24.978 5.398A9.962 9.962 0 0 0 19.877 4c-4.567 0-8.419 3.078-9.54 7.255l-.002.01 36.819 36.458z" />
                </svg>
                <div className="flex flex-col items-start text-left">
                  <span className="text-xs">GET IT ON</span>
                  <span className="text-sm font-semibold">Google Play</span>
                </div>
                {/* <p className="uppercase proxonFont cursor-pointer px-4 text-[16px] sm:text-[16px] md:text-lg lg:text-lg">
                  JOIN ANDROID TESTING
                </p> */}
              </button>
            </div>
          </div>

          <div>
            <div className="grid lg:grid-cols-2 md:grid-cols-2 grid-cols-1 ">
              <FadeImageSwap />

              <div className="flex md:hidden justify-center items-center h-full">
                <Image
                  src={phoenix}
                  alt="phoenix"
                  quality={100}
                  width={1000}
                  height={400}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-24 left-[50%]">
          <div className="mouse">
            <div className="roll"></div>
            <div className="rollshadow"></div>
          </div>
        </div>

        <div className="divider absolute justify-center bottom-20"></div>
      </div>
    </>
  );
};

export default HomeIndex;
