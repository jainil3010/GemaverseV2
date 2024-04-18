import React, { useCallback, useEffect, useState } from "react";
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
  const [admin, setAdmin] = useState("");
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

  const fetchTeams = async (page: number, search: string = "") => {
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
  };

  const fetchPlayers = async (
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
  };

  const fetchRequest = async (page: number, search: string = "") => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/team/allrequests/${userId}?page=${page}&pageSize=${pageSize}&search=${search}`
      );
      const data = await response.json();
      return data;
    } catch (error) {
      console.log(error, "Error fetching Player Data");
    }
  };

  const debouncedGetInitialTeams = useCallback(
    debounce((search) => {
      getInitialTeams(search);
    }, 1000),
    []
  );

  const debouncedGetInitialPlayers = useCallback(
    debounce((search) => {
      getInitialPlayers(search);
    }, 1000),
    []
  );

  const debouncedGetInitialRequests = useCallback(
    debounce((search) => {
      getInitialRequest(search);
    }, 1000),
    []
  );

  const getInitialTeams = async (search: string) => {
    const initialTeams = await fetchTeams(teamPage, search);
    setTeams({
      totalTeams: initialTeams?.totalTeams,
      teamsData: initialTeams?.teams,
    });
  };
  const getInitialPlayers = async (search: string) => {
    const initialPlayers = await fetchPlayers(playerPage, search);
    setPlayers({
      totalPlayers: initialPlayers?.totalCount,
      playersData: initialPlayers?.users,
    });
  };
  const getInitialRequest = async (search: string) => {
    const initialRequests = await fetchRequest(requestPage, search);
    setRequest({
      totalRequest: initialRequests?.totalReq,
      requestData: initialRequests?.requests,
    });
  };

  useEffect(() => {
    getInitialTeams("");
    getInitialPlayers("");
    getInitialRequest("");
  }, []);

  const openAuthModel = () => {
    setTeamModel(true);
  };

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

      const data = await response.json();
      console.log("Team created successfully", data);
      toast.success("Team created successfully!");
    } catch (error) {
      console.error("Error creating Team", error);
      toast.error(`Error creating team`);
    }
  };

  const [isUserInTeam, setIsUserInTeam] = useState(false);

  useEffect(() => {
    checkIfUserIsInTeam();
  }, [userId]);

  const checkIfUserIsInTeam = async () => {
    // Here you replace this with a real API call to your backend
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
      setIsUserInTeam(data.isUserInTeam);
    } catch (error) {
      console.error("Error checking user team status:", error);
    }
  };

  const router = useRouter();

  const handleteamnameClick = () => {
    router.push("/dashboard/TeamComp");
  };

  const closeAuthModel = () => {
    setTeamModel(false);
  };

  const loadMoreTeams = async () => {
    try {
      const nextPage = teamPage + 1;
      setTeamPage(nextPage);
      const moreTeams = await fetchTeams(nextPage);
      console.log(moreTeams);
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
      <div className="flex  mx-auto w80percent justify-end">
        <button
          className="text-white montestratFont text-xs md:text-base lg:w-[11rem] lg:h-8 dashBoardHeroBtn mb-2"
          onClick={openAuthModel}
        >
          CREATE TEAM
        </button>
      </div>

      <main className="flex-1 ">
        {/* Tab navigation */}
        <nav className="">
          <div className="flex flex-wrap justify-between mx-auto w80percent mb-6 md:mb-2 ">
            <div className="w-full md:w-auto">
              <ul className="flex flex-wrap montestratFont font-semibold text-lg uppercase soloChallengeHeader mt-4 md:flex-row space-x-2">
                <li
                  className={`${
                    activeTab === "Teams" ? "text-[#BFC6CC]" : "text-gray-500"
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
                  className={` ${
                    activeTab === "players" ? "text-[#BFC6CC]" : "text-gray-500"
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
                  className={`mr-2 ${
                    activeTab === "Request" ? "text-[#BFC6CC]" : "text-gray-500"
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
        <div className="w80percent items-center mx-auto">
          {activeTab === "Teams" && (
            <div>
              <div className="flex flex-col items-start">
                <div className=" flex  h-10 justify-between items-center teamIndivitualRow text-white p-4">
                  <input
                    className="w-full bg-transparent focus:outline-none text-white"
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
                            onClick={() => handleteamnameClick()}
                          >
                            {team?.teamName}
                          </p>
                          <span>{team.country}</span>
                        </div>
                        {!isUserInTeam && (
                          <button className="text-white font-medium text-xs md:text-sm lg:text-base lg:w-[15rem] lg:h-8 dashBoardHeroBtn overflow-auto">
                            REQUEST TO JOIN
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
            <div>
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
                {players?.playersData?.map((team: any) => (
                  <div
                    key={team?.id}
                    className="flex flex-col items-start pt-4"
                  >
                    <div className="flex h-14 justify-between items-center teamIndivitualRow text-white p-2">
                      <div className="flex items-center space-x-2">
                        <div className={"profilePicContainer"}>
                          <Image
                            src={team?.image}
                            alt="Team Image"
                            layout="fill"
                            objectFit="cover"
                          />
                        </div>
                        <p
                          className="text-white font-semibold flex-grow"
                          onClick={() => handleteamnameClick()}
                        >
                          {team?.name}
                        </p>
                        <p
                          className="text-white font-semibold flex-grow"
                          onClick={() => handleteamnameClick()}
                        >
                          {team?.valorant_name}
                        </p>
                      </div>
                      {!isUserInTeam && (
                        <button className="text-white font-medium text-xs md:text-sm lg:text-base lg:w-[15rem] lg:h-8 dashBoardHeroBtn overflow-auto">
                          REQUEST TO JOIN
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
            <div>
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
                {request?.requestData?.map((team: any) => {
                  const firstLetter =
                    team?.teamId?.teamName?.charAt(0).toUpperCase() || "";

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
                      key={team?.teamId?.id}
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
                            onClick={() => handleteamnameClick()}
                          >
                            {team?.teamId?.teamName}
                          </p>
                          <span>{team?.teamId?.country}</span>
                        </div>
                        {/* Buttons Container */}
                        <div className="flex items-center space-x-2">
                          <button className="text-green-500 font-medium text-xs md:text-sm lg:text-base lg:w-[8rem] lg:h-8 dashBoardHeroBtn overflow-auto">
                            &#10004;
                          </button>
                          <button className="text-red-500 font-medium text-xs md:text-sm lg:text-base lg:w-[8rem] lg:h-8 dashBoardHeroBtn overflow-auto">
                            &#10006;
                          </button>
                        </div>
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
      </main>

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

      {/* extra */}
      <div className=".soloTournamentHold flex flex-wrap justify-between mx-auto w80percent mb-6 md:mb-2 invisible">
        <div className="soloTournamentIndivitualCard text-white montestratFont text-sm p-2 overflow-hidden">
          <div className="flex justify-between items-center">
            <div className="logoContainer">
              <Image
                src=""
                alt="Picture of the author"
                height={100}
                width={100}
                className="w-10 h-10 object-cover"
              ></Image>
            </div>
            <p className="rounded-full h-6 text-black uppercase bg-sky-500 p-2 flex items-center text-xs mt-1 mb-1">
              UPCOMING
            </p>
          </div>
          <div className="imageContainer flex justify-center items-center">
            <Image
              src=""
              alt="Picture of the author"
              className="bg-white object-cover"
            ></Image>
          </div>
          <div className="flex justify-between items-end mt-2">
            <div className="text-gray-500">
              <h3 className="text-lg">Tournament Name</h3>
              <h5 className="text-sm">30 teams participated</h5>
              <p className="py-1">Start in: 00:45:05</p>
            </div>

            <button className="text-white w-22 h-7 montestratFont text-xs md:text-base lg:w-[6rem] lg:h-6 dashBoardHeroBtn mb-2">
              JOIN
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default TeamIndex;
