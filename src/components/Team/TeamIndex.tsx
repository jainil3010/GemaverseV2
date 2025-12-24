import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Modal, ModalOverlay, ModalContent, ModalBody } from "@chakra-ui/react";
import closeBtn from "../../assets/tipsModalCross.svg";
import modalTop from "../../assets/modalTop.svg";
import { useRouter } from "next/router";
import Link from "next/link";
import { AppState } from "@/utils/store";
import { useSelector } from "react-redux";
import { debounce } from "lodash";
import { TiInfoLarge } from "react-icons/ti";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const TeamIndex = () => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
  const userId = useSelector((state: AppState) => state.auth.userId);
  const [teamName, setTeamName] = useState("");
  const [country, setCountry] = useState("India");
  const [shortName, setShortName] = useState("");
  const [userData, setUserData] = useState<any>();
  const [adminRole, setAdminRole] = useState("");
  const [description, setDescription] = useState("");
  const [TeamModel, setTeamModel] = useState(false);
  const [activeTab, setActiveTab] = useState("Teams");
  const [teams, setTeams] = useState({
    totalTeams: 0,
    teamsData: [],
  });
  const [players, setPlayers] = useState({
    totalPlayers: 0, 
    playersData: [],
  });
  const [request, setRequest] = useState({
    totalRequest: 0,
    requestData: [],
  });
  const [pageSize, setPageSize] = useState(20);
  const [teamPage, setTeamPage] = useState(1);
  const [playerPage, setPlayerPage] = useState(1);
  const [requestPage, setRequestPage] = useState(1);
  const [teamSearch, setTeamSearch] = useState("");
  const [playerSearch, setPlayerSearch] = useState("");
  const [requestSearch, setRequestSearch] = useState("");
  const [showTooltip, setShowTooltip] = useState(false);
  const [isAdmin, setisAdmin] = useState(false);
  const [pendingReceiverIds, setpendingReceiverIds] = useState<any>([]);

  const fetchTeams = useCallback(async (page: number, search: string = "") => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/team/allteams?page=${page}&pageSize=${pageSize}&search=${search}`
      );
      const data = await response.json();
      const filteredTeam = data.teams.filter((team: any) => {
        return team.admin !== userId && !team.members.includes(userId);
      });
      const filteredData = {
        ...data,
        teams: filteredTeam,
      };
      return filteredData;
    } catch (error) {
      console.log(error, "Error fetching Team Data");
    }
  }, [API_BASE_URL, pageSize, userId]);

  const fetchPlayers = useCallback(async (
    page: number,
    search: string = "",
    valorant_name: string = ""
  ) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/user/valorant-connected?page=${page}&pageSize=${pageSize}&search=${search}&valorant_name=${valorant_name}`
      );
      const data = await response.json();
      const filteredUsers = data.users.filter(
        (player: any) => player._id !== userId
      );

      const filteredData = {
        ...data,
        users: filteredUsers,
      };
      return filteredData;
    } catch (error) {
      console.log(error, "Error fetching Player Data");
    }
  }, [API_BASE_URL, pageSize, userId]);

  const fetchRequest = useCallback(async (page: number, search: string = "") => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/team/allrequests/${userId}?page=${page}&pageSize=${pageSize}&search=${search}`
      );
      const data = await response.json();
      return data;
    } catch (error) {
      console.log(error, "Error fetching Player Data");
    }
  }, [API_BASE_URL, pageSize, userId]);

  const getInitialTeams = useCallback(async (search: string) => {
    const initialTeams = await fetchTeams(teamPage, search);
    setTeams({
      totalTeams: initialTeams?.totalTeams,
      teamsData: initialTeams?.teams,
    });
  }, [fetchTeams, teamPage]);

  const getInitialPlayers = useCallback(async (search: string) => {
    const initialPlayers = await fetchPlayers(playerPage, search);
    setPlayers({
      totalPlayers: initialPlayers?.totalCount,
      playersData: initialPlayers?.users,
    });
  }, [fetchPlayers, playerPage]);

  const getInitialRequest = useCallback(async (search: string) => {
    const initialRequests = await fetchRequest(requestPage, search);
    setRequest({
      totalRequest: initialRequests?.totalReq,
      requestData: initialRequests?.requests,
    });
  }, [fetchRequest, requestPage]);

  const debouncedGetInitialTeams = useMemo(() =>
    debounce((search: string) => {
      getInitialTeams(search);
    }, 1000)
  , [getInitialTeams]);

  const debouncedGetInitialPlayers = useMemo(() =>
    debounce((search: string) => {
      getInitialPlayers(search);
    }, 1000)
  , [getInitialPlayers]);

  const debouncedGetInitialRequests = useMemo(() =>
    debounce((search: string) => {
      getInitialRequest(search);
    }, 1000)
  , [getInitialRequest]);

  useEffect(() => {
    return () => {
      debouncedGetInitialTeams.cancel();
      debouncedGetInitialPlayers.cancel();
      debouncedGetInitialRequests.cancel();
    };
  }, [debouncedGetInitialTeams, debouncedGetInitialPlayers, debouncedGetInitialRequests]);

  useEffect(() => {
    getInitialTeams("");
    getInitialPlayers("");
    getInitialRequest("");
  }, [getInitialTeams, getInitialPlayers, getInitialRequest]);

  const handleCreateTeam = async () => {
    if (
      !teamName ||
      !country ||
      !shortName ||
      !adminRole ||
      !userId ||
      !description
    ) {
      toast.error("Please fill in all fields.");
      return;
    }
    // setAdmin(userId)
    const teamData = {
      teamName,
      country,
      shortName,
      adminRole,
      userId,
      description,
    };
    try {
      const response = await fetch(`${API_BASE_URL}/team/createTeam`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(teamData),
      });

      if (!response.ok) {
        const message = await response.text();
        throw new Error("Request failed: " + message);
      }
      toast.success("Team created successfully!");
      getInitialTeams("");
      getInitialPlayers("");
      getInitialRequest("");
    } catch (error) {
      toast.error(`Error creating team`);
    }
  };

  const [isUserInTeam, setIsUserInTeam] = useState(false);

  const checkIfUserIsInTeam = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/team/checkUser/${userId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch user team status");
      }
      const data = await response.json();
      setUserData(data.userData);
      setIsUserInTeam(data.isPartOfTeam);
      setisAdmin(data.isAdmin);
      setpendingReceiverIds(data.pendingReceiverIds);
    } catch (error) {
      console.error("Error checking user team status:", error);
    }
  }, [API_BASE_URL, userId]);

  useEffect(() => {
    checkIfUserIsInTeam();
  }, [checkIfUserIsInTeam]);

  const router = useRouter();

  const handleteamnameClick = (id: any) => {
    router.push({
      pathname: "/dashboard/TeamComp/",
      query: { Id: id },
    });
  };

  const handleApproval = async (Id: any) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/team/approveJoinRequest/${Id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to send req.");
      }
      toast.success("Successfully Accepted");
      checkIfUserIsInTeam();
      getInitialTeams("");
      getInitialPlayers("");
      getInitialRequest("");
    } catch (error) {
      console.log(error);
    }
  };

  const handleReject = async (Id: any) => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/team/rejectJoinRequest/${Id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to send req.");
      }
      toast.success("Successfully Rejected");
      checkIfUserIsInTeam();
      getInitialTeams("");
      getInitialPlayers("");
      getInitialRequest("");
    } catch (error) {
      console.log(error);
    }
  };

  const handlesendReq = async (
    recID: any,
    senID: any,
    Model: String,
    teamId: any
  ) => {
    try {
      if (!userData?.valorant_connect) {
        toast.error("First you have to connect Riot Account!")
        return;
      }

      const raw = JSON.stringify({
        senderId: senID,
        receiverId: recID,
        teamId: teamId,
        status: "pending",
        onModel: Model,
      });

      const response = await fetch(`${API_BASE_URL}/team/requestJoin`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: raw,
      });

      if (!response.ok) {
        throw new Error("Failed to send req.");
      }
      toast.success("Request send.");
      checkIfUserIsInTeam();
      getInitialTeams("");
      getInitialPlayers("");
      getInitialRequest("");
    } catch (error) {
      console.error("Error checking user team status:", error);
    }
  };

  const closeAuthModel = () => {
    setTeamModel(false);
  };

  const loadMoreTeams = async () => {
    try {
      const nextPage = teamPage + 1;
      setTeamPage(nextPage);
      const moreTeams = await fetchTeams(nextPage);
      setTeams((prevTeamsState: any) => ({
        ...prevTeamsState,
        teamsData: [...prevTeamsState?.teamsData, ...moreTeams?.teams],
      }));
    } catch (error) {
      console.error("Error fetching more teams:", error);
    }
  };

  const loadMorePlayers = async () => {
    try {
      const nextPage = teamPage + 1;
      setPlayerPage(nextPage);
      const moreTeams = await fetchPlayers(nextPage);
      console.log(moreTeams);
      setPlayers((prevTeamsState: any) => ({
        ...prevTeamsState,
        playersData: [...prevTeamsState?.playersData, ...moreTeams?.users],
      }));
    } catch (error) {
      console.error("Error fetching more teams:", error);
    }
  };

  const loadMoreRequest = async () => {
    try {
      const nextPage = teamPage + 1;
      setRequestPage(nextPage);
      const moreTeams = await fetchRequest(nextPage);
      setRequest((prevTeamsState: any) => ({
        ...prevTeamsState,
        requestData: [...prevTeamsState?.requestData, ...moreTeams?.requests],
      }));
    } catch (error) {
      console.error("Error fetching more teams:", error);
    }
  };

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
      <div className="flex  mx-auto w-[80%] justify-end">
        {isUserInTeam ? (
          <button
            className="text-white montestratFont text-xs md:text-base lg:w-[11rem] lg:h-8 dashBoardHeroBtn mb-2"
            onClick={() => handleteamnameClick(userData.teamId)}
          >
            MY TEAM
          </button>
        ) : (
          <button
            className="text-white montestratFont text-xs md:text-base lg:w-[11rem] lg:h-8 dashBoardHeroBtn mb-2"
            onClick={() => {
              if (!userData?.premium) {
                toast.error("Premium required to create a team");
                return;
              }
              setTeamModel(true)
            }}
          >
            CREATE TEAM
          </button>
        )}
      </div>

      <main className="flex-1 h-[100vh] relative -left-[2.5rem] sm:left-0">
        {/* Tab navigation */}
        <nav className="">
          <div className="flex flex-wrap justify-between mx-auto w-[100%] sm:w-[80%] mb-6 md:mb-2 ">
            <div className="">
              <ul className="flex flex-wrap montestratFont font-semibold text-md uppercase soloChallengeHeader mt-4 md:flex-row space-x-1">
                <li
                  className={`${activeTab === "Teams" ? "text-[#BFC6CC]" : "text-gray-500"
                    }`}
                >
                  <div className="flex flex-wrap justify-between mx-auto mb-6 md:mb-2">
                    <button
                      onClick={() => setActiveTab("Teams")}
                      style={{ letterSpacing: "3px" }}
                    >
                      TEAMS
                    </button>
                  </div>
                </li>
                <li className="text-gray-500">|</li>
                <li
                  className={` ${activeTab === "players" ? "text-[#BFC6CC]" : "text-gray-500"
                    }`}
                >
                  <button
                    onClick={() => setActiveTab("players")}
                    style={{ letterSpacing: "3px" }}
                  >
                    PLAYERS
                  </button>
                </li>
                <li className="text-gray-500">|</li>
                <li
                  className={`mr-2 ${activeTab === "Request" ? "text-[#BFC6CC]" : "text-gray-500"
                    }`}
                >
                  <button onClick={() => setActiveTab("Request")}>
                    REQUEST
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        <div className="dashboardDividerLine mt-3 mb-7 hidden md:block"></div>

        {/* Content area based on active tab */}
        <div className="items-center mx-auto ">
          {activeTab === "Teams" && (
            <div className="teamscrollbar w-[100%] sm:w-[80%] mx-auto">
              <div className="flex flex-col items-start">
                <div className=" flex h-10 justify-between items-center teamIndivitualRow text-white p-4">
                  <input
                    className="bg-transparent focus:outline-none text-white"
                    type="text"
                    placeholder="SEARCH..."
                    value={teamSearch}
                    onChange={(e) => {
                      setTeamSearch(e.target.value);
                      debouncedGetInitialTeams(e.target.value);
                    }}
                  />
                </div>
              </div>
              <div>
                {teams?.teamsData?.map((team: any) => {
                  const firstLetter =
                    team?.teamName?.charAt(0).toUpperCase() || "";

                  const svgImage = `
                    <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
                      <rect width="100" height="100" fill="#fff"/>
                      <text x="50" y="50" font-family="Arial, sans-serif" font-size="50" fill="#000" text-anchor="middle" alignment-baseline="central">${firstLetter}</text>
                    </svg>
                  `;

                  const svgSrc = `data:image/svg+xml;base64,${Buffer.from(
                    svgImage
                  ).toString("base64")}`;

                  return (
                    <div
                      key={team.id}
                      className="flex flex-col items-start pt-4"
                    >
                      <div className="flex h-14 justify-between items-center teamIndivitualRow text-white p-2">
                        <div className="flex items-center space-x-2">
                          <div className="profile-pic-container">
                            <Image
                              src={svgSrc}
                              alt={`${teamName} Team Image`}
                              width={40}
                              height={40}
                              className="rounded-full"
                            />
                          </div>
                          <p
                            className="text-white font-semibold flex-grow"
                            onClick={() => handleteamnameClick(team.id)}
                          >
                            {team?.teamName}
                          </p>
                        </div>
                        {!isUserInTeam && (
                          <button
                            className="text-white font-medium text-xs md:text-sm lg:text-base lg:w-[15rem] lg:h-8 dashBoardHeroBtn overflow-auto"
                            onClick={() =>
                              handlesendReq(
                                team?.admin,
                                userId,
                                "User",
                                team?._id
                              )
                            }
                          >
                            <span className="block md:hidden">JOIN NOW</span>
                            <span className="hidden md:block">REQUEST TO JOIN</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              {teams?.totalTeams > teams?.teamsData?.length && (
                <button onClick={loadMoreTeams}>Load More</button>
              )}
            </div>
          )}
          {activeTab === "players" && (
            <div className="teamscrollbar w-[100%] sm:w-[80%] mx-auto">
              <div className="flex flex-col items-start">
                <div className=" flex  h-10 justify-between items-center teamIndivitualRow text-white p-4">
                  <input
                    className="w-full bg-transparent uppercase focus:outline-none text-white"
                    type="text"
                    placeholder="Search..."
                    value={playerSearch}
                    onChange={(e) => {
                      setPlayerSearch(e.target.value);
                      debouncedGetInitialPlayers(e.target.value);
                    }}
                  />
                </div>
              </div>
              <div>
                {players?.playersData?.map((player: any) => (
                  <div
                    key={player?._id}
                    className="flex flex-col items-start pt-4"
                  >
                    <div className="flex sm:h-14 justify-between items-center teamIndivitualRow text-white p-2">
                      <div className="flex items-center space-x-2">
                        <div className={"profilePicContainer"}>
                          <Image
                            src={player?.image}
                            alt="Team Image"
                            layout="fill"
                            objectFit="cover"
                          />
                        </div>
                        <div>
                          <p
                            className="text-white font-semibold"
                          >
                            {player?.name}
                          </p>
                          <p
                            className="text-white font-semibold"
                          >
                            Playing as {player?.valorant_name}
                          </p>
                        </div>
                      </div>
                      {isAdmin && !pendingReceiverIds.includes(player?._id) && (
                        <button
                          className="text-white uppercase font-medium text-xs md:text-sm lg:text-base lg:w-[15rem] lg:h-8 dashBoardHeroBtn overflow-auto"
                          onClick={() =>
                            handlesendReq(
                              player?._id,
                              userId,
                              "Team",
                              userData?.teamId
                            )
                          }
                        >
                          Invite
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              {players?.totalPlayers > players?.playersData?.length && (
                <button onClick={loadMorePlayers}>Load More</button>
              )}
            </div>
          )}
          {activeTab === "Request" && (
            <div className="teamscrollbar w-[100%] sm:w-[80%] mx-auto">
              <div className="flex flex-col items-start">
                <div className=" flex  h-10 justify-between items-center teamIndivitualRow text-white p-4">
                  <input
                    className="w-full bg-transparent focus:outline-none text-white"
                    type="text"
                    placeholder="SEARCH..."
                    value={requestSearch}
                    onChange={(e) => {
                      setRequestSearch(e.target.value);
                      debouncedGetInitialRequests(e.target.value);
                    }}
                  />
                </div>
              </div>
              <div>
                {request?.requestData?.map((req: any) => {
                  const firstLetter =
                    req?.teamId?.teamName?.charAt(0).toUpperCase() || "";

                  const svgImage = `
                    <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
                      <rect width="100" height="100" fill="#fff"/>
                      <text x="50" y="50" font-family="Arial, sans-serif" font-size="50" fill="#000" text-anchor="middle" alignment-baseline="central">${firstLetter}</text>
                    </svg>
                  `;

                  const svgSrc = `data:image/svg+xml;base64,${Buffer.from(
                    svgImage
                  ).toString("base64")}`;

                  return (
                    <div
                      key={req?.teamId?._id}
                      className="flex flex-col items-start pt-4"
                    >
                      <div className="flex h-14 justify-between items-center teamIndivitualRow text-white p-2">
                        <div
                          className="flex items-center space-x-2"
                          onClick={() => handleteamnameClick(req?.teamId?._id)}
                        >
                          <div className="profile-pic-container">
                            <Image
                              src={svgSrc}
                              alt={`${teamName} Team Image`}
                              width={40}
                              height={40}
                              className="rounded-full"
                            />
                          </div>
                          <p className="text-white font-semibold flex-grow">
                            {req?.teamId?.teamName}
                          </p>
                          <span>{req?.teamId?.country}</span>
                        </div>
                        {/* Buttons Container */}
                        {!isUserInTeam && (
                          <div className="flex items-center space-x-2">
                            <button
                              className="text-green-500 font-medium text-xs md:text-sm lg:text-base lg:w-[8rem] lg:h-8 dashBoardHeroBtn overflow-auto"
                              onClick={() => handleApproval(req?._id)}
                            >
                              &#10004;
                            </button>
                            <button
                              className="text-red-500 font-medium text-xs md:text-sm lg:text-base lg:w-[8rem] lg:h-8 dashBoardHeroBtn overflow-auto"
                              onClick={() => handleReject(req?._id)}
                            >
                              &#10006;
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
                {request?.totalRequest > request?.requestData?.length && (
                  <button onClick={loadMoreRequest}>Load More</button>
                )}
              </div>
            </div>
          )}
        </div>
      </main >

      <div className="relative top-16">
        <Modal isOpen={TeamModel} onClose={closeAuthModel}>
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
                    CREATE TEAM
                  </p>
                  <div className="flex justify-center">
                    <p className="purpleDividerModal"></p>
                  </div>
                  <br />
                  <br />
                  <div className=" text-white w-[full] mx-auto">
                    <div className="flex justify-between w-[full]">
                      <p className="text-lg tracking-[0.17em]">Name</p>
                      <input
                        type="text"
                        className="md:w-[full] block w-[100%] mx-2 bg-transparent border-0 placeholder-[#4E4E4E]  border-b-2 pb-2"
                        placeholder="GEMAVERSE"
                        value={teamName}
                        onChange={(e) => setTeamName(e.target.value)}
                      />
                    </div>
                    <br />
                    <div className="flex justify-between w-[full]">
                      <p className="text-lg tracking-[0.17em]">Country</p>
                      <select
                        className="md:w-[60%] block w-[100%] mx-2 bg-black border-0 placeholder-[#4E4E4E]  border-b-2 pb-2"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                      >
                        <option value="India">India</option>
                      </select>
                    </div>

                    <br />
                    <div className="flex justify-between w-[full]">
                      <p className="  text-lg tracking-[0.17em]">ShortName</p>

                      <input
                        type="text"
                        className="md:w-[full] block w-[100%] mx-2 bg-transparent border-0 placeholder-[#4E4E4E]  border-b-2 pb-2"
                        placeholder="GM"
                        value={shortName}
                        onChange={(e) => setShortName(e.target.value)}
                      />
                    </div>
                    <br />
                    <div className="flex justify-between w-[full]">
                      <div className="flex items-center space-x-2 text-lg tracking-[0.17em]">
                        <p>Admin</p>
                        <div className="relative flex items-center">
                          <TiInfoLarge
                            className="text-xl cursor-pointer"
                            onMouseEnter={() => setShowTooltip(true)}
                            onMouseLeave={() => setShowTooltip(false)}
                          />
                          {showTooltip && (
                            // Adjusted to display to the right of the icon
                            <div className="absolute bottom-full py-1 bg-black text-white text-sm rounded flex">
                              MoreInfo
                            </div>
                          )}
                        </div>
                      </div>
                      <select
                        className="md:w-[60%] block w-[100%] mx-2 bg-black border-0  border-b-2 pb-2"
                        value={adminRole}
                        onChange={(e) => setAdminRole(e.target.value)}
                      >
                        <option value="As a admin">As an admin</option>
                        <option value="As a player">As a player</option>
                      </select>
                    </div>

                    <br />
                    <div className="flex justify-between w-[full]">
                      <p className="  text-lg  tracking-[0.17em]">
                        Description
                      </p>
                    </div>
                    <textarea
                      rows={3}
                      className="block p-1 w-full text-sm bg-transparent rounded-lg border border-gray-300 maxlength-250"
                      placeholder="Write your thoughts here..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                    ></textarea>
                  </div>
                  <br />
                  <div className="flex justify-center">
                    <button
                      onClick={handleCreateTeam}
                      className="dashBoardHeroBtn text-white h-10"
                    >
                      CREATE
                    </button>
                  </div>
                  <br />
                </div>
              </div>
            </ModalBody>
          </ModalContent>
        </Modal>
      </div>
    </>
  );
};

export default TeamIndex;
