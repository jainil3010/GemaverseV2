import React, { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Modal, ModalOverlay, ModalContent, ModalBody } from "@chakra-ui/react";
import closeBtn from "../../assets/tipsModalCross.svg";
import modalTop from "../../assets/modalTop.svg";
import { useRouter } from "next/router";
import { AppState } from "@/utils/store";
import { useSelector } from "react-redux";
import { debounce } from "lodash";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Users, UserPlus, Mail, Search, Plus, ChevronRight } from "lucide-react";

const TeamIndex = () => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
  const userId = useSelector((state: AppState) => state.auth.userId);
  const [teamName, setTeamName] = useState("");
  const [country, setCountry] = useState("India");
  const [shortName, setShortName] = useState("");
  const [userData, setUserData] = useState<any>();
  const [adminRole, setAdminRole] = useState("As a admin");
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
      setTeamModel(false);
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
      toast.success("Request sent successfully!");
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
      const nextPage = playerPage + 1;
      setPlayerPage(nextPage);
      const moreTeams = await fetchPlayers(nextPage);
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
      const nextPage = requestPage + 1;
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

  const tabs = [
    { id: "Teams", label: "Teams", icon: Users, count: teams.totalTeams },
    { id: "players", label: "Players", icon: UserPlus, count: players.totalPlayers },
    { id: "Request", label: "Requests", icon: Mail, count: request.totalRequest },
  ];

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

      <div className="px-4 md:px-8 lg:px-16 py-6">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/30 to-cyan-500/30 flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-300" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Find Teammates</h1>
                <p className="text-sm text-gray-400">Connect with players and build your team</p>
              </div>
            </div>

            {isUserInTeam ? (
              <button
                className="btn-modern-primary flex items-center gap-2"
                onClick={() => handleteamnameClick(userData.teamId)}
              >
                <Users className="w-4 h-4" />
                My Team
              </button>
            ) : (
              <button
                className="btn-modern-primary flex items-center gap-2"
                onClick={() => {
                  if (!userData?.premium) {
                    toast.error("Premium required to create a team");
                    return;
                  }
                  setTeamModel(true)
                }}
              >
                <Plus className="w-4 h-4" />
                Create Team
              </button>
            )}
          </div>

          {/* Tab Navigation */}
          <div className="tabs-modern mb-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`tab-modern flex items-center gap-2 ${activeTab === tab.id ? "tab-modern-active" : ""
                  }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
                {tab.count > 0 && (
                  <span className="px-2 py-0.5 text-xs rounded-full bg-white/10">
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="scrollbar-modern">
            {/* Teams Tab */}
            {activeTab === "Teams" && (
              <div className="space-y-4">
                {/* Search */}
                <div className="input-modern flex items-center gap-3">
                  <Search className="w-5 h-5 text-gray-400" />
                  <input
                    className="bg-transparent w-full focus:outline-none text-white placeholder-gray-400"
                    type="text"
                    placeholder="Search teams..."
                    value={teamSearch}
                    onChange={(e) => {
                      setTeamSearch(e.target.value);
                      debouncedGetInitialTeams(e.target.value);
                    }}
                  />
                </div>

                {/* Team List */}
                <div className="space-y-3">
                  {teams?.teamsData?.map((team: any, index: number) => {
                    const firstLetter = team?.teamName?.charAt(0).toUpperCase() || "";
                    const svgImage = `
                      <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
                        <defs>
                          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style="stop-color:#9333ea;stop-opacity:1" />
                            <stop offset="100%" style="stop-color:#06b6d4;stop-opacity:1" />
                          </linearGradient>
                        </defs>
                        <rect width="100" height="100" fill="url(#grad)"/>
                        <text x="50" y="50" font-family="Arial, sans-serif" font-size="40" font-weight="bold" fill="#fff" text-anchor="middle" alignment-baseline="central">${firstLetter}</text>
                      </svg>
                    `;
                    const svgSrc = `data:image/svg+xml;base64,${Buffer.from(svgImage).toString("base64")}`;

                    return (
                      <div
                        key={team.id || index}
                        className="list-item-modern flex items-center justify-between gap-4 animate-fade-in-up"
                        style={{ animationDelay: `${index * 0.05}s` }}
                      >
                        <div
                          className="flex items-center gap-4 cursor-pointer flex-1"
                          onClick={() => handleteamnameClick(team.id)}
                        >
                          <Image
                            src={svgSrc}
                            alt={`${team?.teamName} Team`}
                            width={48}
                            height={48}
                            className="rounded-xl"
                          />
                          <div>
                            <p className="text-white font-semibold hover:text-purple-300 transition-colors">
                              {team?.teamName}
                            </p>
                            <p className="text-sm text-gray-400">{team?.shortName}</p>
                          </div>
                        </div>
                        {!isUserInTeam && (
                          <button
                            className="btn-modern-secondary text-sm flex items-center gap-2"
                            onClick={() =>
                              handlesendReq(team?.admin, userId, "User", team?._id)
                            }
                          >
                            <span className="hidden md:inline">Request to Join</span>
                            <span className="md:hidden">Join</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>

                {teams?.totalTeams > teams?.teamsData?.length && (
                  <button
                    onClick={loadMoreTeams}
                    className="btn-modern-secondary w-full mt-4"
                  >
                    Load More Teams
                  </button>
                )}
              </div>
            )}

            {/* Players Tab */}
            {activeTab === "players" && (
              <div className="space-y-4">
                {/* Search */}
                <div className="input-modern flex items-center gap-3">
                  <Search className="w-5 h-5 text-gray-400" />
                  <input
                    className="bg-transparent w-full focus:outline-none text-white placeholder-gray-400"
                    type="text"
                    placeholder="Search players..."
                    value={playerSearch}
                    onChange={(e) => {
                      setPlayerSearch(e.target.value);
                      debouncedGetInitialPlayers(e.target.value);
                    }}
                  />
                </div>

                {/* Player List */}
                <div className="space-y-3">
                  {players?.playersData?.map((player: any, index: number) => (
                    <div
                      key={player?._id}
                      className="list-item-modern flex items-center justify-between gap-4 animate-fade-in-up"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <div className="flex items-center gap-4">
                        <div className="relative w-12 h-12 rounded-xl overflow-hidden">
                          <Image
                            src={player?.image}
                            alt="Player"
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <p className="text-white font-semibold">{player?.name}</p>
                          <p className="text-sm text-purple-300">
                            {player?.valorant_name}
                          </p>
                        </div>
                      </div>
                      {isAdmin && !pendingReceiverIds.includes(player?._id) && (
                        <button
                          className="btn-modern-primary text-sm"
                          onClick={() =>
                            handlesendReq(player?._id, userId, "Team", userData?.teamId)
                          }
                        >
                          Invite
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                {players?.totalPlayers > players?.playersData?.length && (
                  <button
                    onClick={loadMorePlayers}
                    className="btn-modern-secondary w-full mt-4"
                  >
                    Load More Players
                  </button>
                )}
              </div>
            )}

            {/* Requests Tab */}
            {activeTab === "Request" && (
              <div className="space-y-4">
                {/* Search */}
                <div className="input-modern flex items-center gap-3">
                  <Search className="w-5 h-5 text-gray-400" />
                  <input
                    className="bg-transparent w-full focus:outline-none text-white placeholder-gray-400"
                    type="text"
                    placeholder="Search requests..."
                    value={requestSearch}
                    onChange={(e) => {
                      setRequestSearch(e.target.value);
                      debouncedGetInitialRequests(e.target.value);
                    }}
                  />
                </div>

                {/* Request List */}
                <div className="space-y-3">
                  {request?.requestData?.map((req: any, index: number) => {
                    const firstLetter = req?.teamId?.teamName?.charAt(0).toUpperCase() || "";
                    const svgImage = `
                      <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
                        <defs>
                          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style="stop-color:#9333ea;stop-opacity:1" />
                            <stop offset="100%" style="stop-color:#06b6d4;stop-opacity:1" />
                          </linearGradient>
                        </defs>
                        <rect width="100" height="100" fill="url(#grad)"/>
                        <text x="50" y="50" font-family="Arial, sans-serif" font-size="40" font-weight="bold" fill="#fff" text-anchor="middle" alignment-baseline="central">${firstLetter}</text>
                      </svg>
                    `;
                    const svgSrc = `data:image/svg+xml;base64,${Buffer.from(svgImage).toString("base64")}`;

                    return (
                      <div
                        key={req?.teamId?._id || index}
                        className="list-item-modern flex items-center justify-between gap-4 animate-fade-in-up"
                        style={{ animationDelay: `${index * 0.05}s` }}
                      >
                        <div
                          className="flex items-center gap-4 cursor-pointer"
                          onClick={() => handleteamnameClick(req?.teamId?._id)}
                        >
                          <Image
                            src={svgSrc}
                            alt={`${req?.teamId?.teamName} Team`}
                            width={48}
                            height={48}
                            className="rounded-xl"
                          />
                          <div>
                            <p className="text-white font-semibold hover:text-purple-300 transition-colors">
                              {req?.teamId?.teamName}
                            </p>
                            <p className="text-sm text-gray-400">{req?.teamId?.country}</p>
                          </div>
                        </div>
                        {!isUserInTeam && (
                          <div className="action-buttons-modern">
                            <button
                              className="btn-accept-modern"
                              onClick={() => handleApproval(req?._id)}
                            >
                              Accept
                            </button>
                            <button
                              className="btn-reject-modern"
                              onClick={() => handleReject(req?._id)}
                            >
                              Decline
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {request?.totalRequest > request?.requestData?.length && (
                  <button
                    onClick={loadMoreRequest}
                    className="btn-modern-secondary w-full mt-4"
                  >
                    Load More Requests
                  </button>
                )}

                {request?.requestData?.length === 0 && (
                  <div className="text-center py-12">
                    <Mail className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                    <p className="text-gray-400">No pending requests</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Create Team Modal */}
      <Modal isOpen={TeamModel} onClose={closeAuthModel}>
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
              <Image src={closeBtn} alt="" quality={100} className="w-5 h-5" />
            </div>
          </div>
          <ModalBody className="pb-8">
            <div className="text-center mb-6">
              <h2 className="gradient-text text-2xl font-bold mb-2">CREATE TEAM</h2>
              <div className="flex justify-center">
                <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full" />
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label className="text-sm text-gray-400 mb-2 block">Team Name</label>
                <input
                  type="text"
                  className="modal-input-modern w-full"
                  placeholder="Enter team name"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-2 block">Country</label>
                <select
                  className="modal-input-modern w-full bg-transparent"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                >
                  <option value="India" className="bg-[#1a1a1a]">India</option>
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-2 block">Short Name / Tag</label>
                <input
                  type="text"
                  className="modal-input-modern w-full"
                  placeholder="e.g., GV"
                  value={shortName}
                  onChange={(e) => setShortName(e.target.value)}
                />
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-2 block">Your Role</label>
                <select
                  className="modal-input-modern w-full bg-transparent"
                  value={adminRole}
                  onChange={(e) => setAdminRole(e.target.value)}
                >
                  <option value="As a admin" className="bg-[#1a1a1a]">As an Admin</option>
                  <option value="As a player" className="bg-[#1a1a1a]">As a Player</option>
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-2 block">Description</label>
                <textarea
                  rows={3}
                  className="modal-input-modern w-full resize-none"
                  placeholder="Tell us about your team..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <button
                onClick={handleCreateTeam}
                className="btn-modern-primary w-full mt-4"
              >
                Create Team
              </button>
            </div>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};

export default TeamIndex;
