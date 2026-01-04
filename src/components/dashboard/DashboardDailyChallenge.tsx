import React, { useEffect, useState, useCallback } from "react";
import coins from "../../assets/solochallengeCoin.svg";
import avatar from "../../assets/soloChallengeAvatar2.png";
import Image from "next/image";
import { Modal, ModalOverlay, ModalContent, ModalBody } from "@chakra-ui/react";
import closeBtn from "../../assets/tipsModalCross.svg";
import modalTop from "../../assets/modalTop.svg";
import Countdown from "react-countdown";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import riotId from "../../assets/riotDashboardLogin.svg";
import { StaticImageData } from "next/image";
import { Clock, Zap } from "lucide-react";

interface DashboardDailyChallengeProps {
  userdata: any;
  setuserData: React.Dispatch<React.SetStateAction<any>>;
}

interface Challenge {
  _id: string;
  Title: string;
  difficulty: string;
  Token: string;
  isActive: boolean;
  Image: StaticImageData;
  Amount: number;
}

const DashboardDailyChallenge: React.FC<DashboardDailyChallengeProps> = ({
  userdata,
  setuserData,
}) => {
  const [challenges, setchallenges] = useState<Challenge[]>([
    {
      _id: "1",
      Title: "Title",
      difficulty: "",
      Token: "token",
      isActive: false,
      Image: avatar,
      Amount: 0,
    },
  ]);
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
  const [newDate, setnewDate] = useState([{ newDate: "1010101010" }]);
  const [isLoading, setIsLoading] = useState(false);
  const [authModel, setAuthModel] = useState(false);

  const fetchChallenges = useCallback(async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/challenge/getValorantChallenges`
      );
      if (response.ok) {
        const data = await response.json();
        setnewDate(data?.filter((item: any) => !item?._id));
        setchallenges(data?.filter((item: any) => item?._id));
      } else {
        console.error("Error fetching challenges:", response.status);
      }
    } catch (error) {
      console.error("Error fetching challenges:", error);
    }
  }, [API_BASE_URL]);

  const handleActivateClick = async (id: string) => {
    try {
      setIsLoading(true);
      if (userdata.ChallengeOngoing === null) {
        await fetch(
          `${API_BASE_URL}/user/activatechallenge?email=${encodeURIComponent(
            userdata.email
          )}&challengeId=${id}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
          }
        )
          .then((response) => response.json())
          .then((data) => {
            setuserData(data);
            toast.success("Challenge activated successfully");
            setIsLoading(false);
          })
          .catch((error) => {
            console.error("Error updating button text:", error);
            setIsLoading(false);
          });
      } else {
        toast.info("Please complete your ongoing challenge");
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Error sending PUT request:", error);
    }
  };

  useEffect(() => {
    fetchChallenges();
  }, [fetchChallenges]);

  if (!userdata) {
    return null;
  }

  const openAuthModel = (id: string) => {
    setAuthModel(true);
  };

  const closeAuthModel = () => {
    setAuthModel(false);
  };

  function handleLogIn() {
    window.location.href = `${API_BASE_URL}/auth/riot`;
  }

  const getDifficultyBadgeClass = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'easy':
        return 'badge-easy';
      case 'medium':
        return 'badge-medium';
      case 'hard':
        return 'badge-hard';
      default:
        return 'badge-modern';
    }
  };

  return (
    <div className="px-4 md:px-8 lg:px-16">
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

      {/* Section Header */}
      <div className="max-w-7xl md:mx-16 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/30 to-cyan-500/30 flex items-center justify-center">
              <Zap className="w-5 h-5 text-purple-300" />
            </div>
            <h2 className="text-lg md:text-xl font-semibold uppercase tracking-wider text-white">
              Daily Solo Challenge
            </h2>
          </div>
          <div className="countdown-modern">
            <Clock className="w-4 h-4" />
            <span className="text-xs text-gray-400">Reset in</span>
            {newDate && (
              <Countdown
                onComplete={() => window.location.reload()}
                date={newDate[0].newDate}
                renderer={({ hours, minutes, seconds }) => (
                  <span className="font-mono">
                    {String(hours).padStart(2, '0')}:{String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                  </span>
                )}
              />
            )}
          </div>
        </div>
        <div className="section-divider-modern mt-4" />
      </div>

      {/* Challenge Cards */}
      <div className="max-w-7xl md:mx-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {challenges?.map((item, index) => {
            const progress = userdata?.Valorant_progress || 0;
            const progressPercent = Math.min((progress / (item?.Amount || 1)) * 100, 100);

            return (
              <div
                key={item?._id}
                className="challenge-card-modern animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Difficulty Badge */}
                <div className={`${getDifficultyBadgeClass(item?.difficulty)} mb-4 inline-block`}>
                  {item?.difficulty}
                </div>

                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    {/* Challenge Title */}
                    <h3 className="text-white font-semibold text-lg mb-4 h-12 line-clamp-2">
                      {item?.Title}
                    </h3>

                    {/* Tokens */}
                    <div className="flex items-center gap-2 mb-4">
                      <Image src={coins} alt="coins" quality={100} className="w-5 h-5" />
                      <span className="text-purple-300 font-semibold">{item?.Token}</span>
                      {userdata?.premium && (
                        <span className="text-xs text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-full">
                          + bonus
                        </span>
                      )}
                    </div>

                    {/* Action Button / Progress */}
                    {userdata ? (
                      !userdata?.valorant_connect ? (
                        <button
                          className="btn-modern-primary w-full text-sm py-2"
                          onClick={() => openAuthModel(item._id)}
                          disabled={isLoading}
                        >
                          {isLoading ? "Loading..." : "Activate"}
                        </button>
                      ) : userdata?.ChallengeCompleted?.includes(item?._id) ? (
                        <div className="flex items-center gap-2 text-green-400 bg-green-500/10 px-4 py-2 rounded-lg justify-center">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span className="font-medium">Completed</span>
                        </div>
                      ) : userdata?.ChallengeOngoing !== item?._id ? (
                        <button
                          className="btn-modern-primary w-full text-sm py-2"
                          onClick={() => handleActivateClick(item._id)}
                          disabled={isLoading}
                        >
                          {isLoading ? "Loading..." : "Activate"}
                        </button>
                      ) : (
                        <div className="space-y-2">
                          <div className="progress-modern">
                            <div
                              className="progress-modern-fill"
                              style={{ width: `${progressPercent}%` }}
                            />
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-gray-400">Progress</span>
                            <span className="text-purple-300 font-medium">
                              {progress}/{item?.Amount} ({Math.round(progressPercent)}%)
                            </span>
                          </div>
                        </div>
                      )
                    ) : (
                      <button
                        disabled
                        className="btn-modern-secondary w-full text-sm py-2 opacity-50"
                      >
                        Loading...
                      </button>
                    )}
                  </div>

                  {/* Character Image */}
                  <div className="relative ml-4 -mt-8 -mr-4">
                    <Image
                      src={item?.Image}
                      alt=""
                      quality={100}
                      width={120}
                      height={150}
                      className="w-28 h-36 object-contain"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Riot Authentication Modal */}
      <Modal isOpen={authModel} onClose={closeAuthModel}>
        <ModalOverlay className="backdrop-blur-sm" />
        <ModalContent className="modal-modern mx-4">
          <div className="flex justify-center relative -top-[1.34rem]">
            <div className="flex flex-col items-center">
              <Image src={modalTop} alt="" quality={100} />
            </div>
          </div>

          <div className="flex w-full justify-end cursor-pointer relative -top-5 pr-4">
            <div
              className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              onClick={closeAuthModel}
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
              <h2 className="gradient-text text-xl md:text-2xl font-bold mb-2 tracking-wide">
                AUTHENTICATE WITH RIOT
              </h2>
              <div className="flex justify-center mb-6">
                <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full" />
              </div>
              <p className="text-gray-300 text-sm md:text-base mb-8 leading-relaxed px-4">
                Connect your Valorant account to participate in exclusive
                challenges and events! By linking your Riot account,
                you&apos;ll gain access to personalized competitions and
                can start climbing the leaderboards.
              </p>

              <button
                onClick={handleLogIn}
                disabled={isLoading}
                className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                AUTHENTICATE WITH RIOT
                <Image
                  src={riotId}
                  alt="Riot Auth Button"
                  className="w-6"
                />
              </button>
            </div>
          </ModalBody>
        </ModalContent>
      </Modal>
    </div>
  );
};

export default DashboardDailyChallenge;
