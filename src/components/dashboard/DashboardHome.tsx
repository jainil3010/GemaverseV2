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
import { Brain, BarChart3, Clock, Target, ArrowRight, RefreshCw, TrendingUp, Zap, Award, Timer } from "lucide-react";
import { motion } from "framer-motion";
import BattlePassView from "../battlepass/BattlePassView";
import QuestPanel from "../quests/QuestPanel";
import StreakLoginPopup from "../streak/StreakLoginPopup";

const DashboardHome: React.FC = () => {
  const router: NextRouter = useRouter();
  const userId = useSelector((state: AppState) => state.auth.userId);
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
  const [userData, setUserData] = useState<any>();
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [subscription, setSubscription] = useState<PushSubscription | null>(null);
  const [tierProgress, setTierProgress] = useState<any>(null);
  const [quickStats, setQuickStats] = useState<any>(null);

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

        // Fetch battle pass progress
        try {
          const progress = await apiFetch<any>(`/battlepass/tier-progress?uid=${userId}`);
          setTierProgress(progress);
        } catch (error) {
          console.error("Error fetching battle pass progress:", error);
        }

        // Fetch quick stats
        try {
          const stats = await apiFetch<any>(`/user/getuserstats?uid=${userId}`);
          setQuickStats(stats);
        } catch (error) {
          console.error("Error fetching quick stats:", error);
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

        {/* Battle Pass Section */}
        {tierProgress && (() => {
          const seasonEndDate = tierProgress.seasonEndDate ? new Date(tierProgress.seasonEndDate) : new Date(Date.now() + 60 * 24 * 60 * 60 * 1000);
          const daysLeft = Math.max(0, Math.ceil((seasonEndDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24)));
          
          return (
            <div className="px-4 md:px-8 lg:px-16 mb-6">
              <div className="max-w-7xl md:mx-16">
                <div 
                  onClick={() => router.push("/dashboard/battlepass")}
                  className="relative bg-gradient-to-br from-[#1E40AF]/10 via-[#0F1419] to-[#FF4655]/10 border border-white/20 rounded-2xl p-6 backdrop-blur-md shadow-[0_8px_32px_0_rgba(30,64,175,0.15)] hover:border-[#1E40AF]/40 transition-all duration-300 cursor-pointer group"
                >
                    {/* Timer - Top Right */}
                    <div className="absolute top-4 right-4 flex items-center gap-2 bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
                      <Timer className="w-4 h-4 text-[#FFD700]" />
                      <span className="text-sm font-semibold text-white">{daysLeft} days left</span>
                    </div>

                    <div className="flex items-start justify-between mb-4 pr-32">
                      <div>
                        <h3 className="text-2xl font-bold text-white">Battle Pass</h3>
                        <p className="text-sm text-gray-400 mt-1">
                          <span className="text-white font-semibold">Session 1:</span> Ascent
                        </p>
                      </div>
                    </div>
                    <div className="flex items-end gap-6 mb-4">
                      <div>
                        <p className="text-5xl font-bold text-white leading-none">
                          Tier {tierProgress.tier} <span className="text-gray-500 text-3xl">/ 100</span>
                        </p>
                      </div>
                      <div className="flex-1 flex items-center gap-4">
                        <div className="flex-1">
                          <div className="bg-white/10 rounded-full h-3 overflow-hidden mb-2 relative shadow-lg">
                            {/* Animated Progress Fill */}
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${tierProgress.progressPercentage}%` }}
                              transition={{ 
                                duration: 1.2,
                                ease: [0.43, 0.13, 0.23, 0.96],
                                delay: 0.2
                              }}
                              className="relative h-full rounded-full overflow-hidden"
                            >
                              {/* Gradient Background */}
                              <div className="absolute inset-0 bg-gradient-to-r from-[#1E40AF] via-[#3B82F6] to-[#FF4655] rounded-full" />
                              
                              {/* Glow Effect */}
                              <motion.div
                                animate={{
                                  opacity: [0.5, 1, 0.5],
                                  boxShadow: [
                                    '0 0 10px rgba(30, 64, 175, 0.5)',
                                    '0 0 20px rgba(255, 70, 85, 0.8)',
                                    '0 0 10px rgba(30, 64, 175, 0.5)'
                                  ]
                                }}
                                transition={{
                                  duration: 2,
                                  repeat: Infinity,
                                  ease: 'easeInOut'
                                }}
                                className="absolute inset-0 rounded-full"
                                style={{
                                  boxShadow: '0 0 15px rgba(30, 64, 175, 0.6), 0 0 25px rgba(255, 70, 85, 0.4)'
                                }}
                              />
                            </motion.div>
                            
                            {/* Shine Effect - Only after animation completes */}
                            {tierProgress.progressPercentage > 0 && (
                              <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ 
                                  opacity: [0, 1, 1, 0],
                                  x: ['-30%', `${tierProgress.progressPercentage + 30}%`]
                                }}
                                transition={{
                                  duration: 2.5,
                                  repeat: Infinity,
                                  repeatDelay: 1,
                                  ease: 'linear',
                                  delay: 1.4 // Wait for progress bar animation to complete
                                }}
                                className="absolute top-0 left-0 h-full w-1/3 pointer-events-none z-10"
                                style={{
                                  background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.6), transparent)',
                                  filter: 'blur(8px)',
                                  clipPath: `inset(0 ${100 - tierProgress.progressPercentage}% 0 0)`
                                }}
                              />
                            )}
                          </div>
                          <motion.div 
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="flex items-center justify-between text-sm"
                          >
                            <span className="text-gray-400">
                              {tierProgress.xpInCurrentTier} / {tierProgress.xpNeededForNextTier} XP
                            </span>
                            <span className="text-gray-500">
                              ~{Math.ceil((tierProgress.xpNeededForNextTier - tierProgress.xpInCurrentTier) / 1000)} games to next tier
                            </span>
                          </motion.div>
                        </div>
                        {/* Arrow at the end */}
                        <div className="flex-shrink-0">
                          <ArrowRight className="w-6 h-6 text-white group-hover:text-[#1E40AF] group-hover:translate-x-1 transition-all duration-300" />
                        </div>
                      </div>
                    </div>
                  </div>
              </div>
            </div>
          );
        })()}


        {/* Quests and Focus Goal */}
        <div className="px-4 md:px-8 lg:px-16 mb-8">
          <div className="max-w-7xl md:mx-16">
            <QuestPanel />
          </div>
        </div>

        {/* Quick Stats Section */}
        <div className="px-4 md:px-8 lg:px-16 mb-8">
          <div className="max-w-7xl md:mx-16">
            <h3 className="text-2xl font-bold text-white mb-6">Quick Stats</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Rank Card */}
              <div className="bg-gradient-to-br from-[#1E40AF]/10 via-[#0F1419] to-[#FF4655]/10 border border-white/20 rounded-xl p-6 backdrop-blur-md shadow-[0_4px_16px_0_rgba(30,64,175,0.1)]">
                <p className="text-gray-400 text-sm mb-2">Rank</p>
                <p className="text-3xl font-bold text-white mb-1">
                  {userData?.valorant_card?.currentRank || userData?.valorant_card?.tier || "Unranked"}
                </p>
                <p className="text-gray-500 text-sm">
                  {userData?.valorant_card?.rankRating || userData?.valorant_card?.rankedRating || 0}/100 RR
                </p>
              </div>

              {/* Win Rate Card */}
              <div className="bg-gradient-to-br from-[#1E40AF]/10 via-[#0F1419] to-[#FF4655]/10 border border-white/20 rounded-xl p-6 backdrop-blur-md shadow-[0_4px_16px_0_rgba(30,64,175,0.1)]">
                <p className="text-gray-400 text-sm mb-2">Win Rate</p>
                <div className="flex items-baseline gap-2 mb-1">
                  <p className="text-3xl font-bold text-white">
                    {quickStats && quickStats.matches > 0 
                      ? Math.round((quickStats.win / quickStats.matches) * 100) 
                      : 0}%
                  </p>
                  {quickStats && quickStats.matches > 0 && (quickStats.win / quickStats.matches) > 0.5 && (
                    <div className="flex items-center gap-1 text-green-400 text-sm">
                      <TrendingUp className="w-4 h-4" />
                      <span>+6%</span>
                    </div>
                  )}
                </div>
                <p className="text-gray-500 text-sm">
                  {quickStats?.win || 0}W / {quickStats?.loss || 0}L
                </p>
              </div>

              {/* K/D Card */}
              <div className="bg-gradient-to-br from-[#1E40AF]/10 via-[#0F1419] to-[#FF4655]/10 border border-white/20 rounded-xl p-6 backdrop-blur-md shadow-[0_4px_16px_0_rgba(30,64,175,0.1)]">
                <p className="text-gray-400 text-sm mb-2">K/D</p>
                <div className="flex items-baseline gap-2 mb-1">
                  <p className="text-3xl font-bold text-white">
                    {quickStats?.kdRatio ? quickStats.kdRatio.toFixed(2) : "0.00"}
                  </p>
                  {quickStats && quickStats.kdRatio > 1 && (
                    <div className="flex items-center gap-1 text-green-400 text-sm">
                      <TrendingUp className="w-4 h-4" />
                      <span>+0.08</span>
                    </div>
                  )}
                </div>
                <p className="text-gray-500 text-sm">
                  {quickStats?.kills ? quickStats.kills.toFixed(1) : "0"}K / {quickStats?.deaths ? quickStats.deaths.toFixed(1) : "0"}D
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Unlock Premium Banner */}
        {!userData?.premium && (
          <div className="px-4 md:px-8 lg:px-16 mb-8">
            <div className="max-w-7xl md:mx-16">
              <div 
                onClick={() => router.push("/dashboard/Premium")}
                className="bg-gradient-to-r from-[#FFD700]/20 to-[#FFD700]/10 border border-[#FFD700]/30 rounded-xl p-6 cursor-pointer hover:border-[#FFD700]/50 transition-all backdrop-blur-sm"
              >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-[#FFD700]/20 flex items-center justify-center">
                        <Zap className="w-6 h-6 text-[#FFD700]" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white mb-1">Unlock Premium</h3>
                        <p className="text-gray-300 text-sm">
                          1.5x XP, 5 daily quests, exclusive rewards
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-6 h-6 text-[#FFD700]" />
                  </div>
                </div>
              </div>
            </div>
        )}

        {/* AI Powered Coaching and Analytics Banner */}
        {/* <div className="px-4 md:px-8 lg:px-16 mb-8">
          <Link href="/dashboard/aistats">
            <div className="max-w-7xl md:mx-16 cursor-pointer group">
              <div className="glass-card p-6 md:p-8 hover:border-[#1E40AF]/50 transition-all duration-300 hover:shadow-[0_0_40px_rgba(30,64,175,0.3)]">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#1E40AF]/30 to-[#FF4655]/30 flex items-center justify-center group-hover:from-[#1E40AF]/40 group-hover:to-[#FF4655]/40 transition-all duration-300">
                      <Brain className="w-8 h-8 text-[#1E40AF]" />
                    </div>
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#FF4655]/30 to-[#1E40AF]/30 flex items-center justify-center group-hover:from-[#FF4655]/40 group-hover:to-[#1E40AF]/40 transition-all duration-300">
                      <BarChart3 className="w-8 h-8 text-[#FF4655]" />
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
        </div> */}

        {/* Daily and Community Challenges Hidden */}
        {/* <DashboardDailyChallenge userdata={userData} setuserData={setUserData} />

        <div className="h-12" />

        <DashboardCommunityChallenge
          userdata={userData}
          setuserData={setUserData}
        /> */}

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
                  Welcome to ClutchPass!
                </h2>
                <div className="flex justify-center mb-6">
                  <div className="w-24 h-1 bg-gradient-to-r from-[#1E40AF] to-[#FF4655] rounded-full" />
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
        <StreakLoginPopup />
      </div>
    </div>
  );
};

export default DashboardHome;
