import React, { useEffect, useCallback, useState } from "react";
import valorant from "../../assets/CHchallengeVallorant.png";
import Image, { StaticImageData } from "next/image";
import tokens from "../../assets/solochallengeCoin.svg";
import rightArrbox from "../../assets/communityRightArr.svg";
import lefArrBox from "../../assets/communityLeftArr.svg";
import { BsArrowRight, BsArrowLeft } from "react-icons/bs";
import { Modal, ModalOverlay, ModalContent, ModalBody } from "@chakra-ui/react";
import closeBtn from "../../assets/tipsModalCross.svg";
import modalTop from "../../assets/modalTop.svg";
import Countdown from "react-countdown";
import { NextRouter, useRouter } from "next/router";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import riotId from "../../assets/riotDashboardLogin.svg";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
function handleLogIn() {
  window.location.href = `${API_BASE_URL}/auth/riot`;
}
interface UserData {
  _id: string;
  email: string;
  name: string;
  image: string;
  acesstoken: string;
  valorant_connect: boolean;
  clash_of_clan_connect: boolean;
  clash_of_royal_connect: boolean;
  brawl_stars_connect: boolean;
  ChallengeActivate: string;
  ChallengeOngoing: Object;
}

interface DashboardDailyChallengeProps {
  userdata: UserData;
  setuserData: React.Dispatch<React.SetStateAction<any>>;
}

interface ValorantUserData {
  name: string;
  account_level: number;
  region: string;
  tag: string;
  // Other properties...
}

interface MobileGameUserData {
  tag: string;
  name: string;
  trophies: number;
  expLevel: number;
}

interface ParticipateItemType {
  // Add the properties of your objects here
  _id: string;
  challengeId: string;
  userId: string;
  // ...
}
[];

const DashboardCommunityChallenge: React.FC<DashboardDailyChallengeProps> = ({
  userdata,
}) => {
  const router: NextRouter = useRouter();
  const [firstModalIsOpen, setFirstModalIsOpen] = useState(false);
  const [challenges, setchallenges] = useState([
    {
      _id: "6484ce13af99923801c9db1e",
      Title: "Daily Trophy Grind",
      Duration: "Daily",
      Image: "https://8nmq9kzovujdtwqq.public.blob.vercel-storage.com/assets/br.png",
      Description: "Get The Most Trophy by Playing BR",
      Type: "Game",
      Game: "Brawl Stars",
      Agent: "Any",
      ChallengeType: "Trophy",
      WeaponType: "Any",
      MatchType: "Power League",
      Total_prize_pool: "1000",
      First_prize: "500",
      Second_prize: "450",
      Third_prize: "400",
      Fourth_prize: "350",
      Fifth_prize: "300",
      Sixth_prize: "250",
      Seventh_prize: "200",
      Eighth_prize: "150",
      Nineth_prize: "100",
      Tenth_prize: "50",
      starting_date: "2023-06 - 10T19: 25:07.083 +00:00",
      ending_date: "2023-06 - 11T19: 25:07.083 +00:00",
      completionStatus: "ongoing",
      challengeImage: valorant,
    },
  ]);
  const [authModel, setAuthModel] = useState(false);
  const [userName, setUserName] = useState("");
  const [Tag, setTag] = useState("");
  const [authVerifyModel, setAuthVerifyModel] = useState(false);
  const [ValorantUserData, setValorantUserData] = useState<
    ValorantUserData | undefined
  >();
  const [clickid, setclickid] = useState<string>("id");
  const [Game, setGame] = useState("");
  const [Mid, setMid] = useState("");
  const [MobileGameUserData, setMobileGameUserData] = useState<
    MobileGameUserData | undefined
  >();
  const [Duration, setDuration] = useState("");
  const [ParticipateData, setParticipateData] = useState<ParticipateItemType[]>(
    []
  );
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  const fetchChallenges = useCallback(async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/challenge/getvalorantcommunitychallenges`
      );
      if (response.ok) {
        const data = await response.json();
        
        // Fetch all participant numbers in one request
        const participantsResponse = await fetch(
          `${API_BASE_URL}/challenge/getparticipantnumber`
        );
        
        if (participantsResponse.ok) {
          const participantData = await participantsResponse.json();
          
          // Map challenges with their participant numbers
          const challengesWithParticipants = data.map((challenge: any) => {
            const participantInfo = participantData.find(
              (p: any) => p.challengeId === challenge._id
            );
            return {
              ...challenge,
              participants: participantInfo?.participantNumber || 0
            };
          });
          
          setchallenges(challengesWithParticipants);
        } else {
          setchallenges(data);
        }
      } else {
        console.error("Error fetching challenges:", response.status);
      }
    } catch (error) {
      console.error("Error fetching challenges:", error);
    }
  }, [API_BASE_URL]);

  const fetchParticipateData = useCallback(async () => {
    if (userdata !== undefined) {
      try {
        const response = await fetch(
          `${API_BASE_URL}/user/getparticipatedata?userId=${userdata._id}`
        );
        if (response.ok) {
          const data = await response.json();
          setParticipateData(data);
        } else {
          console.error("Error fetching challenges:", response.status);
        }
      } catch (error) {
        console.error("Error fetching Participate data:", error);
      }
    }
  }, [userdata, API_BASE_URL]);

  const fetchCOCUserData = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/user/getcocdata?mid=${encodeURIComponent(Mid)}`
      );
      const data = await response.json();
      if (response.ok && data) {
        setMobileGameUserData(data);
        setAuthModel(false);
        setAuthVerifyModel(true);
      } else {
        throw new Error("No data received");
      }
    } catch (error) {
      console.error("Error fetching User COC Data", error);
      toast.error("Invalid Clash of Clans data. Please try again.");
      setAuthModel(true);
      setAuthVerifyModel(false);
    }
  };

  const fetchCRUserData = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/user/getcrdata?mid=${encodeURIComponent(Mid)}`
      );
      const data = await response.json();
      if (response.ok && data) {
        setMobileGameUserData(data);
        setAuthModel(false);
        setAuthVerifyModel(true);
      } else {
        throw new Error("No data received");
      }
    } catch (error) {
      console.error("Error fetching User Clash Royal Data", error);
      toast.error("Invalid Clash Royal data. Please try again.");
      setAuthModel(true);
      setAuthVerifyModel(false);
    }
  };

  const fetchBSUserData = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/user/getbsdata?mid=${encodeURIComponent(Mid)}`
      );
      const data = await response.json();
      if (response.ok && data) {
        setMobileGameUserData(data);
        setAuthModel(false);
        setAuthVerifyModel(true);
      } else {
        throw new Error("No data received");
      }
    } catch (error) {
      console.error("Error fetching User Brawl Stars Data", error);
      toast.error("Invalid Brawl Stars data. Please try again.");
      setAuthModel(true);
      setAuthVerifyModel(false);
    }
  };

  const closeAuthVerifyModeForUser = async () => {
    setAuthVerifyModel(false);
  };

  const closeAuthVerifyModel = async () => {
    try {
      if (Game === "Valorant") {
        const response = await fetch(
          `${API_BASE_URL}/user/putuserdata?email=${encodeURIComponent(
            userdata.email
          )}&game=${Game}`,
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
      } else {
        const response = await fetch(
          `${API_BASE_URL}/user/putuserdata?email=${encodeURIComponent(
            userdata.email
          )}&game=${Game}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(MobileGameUserData),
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
      }
    } catch (error) {
      console.error("Error sending PUT request:", error);
    } finally {
      setAuthVerifyModel(false);
    }
  };

  const handleActivateClick = async (id: string) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/user/activatecommunitychallenge?challengeId=${id}&game=${Game}&duration=${Duration}&userId=${userdata._id}&userName=${userdata.name}`,

        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (response.ok) {
        router.push({
          pathname: "/dashboard/Communitychallenge",
          query: { Id: id },
        });
      }
    } catch (error) {
      console.error("Error sending PUT request:", error);
    }
  };

  const joinfun = async (id: string, game: string, duration: string) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/user/activatecommunitychallenge?challengeId=${id}&game=${game}&duration=${duration}&userId=${userdata._id}&userName=${userdata.name}`,

        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (response.ok) {
        router.push({
          pathname: "/dashboard/Communitychallenge",
          query: { Id: id },
        });
      }
    } catch (error) {
      console.error("Error sending PUT request:", error);
    }
  };

  const openpage = async (id: string) => {
    router.push({
      pathname: "/dashboard/Communitychallenge",
      query: { Id: id },
    });
  };
  useEffect(() => {
    fetchParticipateData();
  }, [fetchParticipateData]);

  useEffect(() => {
    fetchChallenges();
  }, [fetchChallenges]);

  if (!userdata) {
    return null;
  }

  const closeFirstModal = () => {
    setFirstModalIsOpen(false);
  };

  const openSecondModal = () => {
    setFirstModalIsOpen(true);
  };

  const closeUnauthVerifyModel = () => {
    setAuthVerifyModel(false);
    setAuthModel(true);
  };

  const openAuthModel = (id: string, game: string, duration: string) => {
    setGame(game);
    setclickid(id);
    setDuration(duration);
    setAuthModel(true);
  };

  const closeAuthModel = () => {
    setAuthModel(false);
  };

  const newTag = (Tag: string): string => Tag.replace("#", "");

  const valorantAuth = (game: string) => {
    setTag(newTag(Tag));
    if (game === "Valorant" && (!userName.trim() || !Tag.trim())) {
      toast.error("Username and Tag must be filled out for Valorant");
      setAuthModel(true);
      setAuthVerifyModel(false);
      return;
    } else if (!Mid.trim() && game !== "Valorant") {
      toast.error(`Account ID must be filled out for ${game}`);
      setAuthModel(true);
      setAuthVerifyModel(false);
      return;
    }

    switch (game) {
      case "Clash of Clans":
        fetchCOCUserData();
        break;
      case "Clash Royal":
        fetchCRUserData();
        break;
      case "Brawl Stars":
        fetchBSUserData();
        break;
      default:
        toast.error("Invalid game selection");
        setAuthModel(true);
        setAuthVerifyModel(false);
    }
  };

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
      />
      <div className="w92percent">
        <div className="flex justify-end">
          <p className="activePlayersMonthly">
            10K ACTIVE PLAYER
            <br />
            MONTHLY
          </p>
        </div>
      </div>

      <div className="flex flex-wrap justify-between mx-auto w80percent">
        <p className="text-lg font-semibold uppercase montestratFont soloChallengeHeader text-[#BFC6CC]">
          community & health challenge
        </p>
        <div className="flex mb-8 md:mb-2 mt-6 md:mt-2 lg:mt-0">
          <Image src={lefArrBox} quality={100} alt="" className="-mr-4" />
          <div className="leftArrDashboard relative">
            <BsArrowLeft className="text-gray-500 text-sm cursor-pointer" />
          </div>

          <Image src={rightArrbox} quality={100} alt="" />
          <div className="rightArrDashboard relative">
            <BsArrowRight className="text-white text-sm cursor-pointer " />
          </div>
        </div>
      </div>
      <div className="dashboardDividerLine  w80percent mt-3 mb-7 hidden md:block"></div>
      <div className="soloChallengesHold relative left-[0.3rem] md:left-0 flex flex-wrap gap-32 justify-center">
        {challenges.map((item: any) => {
          return (
            <div
              className={`${item.completionStatus === "ongoing"
                ? "communityChallengeIndivitual overflow-hidden"
                : " overflow-hidden communityGreenBorder"
                }`}
              key={item._id}
            >
              <div className="flex gap-4 items-center mt-4 justify-around pr-2">
                <Image
                  src={item.Image}
                  width={70}
                  height={70}
                  alt=""
                  quality={100}
                  className=""
                />
                <div className="flex items-center gap-3">
                  {item.ending_date && (
                    <p className="text-gray-300 font-light whitespace-nowrap">
                      Ends in :
                    </p>
                  )}
                  <p className="text-red-500 font-semibold">
                    <Countdown
                      // onComplete={() => window.location.reload()}
                      date={item.ending_date}
                      renderer={({ days, hours, minutes, seconds }) => (
                        <>
                          {String(days) === "0" ? (
                            <>
                              {hours}H {minutes}M {seconds}S
                            </>
                          ) : (
                            <>
                              {days}D <br />
                              {hours}H {minutes}M {seconds}S
                            </>
                          )}
                        </>
                      )}
                    />
                  </p>
                </div>
                {/* <p className={`${item.completionStatus === "ongoing" ? "rounded-full w-24 h-7 bg-blue-400 flex justify-center items-center text-xs uppercase font-semibold " : " uppercase font-semibold rounded-full w-24 h-7 bg-green-400 flex justify-center items-center text-xs"}`}>{item.completionStatus}</p> */}
              </div>

              <br />
              {item.ending_date ? <br /> : <p className="mt-3"></p>}
              <div className="flex justify-around">
                <div className="flex flex-col gap-3">
                  <p className=" uppercase text-white text-lg">{item.Title}</p>
                  <p className="text-white uppercase text-xs">
                    Participants: {item.participants || 0}
                  </p>
                </div>

                <div className="flex flex-col gap-2 items-center pr-2">
                  <p className="text-xs greenText capitalize">Prize Pool</p>
                  <div className="flex items-center gap-2">
                    <Image src={tokens} alt="" quality={100} />
                    <p className="text-white text-xs">
                      {" "}
                      {item.Total_prize_pool}{" "}
                    </p>
                  </div>
                  {item.Game === "Valorant" ? (
                    userdata?.valorant_connect ? (
                      ParticipateData?.some(
                        (challenge: any) => challenge.challengeId === item._id
                      ) ? (
                        <button
                          className="text-white dashBoardHeroBtn uppercase h-9 w-28"
                          onClick={() => openpage(item._id)}
                        >
                          View
                        </button>
                      ) : (
                        <button
                          className="text-white dashBoardHeroBtn uppercase h-9 w-28"
                          onClick={() =>
                            joinfun(item._id, item.Game, item.Duration)
                          }
                        >
                          Join
                        </button>
                      )
                    ) : (
                      <button
                        className="text-white dashBoardHeroBtn uppercase h-9 w-28"
                        onClick={() =>
                          openAuthModel(item._id, item.Game, item.Duration)
                        }
                      >
                        Join
                      </button>
                    )
                  ) : item.Game === "Clash of Clan" ? (
                    userdata?.clash_of_clan_connect ? (
                      ParticipateData?.some(
                        (challenge: any) => challenge.challengeId === item._id
                      ) ? (
                        <button
                          className="text-white dashBoardHeroBtn uppercase h-9 w-28"
                          onClick={() => openpage(item._id)}
                        >
                          View
                        </button>
                      ) : (
                        <button
                          className="text-white dashBoardHeroBtn uppercase h-9 w-28"
                          onClick={() =>
                            joinfun(item._id, item.Game, item.Duration)
                          }
                        >
                          Join
                        </button>
                      )
                    ) : (
                      <button
                        className="text-white dashBoardHeroBtn uppercase h-9 w-28"
                        onClick={() =>
                          openAuthModel(item._id, item.Game, item.Duration)
                        }
                      >
                        Join
                      </button>
                    )
                  ) : item.Game === "Clash Royal" ? (
                    userdata?.clash_of_royal_connect ? (
                      ParticipateData?.some(
                        (challenge: any) => challenge.challengeId === item._id
                      ) ? (
                        <button
                          className="text-white dashBoardHeroBtn uppercase h-9 w-28"
                          onClick={() => openpage(item._id)}
                        >
                          View
                        </button>
                      ) : (
                        <button
                          className="text-white dashBoardHeroBtn uppercase h-9 w-28"
                          onClick={() =>
                            joinfun(item._id, item.Game, item.Duration)
                          }
                        >
                          Join
                        </button>
                      )
                    ) : (
                      <button
                        className="text-white dashBoardHeroBtn uppercase h-9 w-28"
                        onClick={() =>
                          openAuthModel(item._id, item.Game, item.Duration)
                        }
                      >
                        Join
                      </button>
                    )
                  ) : item.Game === "Brawl Stars" ? (
                    userdata?.brawl_stars_connect ? (
                      ParticipateData?.some(
                        (challenge: any) => challenge.challengeId === item._id
                      ) ? (
                        <button
                          className="text-white dashBoardHeroBtn uppercase h-9 w-28"
                          onClick={() => openpage(item._id)}
                        >
                          View
                        </button>
                      ) : (
                        <button
                          className="text-white dashBoardHeroBtn uppercase h-9 w-28"
                          onClick={() =>
                            joinfun(item._id, item.Game, item.Duration)
                          }
                        >
                          Join
                        </button>
                      )
                    ) : (
                      <button
                        className="text-white dashBoardHeroBtn uppercase h-9 w-28"
                        onClick={() =>
                          openAuthModel(item._id, item.Game, item.Duration)
                        }
                      >
                        Join
                      </button>
                    )
                  ) : (
                    <></>
                  )}
                </div>
              </div>

              <div className="flex justify-end">
                <p
                  className={`${item.completionStatus === "ongoing"
                    ? "redGradient rounded-full w-12 h-12 relative left-4"
                    : "greenGradient rounded-full w-12 h-12 relative left-4"
                    }`}
                ></p>
              </div>
              {/* <div className='flex justify-end'>
                                <Image src={redTri} alt='' quality={100} className='communityChallengeTriangle' />
                            </div> */}
            </div>
          );
        })}
      </div>

      {/*  authenticate modal */}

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
                  {Game !== "Valorant" ? (
                    <div>
                      <p className="text-[#EBEBEB] montestratFont text-center uppercase text-lg md:text-2xl whitespace-nowrap tracking-[0.065em]">
                        AUTHENTICATE your Game ID
                      </p>
                      <div className="flex justify-center">
                        <p className="purpleDividerModal"></p>
                      </div>

                      <br />
                      <br />
                      <div className=" text-white w-[82%] mx-auto">
                        <p>
                          <p className="uppercase">
                            Enter your {Game} account id
                          </p>
                          <br />
                          1) Login to {Game} on your phone
                          <br />
                          <br />
                          2) From the main menu, click on your player tag
                          <br />
                          <br />
                          3) Under your player icon, you should see your account
                          id, it starts with a #<br />
                          <br />
                          4) Enter the ID below
                        </p>
                        <br />
                        <input
                          type="text"
                          className="md:w-[60%] w-[85%] bg-transparent border-0 outline-none placeholder-[#4E4E4E]  border-b-2 pb-2"
                          placeholder="#GEMA1VERSE2"
                          value={Mid}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            setMid(e.target.value)
                          }
                        />
                      </div>
                      <br />
                      <br />
                      <div className="flex justify-center">
                        <button
                          onClick={() => valorantAuth(Game)}
                          className="dashBoardHeroBtn text-white h-10"
                        >
                          AUTHENTICATE
                        </button>
                      </div>
                    </div>
                  ) : (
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
                            Connect your Valorant account to participate in
                            exclusive challenges and events! By linking your
                            Riot account, you&apos;ll gain access to
                            personalized competitions and can start climbing the
                            leaderboards. Click &apos;Authenticate with
                            Riot&apos; to begin.
                          </p>
                        </div>
                        <br />

                        <div className="flex justify-center">
                          <button
                            onClick={handleLogIn}
                            className="dashBoardRedBtn text-white h-10"
                          >
                            AUTHENTICATE WITH RIOT
                            <span aria-hidden="true" className="ml-2">
                              <Image
                                onClick={handleLogIn}
                                src={riotId}
                                alt=""
                                className="cursor-pointer w-6"
                              />
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  <br />
                </div>
              </div>
            </ModalBody>
          </ModalContent>
        </Modal>
      </div>

      <div className="relative top-16">
        <Modal isOpen={authVerifyModel} onClose={closeAuthVerifyModeForUser}>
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
                onClick={closeAuthVerifyModeForUser}
              />
            </div>
            {Game === "Valorant" ? (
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
            ) : (
              <ModalBody>
                <div className="flex justify-center">
                  <div>
                    <p className="text-[#EBEBEB] montestratFont text-center uppercase text-lg md:text-2xl tracking-[0.065em]">
                      VERIFY YOUR {Game} ACCOUNT
                    </p>
                    <div className="flex justify-center">
                      <p className="purpleDividerModal"></p>
                    </div>
                    <br />
                    <br />
                    <div className=" text-white w-[82%] mx-auto">
                      <div className="flex">
                        <p className=" text-lg greenText tracking-[0.17em]">
                          Tag:-
                        </p>
                        <p className=" text-lg tracking-[0.17em]">
                          {MobileGameUserData?.tag}
                        </p>
                      </div>
                      <br />
                      <div className="flex ">
                        <p className=" text-lg greenText tracking-[0.17em]">
                          Name:-
                        </p>
                        <p className=" text-lg tracking-[0.17em]">
                          {MobileGameUserData?.name}
                        </p>
                      </div>
                      <br />
                      <div className="flex w-[60%]">
                        <p className=" text-lg greenText tracking-[0.17em]">
                          Account Level:-
                        </p>
                        <p className="text-lg tracking-[0.17em]">
                          {MobileGameUserData?.expLevel}
                        </p>
                      </div>
                      <br />
                      <div className="flex w-[60%]">
                        <p className=" text-lg greenText tracking-[0.17em]">
                          Trophies:-
                        </p>
                        <p className="text-lg tracking-[0.17em]">
                          {MobileGameUserData?.trophies}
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
            )}
          </ModalContent>
        </Modal>
      </div>

      {/*  MODAL HEALTH CHALLENGE 1 */}

      <div className="relative top-16">
        <Modal isOpen={firstModalIsOpen} onClose={closeFirstModal}>
          <ModalOverlay />
          <ModalContent className="HealthChallenegModal">
            <div className="flex justify-center relative -top-[1.5rem]">
              <div className="flex flex-col items-center">
                {/*<Image src={HeaderImage} alt='' quality={100} />*/}
                {<Image src={modalTop} alt="" quality={100} />}
              </div>
            </div>
            {/* <div className="flex w-full justify-end cursor-pointer relative -top-[4.7rem]" >
                            <Image src={closeBtn} alt='' quality={100} onClick={closeFirstModal} />
                </div>*/}

            {
              <div className="flex w-full justify-end cursor-pointer relative -top-5">
                <Image
                  src={closeBtn}
                  alt=""
                  quality={100}
                  onClick={closeFirstModal}
                />
              </div>
            }
            <ModalBody>
              <div className="flex justify-center relative -top-6">
                <div>
                  <p className="text-[#EBEBEB] text-center uppercase text-5xl md:text-6xl whitespace-nowrap americanCaptainFontText tracking-[0.065em]">
                    HEALTH <br /> CHALLENGE{" "}
                  </p>
                  <div className="w-[90%] mx-auto">
                    <p className="text-[#D9D9D9] montestratFont md:text-base text-center mt-2">
                      Amet minim mollit non deserunt ullamco est sit aliqua
                      dolor do amet sint. Velit officia consequat duis enim
                      velit mollit.
                    </p>
                  </div>
                  <br />
                  <div className="flex justify-center">
                    <button
                      className="dashBoardHeroBtn text-white h-10"
                      onClick={openSecondModal}
                    >
                      PARTICIPATE
                    </button>
                    <br />
                  </div>
                  <br />
                  <br />
                  <div className="text-white text-[10px] text-center">
                    Terms And Conditions:{" "}
                    <span className="text-[#5A5A5A]">
                      Don&apos;t Create Toxicity environment due to the
                      Gemaverse Challenge.
                    </span>{" "}
                  </div>
                </div>
              </div>
            </ModalBody>
          </ModalContent>
        </Modal>
      </div>

      {/*  MODAL UPLOAD 2  file upload*/}

      {/* <div className='relative'>
                <Modal isOpen={secondModalIsOpen} onClose={closeSecondModal}>
                    <ModalOverlay />
                    <ModalContent className='uploadModal'>
                        <div className="flex justify-center relative -top-[1.34rem]">
                            <div className="flex flex-col items-center">
                                <Image src={modalTop} alt='' quality={100} />
                            </div>
                        </div>

                        <div className="flex w-full justify-end cursor-pointer relative -top-5" >
                            <Image src={closeBtn} alt='' quality={100} onClick={closeSecondModal} />
                        </div>
                        <ModalBody>
                            <div className="flex justify-center relative -top-6">
                                <div>
                                    <p className='text-[#EBEBEB] montestratFont text-center uppercase text-lg md:text-xl whitespace-nowrap tracking-[0.065em]'>CLICK SELFIE WITH YOUR FAMILY</p>
                                    <div className="flex justify-center">
                                        <p className=' mt-2 purpleDividerModal2'></p>
                                    </div>

                                    <br />
                                    <br />

                                    <div className='flex items-end gap-3'>
                                        <label htmlFor="fileInput" className='dashBoardHeroBtn text-white h-9 cursor-pointer'>
                                            UPLOAD
                                        </label>
                                        <div className="text-xs text-gray-400 text-[9px]">
                                            .jpg/.pdf/.png
                                        </div>
                                    </div>

                                    <br />

                                    <div className="modalCloudMainParent">
                                        <label htmlFor="fileInput">
                                            <div className=" flex flex-col items-center gap-4">
                                                <Image src={cloud} alt='' quality={100} className=' cursor-pointer' />
                                                <div className='text-white text-[9px] cursor-pointer'>DROP YOUR IMAGE HERE OR <span className='text-blue-500'>BROWSE</span> </div>
                                                <input type="file" id='fileInput' className='hidden' />
                                            </div>
                                        </label>
                                    </div>

                                    <br />
                                    <br />

                                    <div className="flex justify-center items-center">
                                        <div className="flex flex-col gap-7 items-center">
                                            <button className='dashBoardHeroBtn text-white h-9'>SUBMIT</button>
                                            <div className='text-white text-[10px] text-center'>Terms And Conditions: <span className='text-[#5A5A5A]'>Don&apos;t Create Toxicity environment due to the Gemaverse Challenge.</span> </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </ModalBody>


                    </ModalContent>
                </Modal>
            </div> */}
    </div>
  );
};

export default DashboardCommunityChallenge;
