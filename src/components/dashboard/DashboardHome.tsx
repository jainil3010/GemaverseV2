import React, { useEffect, useState } from "react";
import DashboardDailyChallenge from "./DashboardDailyChallenge";
import DashboardCommunityChallenge from "./DashboardCommunityChallenge";
import { Modal, ModalBody, ModalContent, ModalOverlay } from "@chakra-ui/react";
import Image from "next/image";
import closeBtn from "../../assets/tipsModalCross.svg";
import modalTop from "../../assets/modalTop.svg";
import { useRouter, NextRouter } from "next/router";
import { useSelector } from "react-redux";
import { AppState } from "../../utils/store";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { apiFetch, apiFetchVoid } from "@/lib/api";
import Link from "next/link";
import { Brain, BarChart3 } from "lucide-react";

const DashboardHome: React.FC = () => {
  const router: NextRouter = useRouter();
  const userId = useSelector((state: AppState) => state.auth.userId);
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
  const [userData, setUserData] = useState<any>();
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [subscription, setSubscription] = useState<PushSubscription | null>(null);

  const shouldShowWelcomeModal = (userData: any): boolean => {
    if (userData?.premium) {
      return false;
    }

    const lastShownDate = localStorage.getItem("welcomeModalLastShown");

    if (!lastShownDate) {
      return true;
    }

    const lastShown = new Date(lastShownDate);
    const currentDate = new Date();

    const prevSunday = new Date(currentDate);
    prevSunday.setDate(currentDate.getDate() - currentDate.getDay());
    prevSunday.setHours(0, 0, 0, 0);

    return lastShown < prevSunday;
  };

  function getCookie(name: string): string | undefined {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) {
      const part = parts.pop();
      if (part) {
        return part.split(";").shift();
      }
    }
    return undefined;
  }

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const data = await apiFetch<any>(`/user/getuserdata?uid=${userId}`);
        setUserData(data);

        if (shouldShowWelcomeModal(data)) {
          setShowWelcomeModal(true);
        }
      } catch (error) {
        console.error("Error fetching users data:", error);
      }
    };

    const handleAfterLogin = async () => {
      const referralCode = getCookie("referralCode");

      if (referralCode) {
        try {
          await axios.post(`${API_BASE_URL}/user/update-referral`, {
            referralCode: referralCode,
            userId: userId,
          });

          document.cookie =
            "referralCode=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        } catch (error) {
          console.error("Error updating referral information:", error);
        }
      }
    };
    fetchUserData();
    handleAfterLogin();
  }, [API_BASE_URL, userId]);

  const openNextPage = async () => {
    router.push({
      pathname: "/dashboard/Megaprize",
      query: { Id: userData._id },
    });
  };

  const closeWelcomeModal = () => {
    localStorage.setItem("welcomeModalLastShown", new Date().toISOString());
    setShowWelcomeModal(false);
  };

  const verifyAndRequestNotifications = async () => {
    try {
      if (!('serviceWorker' in navigator)) {
        toast.error("Service Workers are not supported");
        return false;
      }

      if (!('PushManager' in window)) {
        toast.error("Push notifications are not supported");
        return false;
      }

      if (Notification.permission === 'denied') {
        toast.error("Notifications are blocked. Please enable them in your browser settings.");
        return false;
      }

      const registration = await navigator.serviceWorker.ready;
      let subscription = await registration.pushManager.getSubscription();

      if (!subscription) {
        try {
          subscription = await registration.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY
          });
        } catch (error) {
          console.error('Subscription error:', error);
          toast.error("Failed to subscribe to push notifications");
          return false;
        }
      }

      await axios.post(`${API_BASE_URL}/notification/subscribe`, {
        userId,
        subscription: JSON.stringify(subscription)
      });

      return true;
    } catch (error) {
      console.error('Verification error:', error);
      toast.error("Failed to set up notifications");
      return false;
    }
  };

  const handleNotify = async () => {
    const notificationSetup = await verifyAndRequestNotifications();

    if (notificationSetup) {
      await apiFetchVoid(`/user/notifyme?uid=${userId}`, { method: "PUT" });
      toast.success("Notification setup complete!");
    }
  };

  function handleLogIn() {
    window.location.href = `${API_BASE_URL}/auth/riot`;
  }

  return (
    <div>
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

      {/* AI Powered Coaching and Analytics Banner */}
      <div className="px-4 md:px-8 lg:px-16 mb-8">
        <Link href="/dashboard/aistats">
          <div className="max-w-7xl md:mx-16 cursor-pointer group">
            <div className="bg-gradient-to-br from-purple-900/50 to-cyan-900/50 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300 shadow-[0_0_30px_rgba(168,85,247,0.2)] hover:shadow-[0_0_40px_rgba(168,85,247,0.4)]">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500/30 to-cyan-500/30 flex items-center justify-center group-hover:from-purple-500/40 group-hover:to-cyan-500/40 transition-all duration-300">
                    <Brain className="w-8 h-8 text-purple-300" />
                  </div>
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-500/30 to-purple-500/30 flex items-center justify-center group-hover:from-cyan-500/40 group-hover:to-purple-500/40 transition-all duration-300">
                    <BarChart3 className="w-8 h-8 text-cyan-300" />
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 bg-clip-text text-transparent bg-gradient-to-r from-purple-300 via-cyan-300 to-purple-300">
                    AI Powered Coaching & Analytics
                  </h2>
                  <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                    Get personalized tips and comprehensive performance analytics. Our advanced AI engine provides insights and tips to help you improve your gameplay on every match.
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <button className="px-6 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 uppercase text-sm md:text-base">
                    View Stats
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Link>
      </div>

      <DashboardDailyChallenge userdata={userData} setuserData={setUserData} />

      <br />
      <br />
      <DashboardCommunityChallenge
        userdata={userData}
        setuserData={setUserData}
      />

      <br />
      <br />
      <br />
      <br />

      {/* AI Coach Insights Card removed as requested */}

      <Modal isOpen={showWelcomeModal} onClose={closeWelcomeModal}>
        <ModalOverlay />
        <ModalContent>
          <div className="flex justify-center relative -top-[1.34rem]">
            <div className="flex flex-col items-center">
              <Image src={modalTop} alt="Modal Header" quality={100} />
            </div>
          </div>

          <div className="flex w-full justify-end cursor-pointer relative -top-5">
            <Image
              src={closeBtn}
              alt="Close Button"
              quality={100}
              onClick={closeWelcomeModal}
            />
          </div>
          <ModalBody>
            <div className="flex justify-center">
              <div>
                <p className="text-[#EBEBEB] montestratFont text-center uppercase text-lg md:text-2xl tracking-[0.065em]">
                  Welcome to GemaVerse!
                </p>
                <div className="flex justify-center">
                  <p className="purpleDividerModal"></p>
                </div>
                <br />
                <div className="text-white w-[82%] mx-auto">
                  <p className="text-center text-lg">
                    Get started with premium features and unlock exclusive
                    benefits.
                  </p>
                </div>
                <br />
                <div className="flex justify-evenly">
                  <button
                    onClick={closeWelcomeModal}
                    className="dashBoardHeroBtn text-white h-10"
                  >
                    Maybe Later
                  </button>
                  <button
                    onClick={() => {
                      closeWelcomeModal();
                      router.push("/dashboard/Premium");
                    }}
                    className="dashBoardHeroBtn text-white h-10"
                  >
                    Explore Premium
                  </button>
                </div>
              </div>
            </div>
          </ModalBody>
        </ModalContent>
      </Modal>
    </div>
  );
};

export default DashboardHome;
