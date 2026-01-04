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
    <div className="relative min-h-screen">
      {/* Animated Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="orb-purple top-20 left-10 opacity-40" />
        <div className="orb-cyan bottom-40 right-20 opacity-30" />
        <div className="orb-purple bottom-20 left-1/3 opacity-25" style={{ width: '16rem', height: '16rem' }} />
      </div>

      {/* Main Content */}
      <div className="relative z-10">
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
              <div className="glass-card p-6 md:p-8 hover:border-purple-400/50 transition-all duration-300 hover:shadow-[0_0_40px_rgba(168,85,247,0.3)]">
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
                    <h2 className="text-2xl md:text-3xl font-bold mb-2 gradient-text">
                      AI Powered Coaching & Analytics
                    </h2>
                    <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                      Get personalized tips and comprehensive performance analytics. Our advanced AI engine provides insights and tips to help you improve your gameplay on every match.
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <button className="btn-modern-primary text-sm">
                      View Stats
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </div>

        <DashboardDailyChallenge userdata={userData} setuserData={setUserData} />

        <div className="h-12" />

        <DashboardCommunityChallenge
          userdata={userData}
          setuserData={setUserData}
        />

        <div className="h-24" />

        {/* Welcome Modal */}
        <Modal isOpen={showWelcomeModal} onClose={closeWelcomeModal}>
          <ModalOverlay className="backdrop-blur-sm" />
          <ModalContent className="modal-modern mx-4">
            <div className="flex justify-center relative -top-[1.34rem]">
              <div className="flex flex-col items-center">
                <Image src={modalTop} alt="Modal Header" quality={100} />
              </div>
            </div>

            <div className="flex w-full justify-end cursor-pointer relative -top-5 pr-4">
              <div
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                onClick={closeWelcomeModal}
              >
                <Image
                  src={closeBtn}
                  alt="Close Button"
                  quality={100}
                  className="w-5 h-5"
                />
              </div>
            </div>
            <ModalBody className="pb-8">
              <div className="text-center">
                <h2 className="gradient-text text-2xl md:text-3xl font-bold mb-2 tracking-wide">
                  Welcome to GemaVerse!
                </h2>
                <div className="flex justify-center mb-6">
                  <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full" />
                </div>
                <p className="text-gray-300 text-base mb-8">
                  Get started with premium features and unlock exclusive
                  benefits.
                </p>
                <div className="flex justify-center gap-4">
                  <button
                    onClick={closeWelcomeModal}
                    className="btn-modern-secondary px-6"
                  >
                    Maybe Later
                  </button>
                  <button
                    onClick={() => {
                      closeWelcomeModal();
                      router.push("/dashboard/Premium");
                    }}
                    className="btn-modern-primary px-6"
                  >
                    Explore Premium
                  </button>
                </div>
              </div>
            </ModalBody>
          </ModalContent>
        </Modal>
      </div>
    </div>
  );
};

export default DashboardHome;
