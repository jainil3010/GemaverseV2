import React, { useEffect, useState } from "react";
import coins from "../../assets/solochallengeCoin.svg";
import avatar from "../../assets/soloChallengeAvatar2.png";
import Image from "next/image";
import pinktri from "./../../assets/homePinkTri.svg";
import win from "./../../assets/weapon1.jpg";
import browwnTri from "./../../assets/homeBrownTri.svg";
import { Modal, ModalOverlay, ModalContent, ModalBody } from "@chakra-ui/react";
import closeBtn from "../../assets/tipsModalCross.svg";
import modalTop from "../../assets/modalTop.svg";
import Countdown from "react-countdown";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

interface DashboardDailyChallengeProps {
  userdata: any;
  setuserData: React.Dispatch<React.SetStateAction<any>>;
}
interface ValorantUserData {
  name: string;
  account_level: number;
  region: string;
  tag: string;
  puuid: string;
  // Other properties...
}

const DashboardDailyChallenge: React.FC<DashboardDailyChallengeProps> = ({
  userdata,
  setuserData,
}) => {
  const [challenges, setchallenges] = useState([
    {
      _id: "1",
      Title: "Title",
      difficulty: "",
      Token: "token",
      isActive: false,
      Image: avatar,
    },
  ]);
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
  const [newDate, setnewDate] = useState([{ newDate: "1010101010" }]);
  const [isLoading, setIsLoading] = useState(false);
  const [authModel, setAuthModel] = useState(false);
  const [userName, setUserName] = useState("");
  const [Tag, setTag] = useState("");
  const [authVerifyModel, setAuthVerifyModel] = useState(false);
  const [ValorantUserData, setValorantUserData] = useState<
    ValorantUserData | undefined
  >();
  const [clickid, setclickid] = useState<string>("id");
  const [errorMessage, setErrorMessage] = useState('');

  const fetchChallenges = async () => {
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
  };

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
            setIsLoading(false);
          })
          .catch((error) => {
            console.error("Error updating button text:", error);
            setIsLoading(false);
          });
      } else {
        console.log("complete your Running challenge");
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Error sending PUT request:", error);
    }
  };

  useEffect(() => {
    fetchChallenges();
  }, []);

  if (!userdata) {
    return null;
  }

  const openAuthModel = (id: string) => {
    setclickid(id);
    setAuthModel(true);
  };

  const closeAuthModel = () => {
    setAuthModel(false);
  };

  const fetchUserValorantData = async () => {
    try {
      const response = await fetch(
        `https://api.henrikdev.xyz/valorant/v1/account/${encodeURIComponent(
          userName
        )}/${encodeURIComponent(Tag)}`
      );
      const data = await response.json();
      if (data.status === 200) {
        setValorantUserData(data.data);
        setAuthModel(false);
        setAuthVerifyModel(true);
      } else if (data.status === 404){
        // console.log("Error"); //Toast
        toast.error("Username or tag not found. Please verify and try again.", {
          position: "top-right"
      });
      }
      else {
        toast.error("Invalid. Please try again.", {
            position: "top-right"
        });
    }
    } catch (error) {
      console.log(error, "Error fetching User Valorant Data");
      toast.error("Error fetching User Valorant Data", {
        position: "top-center"
    });
       setIsLoading(false);
    }
  };

  const closeAuthVerifyModel = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/user/putuserdata?email=${encodeURIComponent(
          userdata.email
        )}&game=Valorant&puuid=${ValorantUserData?.puuid}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(ValorantUserData),
        }
      );
      if (response.ok) {
        handleActivateClick(clickid);
      } else {
        console.error(
          "PUT request failed:",
          response.status,
          response.statusText
        );
      }
    } catch (error) {
      console.error("Error sending PUT request:", error);
    } finally {
      setAuthVerifyModel(false);
    }
  };

  const closeUnauthVerifyModel = () => {
    setAuthVerifyModel(false);
    setAuthModel(true);
  };

  const handleOngoingClick = (id: String) => {};
  const newTag = (Tag: string): string => Tag.replace("#", "");

  const valorantAuth = () => {
    if (!userName.trim() || !Tag.trim()) {
      toast.error("Username and Tag must be filled out.", {
          position: "top-right"
      });
      return;
  }
    setTag(newTag(Tag));
    fetchUserValorantData();
  };

  return (
    <div className="">
       <ToastContainer />
      <div className="flex flex-wrap justify-between mx-auto w80percent mb-6 md:mb-2">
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
                      className={`${
                        item?.difficulty === "medium"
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
                              <button
                                className="text-white dashBoardHeroBtn uppercase h-9 w-28"
                                onClick={() => handleOngoingClick(item._id)}
                              >
                                {isLoading ? "Loading..." : "Ongoing"}
                              </button>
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
                      {/* <div className="gradient bg-red-500 w-4 h-4 relative top-3 rounded-full blur-md"></div>*/}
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
                alt=""
                quality={100}
                onClick={closeAuthModel}
              />
            </div>
            <ModalBody>
              <div className="flex justify-center">
                <div>
                  <p className="text-[#EBEBEB] montestratFont text-center uppercase text-lg md:text-2xl whitespace-nowrap tracking-[0.065em]">
                    AUTHENTICATE WITH RIOT ID
                  </p>
                  <div className="flex justify-center">
                    <p className="purpleDividerModal"></p>
                  </div>
                  <br />
                  <br />
                  <div className=" text-white w-[82%] mx-auto">
                    <div className="flex justify-between w-[60%]">
                      <p className=" uppercase text-lg tracking-[0.17em]">
                        USERNAME
                      </p>
                    </div>
                    <input
                      type="text"
                      className="md:w-[60%] w-[85%] bg-transparent border-0 outline-none placeholder-[#4E4E4E]  border-b-2 pb-2"
                      placeholder="GEMAVERSE"
                      value={userName}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setUserName(e.target.value)
                      }
                    />
                    <br />
                    <br />
                    <div className="flex justify-between w-[60%]">
                      <p className=" uppercase text-lg tracking-[0.17em]">
                        TAG
                      </p>
                    </div>
                    <input
                      type="text"
                      className="md:w-[60%] w-[85%] bg-transparent border-0 outline-none placeholder-[#4E4E4E]  border-b-2 pb-2"
                      placeholder="#GAME"
                      value={Tag}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setTag(e.target.value)
                      }
                    />
                  </div>

                  <br />
                  <br />
                  <div className="flex justify-center">
                  <button
                        onClick={valorantAuth}
                        className="dashBoardHeroBtn text-white h-10"
                        disabled={isLoading}
                    >
                        AUTHENTICATE
                    </button>
                  </div>
                  <br />
                </div>
              </div>
            </ModalBody>
          </ModalContent>
        </Modal>
      </div>

      <div className="relative top-16">
        <Modal isOpen={authVerifyModel} onClose={closeAuthVerifyModel}>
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
                alt=""
                quality={100}
                onClick={closeAuthVerifyModel}
              />
            </div>
            <ModalBody>
              <div className="flex justify-center">
                <div>
                  <p className="text-[#EBEBEB] montestratFont text-center uppercase text-lg md:text-2xl tracking-[0.065em]">
                    VERIFY YOUR VALORANT ACCOUNT
                  </p>
                  <div className="flex justify-center">
                    <p className="purpleDividerModal"></p>
                  </div>
                  <br />
                  <br />
                  <div className=" text-white w-[82%] mx-auto">
                    <div className="flex">
                      <p className=" text-lg greenText tracking-[0.17em]">
                        UserName:-
                      </p>
                      <p className=" text-lg tracking-[0.17em]">
                        {ValorantUserData?.name}
                      </p>
                    </div>
                    <br />
                    <div className="flex ">
                      <p className=" text-lg greenText tracking-[0.17em]">
                        Tag:-
                      </p>
                      <p className=" text-lg tracking-[0.17em]">
                        {ValorantUserData?.tag}
                      </p>
                    </div>
                    <br />
                    <div className="flex w-[60%]">
                      <p className=" text-lg greenText tracking-[0.17em]">
                        Account Level:-
                      </p>
                      <p className="text-lg tracking-[0.17em]">
                        {ValorantUserData?.account_level}
                      </p>
                    </div>
                    <br />
                    <div className="flex w-[60%]">
                      <p className=" text-lg greenText tracking-[0.17em]">
                        Region:-
                      </p>
                      <p className="text-lg tracking-[0.17em]">
                        {ValorantUserData?.region}
                      </p>
                    </div>
                  </div>

                  <br />
                  <br />
                  <div className="flex justify-evenly">
                    <button
                      onClick={closeUnauthVerifyModel}
                      className="dashBoardHeroBtn text-white h-10"
                    >
                      NO, That&apos;s not mine
                    </button>
                    <button
                      onClick={closeAuthVerifyModel}
                      className="dashBoardHeroBtn text-white h-10"
                    >
                      YES, That&apos;s mine
                    </button>
                  </div>
                  <br />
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
