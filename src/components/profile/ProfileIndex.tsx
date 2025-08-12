import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import diamond from "../../assets/profileDiamond.svg";
import Valorantlogo from "../../assets/CITYPNG 1.png";
import { NextRouter, useRouter } from "next/router";
import { useSelector } from "react-redux";
import { AppState } from "@/utils/store";
import AIDeepAnalysis from "./AIDeepAnalysis";

const ProfileIndex = () => {
  const router: NextRouter = useRouter();
  const userId = useSelector((state: AppState) => state.auth.userId);
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
  const [userData, setUserData] = useState<any>();
  const [TotalTokens, setTotalTokens] = useState<number>();
  const [UserStats, setUserStats] = useState<any>();
  const [UserLastFiveData, setUserLastFiveData] = useState<any>();
  const [UserLastFiveKillData, setUserLastFiveKillData] = useState<any>();
  const [ChallengeHistory, setChallengeHistory] = useState<any>();
  const [isPremium, setIsPremium] = useState(false);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/user/getuserdata?uid=${userId}`
        );
        if (response.ok) {
          const data = await response.json();
          setUserData(data);
          setTotalTokens(data.usedTokens + data.tokens);
          setIsPremium(data.premium);
        } else {
          console.error("Error fetching users data:", response.status);
        }
      } catch (error) {
        console.error("Error fetching users data:", error);
      }
    };

    const fetchUserStats = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/user/getuserstats?uid=${userId}`
        );
        if (response.ok) {
          const data = await response.json();
          setUserStats(data);
        } else {
          console.error("Error fetching users stats:", response.status);
        }
      } catch (error) {
        console.error("Error fetching users data:", error);
      }
    };

    const fetchUserLastFiveData = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/user/getuserlastfivedata?uid=${userId}`
        );
        if (response.ok) {
          const data = await response.json();
          setUserLastFiveData(data);
        } else {
          console.error("Error fetching users stats:", response.status);
        }
      } catch (error) {
        console.error("Error fetching users data:", error);
      }
    };

    const fetchUserLastFiveKillData = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/user/getuserlastfivekilldata?uid=${userId}`
        );
        if (response.ok) {
          const data = await response.json();
          setUserLastFiveKillData(data);
        } else {
          console.error("Error fetching users stats:", response.status);
        }
      } catch (error) {
        console.error("Error fetching users data:", error);
      }
    };

    const fetchUserChallengeHistory = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/user/getchallengehistory?uid=${userId}`
        );
        if (response.ok) {
          const data = await response.json();
          setChallengeHistory(data);
        } else {
          console.error("Error fetching users challenge:", response.status);
        }
      } catch (error) {
        console.error("Error fetching users challenge data:", error);
      }
    };
    fetchUserData();
    fetchUserStats();
    fetchUserLastFiveData();
    fetchUserLastFiveKillData();
    fetchUserChallengeHistory();
  }, [API_BASE_URL, userId]);

  const handleclick = async () => {
    router.push({
      pathname: "/dashboard/Communitychallenge",
      query: { Id: userData._id },
    });
  };

  return (
    <div >
      <div className="flex flex-col gap-8">
        {/* First Box - MY STATS */}
        <div className="w-full mx-auto relative">
          <div className="z-30 text-white left-[31.7%] sm:left-[25.5%] absolute">
            <h1 className="lg:text-lg sm:text-lg text-base font-normal text-[#A3C7D7]">
              MY STATS
            </h1>
          </div>
          <div className="w-full lg:w-[80%] mx-auto">
            <div className="profileBox1a w-[100%] h-[100%] bg-[#43E5F1] border-[#43E5F1] sm:border-1 border-[1px]">
              <div className="profileBox1b w-[100%] h-[100%] bg-[#000000] opacity-[99]">
                <div className="p-4 md:p-[30px]">
                  <div className="flex justify-end">
                    {isPremium && (
                      <div className="flex rounded-full w-24 h-8 justify-center mr-4 border-yellow-500 border-2 mt-4 bg-black items-center gap-2">
                        <Image
                          src={diamond}
                          alt=""
                          quality={100}
                          width={20}
                          height={20}
                        />
                        <p className="text-xs text-gray-300">PREMIUM</p>
                      </div>
                    )}
                  </div>

                  {/* user details */}
                  <div className="flex flex-col md:flex-row gap-4 mt-6 mr-3">
                    <Image
                      src={userData?.image}
                      alt=""
                      width={93}
                      height={93}
                      quality={100}
                      className="RobotoFont w-20 h-20 md:w-24 md:h-24 border-white border-solid border-2 rounded-full mx-auto md:mx-0"
                    />
                    <div className="flex flex-col gap-2">
                      <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-2">
                        <p className={`uppercase text-base md:text-[20px] RighteousFont text-center md:text-left
                          ${userData?.premium ? 'text-[#FFF32D]' : 'text-[FFF]'}`}>
                          {userData?.name}
                        </p>
                        {userData?.valorant_connect && (
                          <>
                            <Image src={Valorantlogo} alt="Valorant Logo" />
                            <p className="RobotoFont text-sm md:text-[20px] text-center md:text-left">Playing as {userData?.valorant_name}#{userData?.valorant_tag}</p>
                          </>
                        )}
                      </div>

                      <div className="flex items-end justify-center md:justify-start gap-1">
                        <p className="text-gray-400 font-light relative -top-3 tracking-widest">
                          TOKEN
                        </p>
                        <p className="americanCaptainFontText text-[40px] md:text-[56px] font-bold">
                          {userData?.tokens}
                        </p>
                      </div>

                      <div className="flex justify-center md:justify-start mt-4 items-center flex-wrap gap-3 md:gap-5">
                        <div className="profileStatsButton flex flex-col items-center justify-center w-[100%] ">
                          <p className="text-xl md:text-2xl -mt-2 americanCaptainFontText">
                            0
                          </p>
                          <p className="RobotoFont text-[10px] md:text-xs text-[#FFF] font-light text-center">Tournament Played</p>
                        </div>

                        <div className="profileStatsButton flex flex-col items-center justify-center w-[100%] ">
                          <p className="text-xl md:text-2xl -mt-2 americanCaptainFontText">
                            0%
                          </p>
                          <p className="RobotoFont text-[10px] md:text-xs text-[#FFF] font-light text-center">Win Rate</p>
                        </div>

                        <div className="profileStatsButton flex flex-col items-center justify-center w-[100%] ">
                          <p className="text-xl md:text-2xl -mt-2 americanCaptainFontText">
                            0
                          </p>
                          <p className="RobotoFont text-[10px] md:text-xs text-[#FFF] font-light text-center">Reputation(Coming Soon)</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <br />

                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Second Box - TOKENS */}
        <div className="w-full mx-auto">
          <div className="w-full lg:w-[80%] mx-auto">
            <div className="flex items-center justify-center relative">
              <div className="z-30 text-white md:-top-[5%] -top-[4%] left-[15.5%] sm:left-[20%] absolute">
                <h1 className="lg:text-lg sm:text-lg text-base font-normal text-[#A3C7D7]">
                  TOKENS
                </h1>
              </div>
              <div className=" w-[100%] h-[100%] bg-[#43E5F1] border-[#43E5F1] border-[1px] flex justify-center items-center custom-shape">
                <div className="w-[100%] h-[100%] custom-shape2 text-white bg-[#060709] opacity-[99]">
                  <div className="flex justify-center flex-wrap items-center w-full h-full p-4">
                   <div className="flex items-center gap-4 md:gap-[16px] flex-wrap justify-around w-full">
                    
                    <div className="flex items-center gap-3 md:gap-6 flex-col">
                        <p className="americanCaptainFontText text-[40px] md:text-[56px] font-bold">
                          {TotalTokens}
                        </p>
                        <p className="MontserratFont text-sm md:text-[18px]">Earn</p>
                      </div>

                      <div className="flex items-center gap-3 md:gap-6 flex-col p-2 md:p-[30px]">
                        <p className="americanCaptainFontText text-[40px] md:text-[56px] font-bold">
                          {userData?.tokens}
                        </p>
                        <p className="MontserratFont text-sm md:text-[18px]">Current</p>
                      </div>

                      <div className="flex items-center gap-3 md:gap-6 flex-col">
                        <p className="americanCaptainFontText text-[40px] md:text-[56px] font-bold">
                          {userData?.usedTokens}
                        </p>
                        <p className="MontserratFont text-sm md:text-[18px]">Usage</p>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* bottom 2 challenge history and match history container  */}
      <div className="mt-[30px]" >

        <div className="flex justify-center flex-wrap gap-16 items-center relative ">
          <div className="w-[34rem] h-[22rem]">
            <div className="max-h-[500px] max-w-[1220px] flex items-center justify-center relative">
              <div className="z-30 text-white md:-top-[3%] -top-[3.5%] left-[29.4%] sm:left-[13.8%]  absolute">
                <h1 className="lg:text-lg sm:text-lg text-sm font-normal text-[#A3C7D7]">
                  CHALLENGE HISTORY
                </h1>
              </div>
              <div className=" w-[100%] h-[21rem] md:h-[20rem] bg-[#43E5F1] border-[#43E5F1] border-[1px] flex justify-center items-center custom-shapeMobile challengeHistory-shape">
                <div className="w-[100%] h-[100%] custom-shapeMobile2 challengeHistory-shape2 text-white bg-[#060709] opacity-[99]">
                  <div className="flex flex-col items-center gap-4 lg:mt-12 mt-14">
                    {ChallengeHistory?.length > 0 ? (
                      ChallengeHistory.map((item: any, index: number) => {
                        return (
                          <div
                            className="flex  h-12 justify-evenly items-center megaChallengeIndivitualRow text-white"
                            // onClick={() => {
                            //   router.push({
                            //     pathname: "/dashboard/Communitychallenge",
                            //     query: { Id: item._id },
                            //   });
                            // }}
                            key={item._id}
                          >
                            <p className="text-sm md:text-base"> {++index} </p>
                            <div className="flex items-center font-light text-gray-500 text-xs md:text-base">
                              <span> {item.createdAt} </span>
                            </div>
                            <p className=" uppercase  text-xs md:text-base">
                              {item.game}
                            </p>
                            <div className="flex flex-col items-center">
                              <p className="text-yellow-400 text-xs md:text-base">
                                {item.tokenAwarded}
                              </p>
                              <p className=" text-[10px] text-[#555454]">
                                TOKENS EARNED
                              </p>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <p>No Data Available</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* match history box 2 */}

          <div className="w-[34rem] h-[22rem]">
            <div className="max-h-[500px] max-w-[1220px] flex items-center justify-center relative">
              <div className="z-30 text-white md:-top-[3%] -top-[3.5%] left-[34.4%] sm:left-[16.5%]  absolute">
                <h1 className="lg:text-xl sm:text-lg text-sm font-normal text-[#A3C7D7]">
                  MATCH HISTORY
                </h1>
              </div>
              <div className=" w-[100%] h-[21rem] md:h-[20rem] bg-[#43E5F1] border-[#43E5F1] border-[1px] flex justify-center items-center custom-shapeMobile challengeHistory-shape">
                <div className="w-[100%] h-[100%] custom-shapeMobile2 challengeHistory-shape2 text-white bg-[#060709] opacity-[99]">
                  <div className="flex flex-col items-center gap-2 lg:mt-12 mt-14">
                    {UserLastFiveData?.length > 0 ? (
                      UserLastFiveData.map((item: any, index: number) => (
                        <div
                          className="flex  h-12 justify-evenly items-center megaChallengeIndivitualRow text-white"
                          key={item.id}
                        >
                          <p className="text-sm md:text-base">#{++index} </p>
                          <div className="flex items-center font-light text-gray-500 text-sm md:text-base">
                            <span>
                              {item.matchData.matchInfo.gameStartMillis}
                            </span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p>No Data Available</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <AIDeepAnalysis data={UserLastFiveData} />
    </div>
  );
};

export default ProfileIndex;
