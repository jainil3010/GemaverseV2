import React ,{ useEffect } from "react";
import Image from "next/image";
import phoenix from "../../assets/Phoenix_artwork.png";
import FadeImageSwap from "../utils/FadeImageSwap";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AppState } from "@/utils/store";
import { useSelector } from "react-redux";
import { useRouter } from "next/router";

const HomeIndex = () => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
  const userId = useSelector((state: AppState) => state.auth.userId);
  const router = useRouter();

  function setCookie(name: string, value: any, days: number) {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = name + "=" + value + "; expires=" + expires + "; path=/";
  }

  async function handleLogin() {
    const urlParams = new URLSearchParams(window.location.search);
    const ref = urlParams.get("ref");
    if (ref) {
      setCookie("referralCode", ref, 1);

      window.location.href = `${API_BASE_URL}/auth/google`;
    } else {
      window.location.href = `${API_BASE_URL}/auth/google`;
    }
  }

  // Referral logic for signup or dashboard
  useEffect(() => {
    const { referralCode } = router.query;

    if (userId) {
      // If the user is logged in, redirect to the dashboard
      router.push("/dashboard");
    } else if (referralCode) {
      // If there's a referral code and the user is not logged in, store it temporarily
      localStorage.setItem("referralCode", referralCode as string);
    }
  }, [router, userId]);


  function handleAndroid() {
    toast.info(
      "Beta Testing is at Capacity! Sign up with your email, and we'll notify you once a spot becomes available."
    );
  }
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
                className="homePageButton flex items-center w-full md:w-auto md:gap-4 mr-0 md:mr-5 relative z-10 justify-center md:justify-end"
                onClick={handleAndroid}
              >
                <p className="uppercase proxonFont cursor-pointer px-4 text-[16px] sm:text-[16px] md:text-lg lg:text-lg">
                  JOIN ANDROID TESTING
                </p>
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
