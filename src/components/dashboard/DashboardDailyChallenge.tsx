import React, { useEffect, useState, useCallback } from "react";
import coins from "../../assets/solochallengeCoin.svg";
import avatar from "../../assets/soloChallengeAvatar2.png";
import Image from "next/image";
import pinktri from "./../../assets/homePinkTri.svg";
import browwnTri from "./../../assets/homeBrownTri.svg";
import { Modal, ModalOverlay, ModalContent, ModalBody } from "@chakra-ui/react";
import closeBtn from "../../assets/tipsModalCross.svg";
import modalTop from "../../assets/modalTop.svg";
import Countdown from "react-countdown";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import riotId from "../../assets/riotDashboardLogin.svg";
import { StaticImageData } from "next/image";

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

  return (
    <div className="">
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
      />      <div className="flex flex-wrap justify-between mx-auto w80percent mb-6 md:mb-2">
        <p className="text-lg font-semibold uppercase montestratFont soloChallengeHeader text-[#BFC6CC]">
          daily solo challenge
        </p>
        <div>
          <span className="text-gray-400 text-sm">Reset in</span>{" "}
          <span className="text-sm text-red-600 font-semibold">
            {newDate && (
              <Countdown
                onComplete={() => window.location.reload()}
                date={newDate[0].newDate}
                renderer={({ hours, minutes, seconds }) => (
                  <div>
                    {hours}: {minutes}: {seconds}
                  </div>
                )}
              />
            )}
          </span>
        </div>
      </div>
      <div className="dashboardDividerLine w80percent mt-3 mb-7 hidden md:block"></div>

      <div>
        <div className="soloChallengesHold relative left-[0.3rem] md:left-0 flex flex-wrap gap-32 justify-center">
          {challenges?.map((item) => {
            return (
              <div key={item?._id}>
                <div className="soloChallengeIndivitualCard overflow-hidden">
                  <div>
                    <div
                      className={`${item?.difficulty === "medium"
                        ? "mediumBg rounded-full w-24 h-6 border-white border text-white uppercase blueTheme flex justify-center items-center text-xs font-semibold mt-4 "
                        : " mt-4 easyBg rounded-full w-24 h-6 border-white border text-white uppercase blueTheme flex justify-center items-center text-xs font-semibold"
                        }`}
                    >
                      {item?.difficulty}
                    </div>

                    <div className="flex gap-0 mt-7">
                      <div className="flex flex-col">
                        <p className="text-white h-12 uppercase text-md">
                          {item?.Title}
                        </p>
                        <div className="flex gap-4 mt-4">
                          <div className="flex flex-col">
                            <p className="greenText text-xs">Tokens</p>
                            <div className="flex items-center gap-2 mt-1">
                              <Image
                                src={coins}
                                alt=""
                                quality={100}
                                className=" "
                              />
                              <p className="text-white text-xs">
                                {item?.Token}
                                {userdata?.premium ? " (+ bonus)" : ""}
                              </p>
                            </div>
                          </div>

                          <div className="challengeDivider mr-3 ml-3"></div>
                          {userdata ? (
                            !userdata?.valorant_connect ? (
                              <button
                                className="text-white dashBoardHeroBtn uppercase h-9 w-28"
                                onClick={() => openAuthModel(item._id)}
                              >
                                {isLoading ? "Loading..." : "Activate"}
                              </button>
                            ) : userdata?.ChallengeCompleted?.includes(
                              item?._id
                            ) ? ( // Check if the challenge is completed
                              <button className="text-white dashBoardHeroBtn uppercase h-9 w-28">
                                Completed
                              </button>
                            ) : userdata?.ChallengeOngoing !== item?._id ? (
                              <button
                                className="text-white dashBoardHeroBtn uppercase h-9 w-28"
                                onClick={() => handleActivateClick(item._id)}
                              >
                                {isLoading ? "Loading..." : "Activate"}
                              </button>
                            ) : (
                              <div className="flex flex-col w-28 mt-2">
                                <div className="w-full h-2.5 rounded-full bg-gray-700 relative overflow-hidden">
                                  <div
                                    className="absolute top-0 left-0 h-full w-full rounded-full bg-gradient-to-r from-[#5C46BF] to-[#A63876]"
                                    style={{
                                      clipPath: `inset(0 ${100 - Math.min(((userdata?.Valorant_progress || 0) / (item?.Amount || 1)) * 100, 100)}% 0 0)`
                                    }}
                                  ></div>
                                </div>
                                <span className="text-white text-xs text-center mt-1">
                                  {userdata?.Valorant_progress || 0}/{item?.Amount} ({Math.round(((userdata?.Valorant_progress || 0) / (item?.Amount || 1)) * 100)}%)
                                </span>
                              </div>
                            )
                          ) : (
                            <button
                              disabled={isLoading}
                              className="text-white dashBoardHeroBtn uppercase h-9 w-28"
                            >
                              Loading...
                            </button>
                          )}
                        </div>
                      </div>
                      <Image
                        src={item?.Image}
                        alt=""
                        quality={100}
                        width={100}
                        height={100}
                        className="relative -top-16 w-40 h-[13rem]"
                      />
                    </div>

                    <div className="flex justify-end items-end blurTriangleHold">
                      {/* <div className="gradient bg-red-500 w-4 h-4 relative top-3 rounded-full blur-md flex justify-end items-end"></div> */}
                      {item.difficulty === "Easy" ? (
                        <Image
                          src={pinktri}
                          alt=""
                          quality={100}
                          className="homeDailyChallengeTri relative top-5 w-7"
                        />
                      ) : (
                        <Image
                          src={browwnTri}
                          alt=""
                          quality={100}
                          className="homeDailyChallengeTri relative top-5 w-7"
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/*  authenticate with riod modal */}

      <div className="relative top-16">
        <Modal isOpen={authModel} onClose={closeAuthModel}>
          <ModalOverlay />
          <ModalContent>
            <div className="flex justify-center relative -top-[1.34rem]">
              <div className="flex flex-col items-center">
                <Image src={modalTop} alt="" quality={100} />
              </div>
            </div>

            <div className="flex w-full justify-end cursor-pointer relative -top-5">
              <Image
                src={closeBtn}
                alt="Close Button"
                quality={100}
                onClick={closeAuthModel}
              />
            </div>
            <ModalBody>
              <div className="flex justify-center">
                <div>
                  <p className="text-[#EBEBEB] montestratFont text-center uppercase text-lg md:text-2xl whitespace-nowrap tracking-[0.065em]">
                    AUTHENTICATE WITH RIOT
                  </p>
                  <div className="flex justify-center">
                    <p className="purpleDividerModal "></p>
                  </div>
                  <div>
                    <p className="text-[#EBEBEB] flex justify-center text-center mt-4 pl-2 pr-2">
                      Connect your Valorant account to participate in exclusive
                      challenges and events! By linking your Riot account,
                      you&apos;ll gain access to personalized competitions and
                      can start climbing the leaderboards. Click
                      &apos;Authenticate with Riot&apos; to begin.
                    </p>
                  </div>
                  <br />

                  <div className="flex justify-center">
                    <button
                      onClick={handleLogIn}
                      className="dashBoardRedBtn text-white h-10"
                      disabled={isLoading}
                    >
                      AUTHENTICATE WITH RIOT
                      <span aria-hidden="true" className="ml-2">
                        <Image
                          onClick={handleLogIn}
                          src={riotId}
                          alt="Riot Auth Button"
                          className="cursor-pointer w-6"
                        />
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </ModalBody>
          </ModalContent>
        </Modal>
      </div>
    </div>
  );
};

export default DashboardDailyChallenge;
