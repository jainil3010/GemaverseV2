import React, { useEffect, useState } from "react";
import Image from "next/image";
import { NextRouter, useRouter } from "next/router";
import { useSelector } from "react-redux";
import { AppState } from "@/utils/store";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { apiFetch, apiFetchVoid } from "@/lib/api";
import { Users, Shield, Gamepad2, Trophy, UserCheck, Clock, Check, X } from "lucide-react";

const Teamindexcomp = () => {
  const router: NextRouter = useRouter();
  const userId = useSelector((state: AppState) => state.auth.userId);
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
  const [UserData, setUserData] = useState<any>(null);
  const [teamData, setTeamData] = useState<any>(null);
  const [allReq, setAllReq] = useState<any>([]);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const data = await apiFetch<any>(`/user/getuserdata?uid=${userId}`);
        setUserData(data);
      } catch (error) {
        console.error("Error fetching users data:", error);
      }
    };
    fetchUserData();
  }, [userId]);

  useEffect(() => {
    const fetchteamData = async () => {
      if (router.query.Id != null) {
        const data = await apiFetch<any>(`/team/teamPage/${router.query.Id}`);
        fetchRequest(data?.admin?._id);
        setTeamData(data);
      }
    };
    const fetchRequest = async (id: any) => {
      try {
        const data = await apiFetch<any>(`/team/teamrequests/${id}`);
        setAllReq(data?.requests);
      } catch (error) {
        console.log(error, "Error fetching Player Data");
      }
    };

    fetchteamData();
  }, [router.query.Id]);

  const handleApproval = async (Id: any) => {
    try {
      await apiFetchVoid(`/team/approveJoinRequest/${Id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
      });
      toast.success("Successfully Accepted");
      // Refresh data
      if (router.query.Id) {
        const data = await apiFetch<any>(`/team/teamPage/${router.query.Id}`);
        setTeamData(data);
        const reqData = await apiFetch<any>(`/team/teamrequests/${data?.admin?._id}`);
        setAllReq(reqData?.requests);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleReject = async (Id: any) => {
    try {
      await apiFetchVoid(`/team/rejectJoinRequest/${Id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
      });
      toast.success("Successfully Rejected");
      // Refresh data
      if (router.query.Id) {
        const data = await apiFetch<any>(`/team/teamPage/${router.query.Id}`);
        setTeamData(data);
        const reqData = await apiFetch<any>(`/team/teamrequests/${data?.admin?._id}`);
        setAllReq(reqData?.requests);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: Users },
    { id: "Matches", label: "Matches", icon: Trophy },
    { id: "Req", label: "Requests", icon: Clock, count: allReq?.length || 0 },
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
          {/* Hero Banner */}
          <div className="hero-banner-modern p-8 md:p-12 mb-8 relative overflow-hidden">
            {/* Background Gradient Orbs */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-500/20 rounded-full blur-3xl" />

            <div className="relative z-10 text-center">
              {/* Team Avatar */}
              <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-4xl font-bold text-white shadow-lg shadow-purple-500/30">
                {teamData?.teamName?.charAt(0).toUpperCase() || "T"}
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                {teamData?.teamName || "Team Name"}
              </h1>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 rounded-full text-gray-300 text-sm">
                <span className="text-purple-300 font-semibold">{teamData?.shortName}</span>
                <span className="w-1 h-1 bg-gray-500 rounded-full" />
                <span>{teamData?.country || "India"}</span>
              </div>

              {/* Team Stats */}
              <div className="flex justify-center gap-8 mt-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-white">{teamData?.members?.length || 0}</p>
                  <p className="text-xs text-gray-400 uppercase tracking-wider">Players</p>
                </div>
                <div className="w-px h-12 bg-white/10" />
                <div className="text-center">
                  <p className="text-2xl font-bold text-white">0</p>
                  <p className="text-xs text-gray-400 uppercase tracking-wider">Matches</p>
                </div>
                <div className="w-px h-12 bg-white/10" />
                <div className="text-center">
                  <p className="text-2xl font-bold text-white">0</p>
                  <p className="text-xs text-gray-400 uppercase tracking-wider">Wins</p>
                </div>
              </div>
            </div>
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
                {tab.count !== undefined && tab.count > 0 && (
                  <span className="px-2 py-0.5 text-xs rounded-full bg-purple-500/30 text-purple-300">
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="scrollbar-modern">
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                {/* Players Section */}
                <div className="team-section-modern">
                  <div className="section-header-modern">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/30 to-cyan-500/30 flex items-center justify-center">
                      <Gamepad2 className="w-5 h-5 text-purple-300" />
                    </div>
                    <h2>Players</h2>
                    <div className="section-divider-modern" />
                  </div>

                  <div className="space-y-3">
                    {teamData?.members?.map((player: any, index: number) => (
                      <div
                        key={player._id}
                        className="team-member-card animate-fade-in-up"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <div className="flex items-center gap-4">
                          <div className="relative">
                            <Image
                              src={player?.image}
                              alt={player?.name}
                              width={48}
                              height={48}
                              className="rounded-xl object-cover"
                            />
                            {player?._id === teamData?.admin?._id && (
                              <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full flex items-center justify-center">
                                <Shield className="w-3 h-3 text-white" />
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="text-white font-semibold">{player?.name}</p>
                            <p className="text-sm text-purple-300">{player?.valorant_name}</p>
                          </div>
                        </div>
                        {player?._id === teamData?.admin?._id && UserData?._id === teamData?.admin?._id && (
                          <span className="badge-modern text-xs">Admin</span>
                        )}
                      </div>
                    ))}

                    {(!teamData?.members || teamData?.members?.length === 0) && (
                      <div className="text-center py-8">
                        <Users className="w-12 h-12 text-gray-500 mx-auto mb-3" />
                        <p className="text-gray-400">No players yet</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Admin Section */}
                <div className="team-section-modern">
                  <div className="section-header-modern">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/30 to-cyan-500/30 flex items-center justify-center">
                      <Shield className="w-5 h-5 text-purple-300" />
                    </div>
                    <h2>Team Admin</h2>
                    <div className="section-divider-modern" />
                  </div>

                  {teamData?.admin && (
                    <div className="team-member-card">
                      <div className="flex items-center gap-4">
                        <div className="avatar-modern">
                          <Image
                            src={teamData?.admin?.image}
                            alt={teamData?.admin?.name}
                            width={48}
                            height={48}
                            className="rounded-xl object-cover"
                          />
                        </div>
                        <div>
                          <p className="text-white font-semibold">{teamData?.admin?.name}</p>
                          <p className="text-sm text-purple-300">{teamData?.admin?.valorant_name}</p>
                        </div>
                      </div>
                      <span className="badge-modern bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border-purple-500/40">
                        <Shield className="w-3 h-3" />
                        Admin
                      </span>
                    </div>
                  )}
                </div>

                {/* Coach Section */}
                <div className="team-section-modern">
                  <div className="section-header-modern">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/30 to-cyan-500/30 flex items-center justify-center">
                      <UserCheck className="w-5 h-5 text-purple-300" />
                    </div>
                    <h2>Coach</h2>
                    <div className="section-divider-modern" />
                  </div>

                  {teamData?.coach ? (
                    <div className="team-member-card">
                      <div className="flex items-center gap-4">
                        <Image
                          src={teamData?.coach?.image}
                          alt={teamData?.coach?.name}
                          width={48}
                          height={48}
                          className="rounded-xl object-cover"
                        />
                        <div>
                          <p className="text-white font-semibold">{teamData?.coach?.name}</p>
                          <p className="text-sm text-purple-300">{teamData?.coach?.valorant_name}</p>
                        </div>
                      </div>
                      <span className="badge-modern">Coach</span>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <UserCheck className="w-12 h-12 text-gray-500 mx-auto mb-3" />
                      <p className="text-gray-400">No coach assigned</p>
                    </div>
                  )}
                </div>

                {/* Description Section */}
                {teamData?.description && (
                  <div className="team-section-modern">
                    <div className="section-header-modern">
                      <h2 className="text-white text-lg font-semibold">About</h2>
                      <div className="section-divider-modern" />
                    </div>
                    <p className="text-gray-300 leading-relaxed">{teamData?.description}</p>
                  </div>
                )}
              </div>
            )}

            {/* Matches Tab */}
            {activeTab === "Matches" && (
              <div className="team-section-modern">
                <div className="text-center py-12">
                  <Trophy className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">No Matches Yet</h3>
                  <p className="text-gray-400">Match history will appear here once you start competing</p>
                </div>
              </div>
            )}

            {/* Requests Tab */}
            {activeTab === "Req" && (
              <div className="space-y-4">
                {allReq?.length > 0 ? (
                  allReq.map((req: any, index: number) => (
                    <div
                      key={req?.sender[0]?._id || index}
                      className="list-item-modern flex items-center justify-between gap-4 animate-fade-in-up"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="flex items-center gap-4">
                        <Image
                          src={req?.sender[0]?.image}
                          alt={req?.sender[0]?.name}
                          width={48}
                          height={48}
                          className="rounded-xl object-cover"
                        />
                        <div>
                          <p className="text-white font-semibold">{req?.sender[0]?.name}</p>
                          <p className="text-sm text-purple-300">{req?.sender[0]?.valorant_name}</p>
                        </div>
                      </div>

                      <div className="action-buttons-modern">
                        <button
                          className="btn-accept-modern flex items-center gap-2"
                          onClick={() => handleApproval(req?._id)}
                        >
                          <Check className="w-4 h-4" />
                          <span className="hidden sm:inline">Accept</span>
                        </button>
                        <button
                          className="btn-reject-modern flex items-center gap-2"
                          onClick={() => handleReject(req?._id)}
                        >
                          <X className="w-4 h-4" />
                          <span className="hidden sm:inline">Decline</span>
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="team-section-modern">
                    <div className="text-center py-12">
                      <Clock className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                      <h3 className="text-xl font-semibold text-white mb-2">No Pending Requests</h3>
                      <p className="text-gray-400">Join requests will appear here</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Teamindexcomp;
