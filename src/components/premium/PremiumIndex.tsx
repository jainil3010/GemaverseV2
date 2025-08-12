import React, { useCallback, useEffect, useState } from "react";
import tick from "../../assets//premiumTick.svg";
import Image from "next/image";
import { analytics } from "@/utils/firebase";
import { logEvent } from "firebase/analytics";
import { useSelector } from "react-redux";
import { AppState } from "@/utils/store";

// Razorpay is declared globally in `types/global.d.ts`

const PremiumIndex = () => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
  const userId = useSelector((state: AppState) => state.auth.userId);
  const [userData, setUserData] = useState<any>();
  const [isLoading, setIsLoading] = useState(false);

  const loadRazorpay = useCallback(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const fetchUserData = useCallback(async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/user/getuserdata?uid=${userId}`
      );
      if (response.ok) {
        const data = await response.json();
        setUserData(data);
      } else {
        // eslint-disable-next-line no-console
        console.error("Error fetching users data:", response.status);
      }
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error("Error fetching users data:", error);
    }
  }, [API_BASE_URL, userId]);

  useEffect(() => {
    fetchUserData();
    loadRazorpay();
  }, [fetchUserData, loadRazorpay]);

  const handlePayment = useCallback(async () => {
    setIsLoading(true);
    if (process.env.NEXT_PUBLIC_IS_PRODUCTION === "true" && analytics) {
      logEvent(analytics, "select_item", { page_title: "Premium click" });
    }
    try {
      const response = await fetch(
        `${API_BASE_URL}/payment/subscription?uid=${userId}`,
        { method: "PUT" }
      );
      const data = await response.json();
      if (data.success) {
        const options = {
          key_id:
            process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ??
            "rzp_live_R0KM9N3eDad0lW",
          key:
            process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ??
            "rzp_live_R0KM9N3eDad0lW",
          subscription_id: data.subscription.id,
          name: "Gemaverse",
          description:
            "Unlock the full potential of Gamaverse with our exclusive subscription plan. Designed to help gamers cultivate healthier habits, this plan provides access to premium challenges.",
          image: "https://gemaverse-assets.s3.ap-south-1.amazonaws.com/LOGO+Gemaverse+Without+BG.png",
          handler: async function (response: any) {
            const verifyResponse = await fetch(
              `${API_BASE_URL}/payment/verify-payment?uid=${userId}`,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(response),
              }
            );

            const verification = await verifyResponse.json();

            if (verification.status === "success") {
              alert("Payment verified successfully");
            } else {
              alert("Payment verification failed");
            }
          },
        };

        const rzp = new window.Razorpay(options);

        rzp.open();
        setIsLoading(false);
      } else {
        // eslint-disable-next-line no-console
        console.log("Error");
      }
    } catch (error) {
      // eslint-disable-next-line no-console
      console.log(error, "Error in payment");
    } finally {
      setIsLoading(false);
    }
  }, [API_BASE_URL, userId]);

  return (
    <div>
      {isLoading && (
        <div className="loading-overlay fixed inset-0 z-50 flex justify-center items-center bg-black bg-opacity-50">
          <div className="loading-spinner animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
        </div>
      )}
      <div className="ml-[20px] mr-[20px] flex relative -left-1 md:-left-0  justify-evenly items-center gap-[7.5rem] lg:gap-0 mb-12 lg:mt-16 lg:mt-0 lg:mb-0 flex-wrap-reverse">
        {/* box 1 */}
        <div className="relative bg-transparent w-[26rem] h-[37rem] mb-16 md:mb-8 lg:mb-0 ">
          <div className="w-[90%] h-[8%] bg-[#0B111F] premiumBox3 absolute top-2 right-[8%] "></div>
          <p className="  text-xl text-[#A3C7D7] text-center w-[93%] top-5 tracking-widest relative ">
            FREE
          </p>
          {/* start shape code  */}
          <div className=" h-[100%] w-[100%] bg-[#43E5F1] border-[#43E5F1]   sm:border-1 border-[1px]  premiumBox firsBox ">
            <div className="h-[100%] w-[100%] bg-[#000000] opacity-[99] premiumBox2 flex-col gap-7 md:pt-16 pt-24 flex justify-center  items-center text-white ">
              <div className="flex gap-7 items-center w-full px-5">
                <Image src={tick} alt="" quality={100} />
                <p className="text-white capitalize text-left flex-1">
                  +0 Monthly Token
                </p>
              </div>

              <div className="flex gap-7 items-center w-full px-5">
                <Image src={tick} alt="" quality={100} />
                <p className="text-white capitalize text-left flex-1">
                  Normal Game Earning Token
                </p>
              </div>

              <div className="flex gap-7 items-center w-full px-5">
                <Image src={tick} alt="" quality={100} />
                <p className="text-white capitalize text-left flex-1">
                  Normal Items on Marketplace
                </p>
              </div>

              <div className="flex gap-7 items-center w-full px-5">
                <Image src={tick} alt="" quality={100} />
                <p className="text-white capitalize text-left flex-1">
                  No Discount on Marketplace
                </p>
              </div>

              <br />
            </div>
          </div>
        </div>

        {/* divider */}
        <div className="premiumDivider hidden lg:block"></div>

        {/* box 2  */}

        <div className="relative  bg-transparent w-[26rem] h-[37rem] ">
          <div className="w-[90%] h-[8%] bg-[#FFC700] premiumBox3 absolute top-2 right-[8%] "></div>
          <p className=" text-xl text-[#ffffff] font-bold text-center w-[93%] top-5 tracking-widest relative ">
            PREMIUM
          </p>

          <div className=" h-[100%] w-[100%] bg-[#FFC700] border-[#FFC700] sm:border-1 border-[1px] premiumBox secBox">
            <div className="h-[100%] w-[100%] bg-[#000000] opacity-[99] premiumBox2 flex-col gap-7 md:pt-16 pt-24 pl-5 pr-5 flex justify-center items-center text-white">
              <div className="flex gap-7 items-center w-full px-5">
                <Image src={tick} alt="" quality={100} />
                <p className="text-white capitalize text-left flex-1">
                  Exclusive Badge and Profile Frame
                </p>
              </div>

              <div className="flex gap-7 items-center w-full px-5">
                <Image src={tick} alt="" quality={100} />
                <p className="text-white capitalize text-left flex-1">
                  Priority Support from admins and community managers
                </p>
              </div>

              <div className="flex gap-7 items-center w-full px-5">
                <Image src={tick} alt="" quality={100} />
                <p className="text-white capitalize text-left flex-1">
                  +50 Monthly Token
                </p>
              </div>

              <div className="flex gap-7 items-center w-full px-5">
                <Image src={tick} alt="" quality={100} />
                <p className="text-white capitalize text-left flex-1">
                  Premium Items on Marketplace
                </p>
              </div>

              <div className="flex gap-7 items-center w-full px-5">
                <Image src={tick} alt="" quality={100} />
                <p className="text-white capitalize text-left flex-1">
                  Discount on Marketplace
                </p>
              </div>

              <div className="flex gap-7 items-center w-full px-5">
                <Image src={tick} alt="" quality={100} />
                <p className="text-white capitalize text-left flex-1">
                  Premium Challenges
                </p>
              </div>

              <div className="flex gap-7 items-center w-full px-5">
                <Image src={tick} alt="" quality={100} />
                <p className="text-white capitalize text-left flex-1">
                  Create Tournament
                </p>
              </div>

              <br />
              <div>
                {!userData?.premium ? (
                  <button
                    className="text-white dashBoardHeroBtn h-16 w-fit"
                    onClick={() => handlePayment()}
                    disabled={isLoading}
                  >
                    <p>Pay <span className="line-through">199</span> 99 INR/Month</p>
                  </button>
                ) : (
                  <button className="text-white dashBoardHeroBtn h-11 whitespace-nowrap">
                    Current Plan
                  </button>
                )}
              </div>

              <br />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PremiumIndex;