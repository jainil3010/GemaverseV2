import React, { useEffect, useState } from "react";
import Image from "next/image";
import { NextRouter, useRouter } from "next/router";
import { useSelector } from "react-redux";
import { AppState } from "@/utils/store";
import { Img } from "@chakra-ui/react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Teamindexcomp = () => {
  const router: NextRouter = useRouter();
  const userId = useSelector((state: AppState) => state.auth.userId);
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
  const [UserData, setUserData] = useState<any>(null);
  const [teamData, setTeamData] = useState<any>(null);
  const [allReq, setAllReq] = useState<any>([]);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/user/getuserdata?uid=${userId}`
        );
        if (response.ok) {
          const data = await response.json();
          setUserData(data);
        } else {
          console.error("Error fetching users data:", response.status);
        }
      } catch (error) {
        console.error("Error fetching users data:", error);
      }
    };
    fetchUserData();
  }, [API_BASE_URL, userId]);

  useEffect(() => {
    const fetchteamData = async () => {
      if (router.query.Id != null) {
        const teamData = await fetch(
          `${API_BASE_URL}/team/teamPage/${router.query.Id}`
        );

        if (teamData.ok) {
          const data = await teamData.json();
          fetchRequest(data?.admin?._id);
          setTeamData(data);
        }
      }
    };
    const fetchRequest = async (id: any) => {
      try {
        const response = await fetch(`${API_BASE_URL}/team/teamrequests/${id}`);
        if (response.ok) {
          const data = await response.json();
          setAllReq(data?.requests);
        }
      } catch (error) {
        console.log(error, "Error fetching Player Data");
      }
    };

    fetchteamData();
  }, [router.query.Id, API_BASE_URL]);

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
    } catch (error) {
      console.log(error);
    }
  };

  // const fileInputRef = React.useRef(null);

  // // Function to trigger the file input click event
  // const handleUploadClick = () => {
  //   // fileInputRef.current.click();
  // };

  const [activeTab, setActiveTab] = useState("overview");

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
      <div className="flex-1">
        <div className="mt-5">
          <div
            className="relative bg-cover bg-center h-80"
            style={{ backgroundImage: "url('@/assets/agentHeroStats2.png')" }}
          >
            <div className="absolute inset-0 bg-slate-800 opacity-50"></div>

            <div className="relative flex items-center justify-center h-full">
              <div className="text-center text-white">
                <h1 className="text-4xl font-bold">
                  Welcome to the Team {teamData?.teamName}
                </h1>
                <br />
                <p className="text-xl">{teamData?.shortName}</p>
              </div>
            </div>

            {/* <input
              ref={fileInputRef}
              type="file"
              className="absolute opacity-0 w-0 h-0"
              onChange={(event) => {
                console.log(event.target.files);
              }}
            />
            <button
              type="button"
              className="absolute right-0 top-0 m-4 border bg-blue-700 text-white font-bold py-2 px-4 rounded flex items-center justify-center"
              onClick={handleUploadClick}
            >
              <RxUpload />
            </button> */}
          </div>

          <main className="flex-1 ">
            {/* Tab navigation */}

            <nav className="">
              <div className="container flex flex-wrap justify-between w80percent items-center mx-auto ">
                <div className="w-full md:w-auto">
                  <ul className="flex flex-wrap montestratFont font-semibold text-lg uppercase soloChallengeHeader  mt-4 md:flex-row space-x-2">
                    <li
                      className={` ${
                        activeTab === "overview"
                          ? "text-[#BFC6CC]"
                          : "text-gray-500  "
                      }`}
                    >
                      <button onClick={() => setActiveTab("overview")}>
                        OVERVIEW
                      </button>
                    </li>
                    <li className="text-gray-500	">|</li>

                    <li
                      className={` ${
                        activeTab === "Matches"
                          ? "text-[#BFC6CC]"
                          : "text-gray-500"
                      }`}
                    >
                      <button onClick={() => setActiveTab("Matches")}>
                        MATCHES
                      </button>
                    </li>
                    <li className="text-gray-500	">|</li>
                    <li
                      className={`${
                        activeTab === "Req" ? "text-[#BFC6CC]" : "text-gray-500"
                      }`}
                    >
                      <button onClick={() => setActiveTab("Req")}>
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
              {activeTab === "overview" && (
                <div className="text-white">
                  <main className="">
                    {/* player section  */}
                    <section className="mb-10 ">
                      <div className="flex flex-col lg:flex-row">
                        <div className="flex text-2xl mb-6 ">PLAYERS</div>
                        <div className="flex flex-col  justify-between w80percent mx-auto">
                          {teamData?.members?.map((player: any) => (
                            <div
                              key={player._id}
                              className="flex flex-col md:flex-row md:items-center justify-between mb-4 "
                            >
                              <div className="flex items-center mb-2 md:mb-0 ">
                                <Img
                                  className="bg-blue-500 w-10 h-10 flex items-center justify-center rounded-full text-lg font-medium mr-2"
                                  src={player?.image}
                                ></Img>
                                <div>
                                  <p className="font-bold">{player?.name}</p>
                                  <p>{player.valorant_name}</p>
                                </div>
                              </div>

                              {/* <div className="flex items-center">
                                <span className="mr-2">IN</span>
                              </div> */}
                              {player?._id === teamData?.admin?._id && (
                                <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
                                  Remove
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </section>

                    {/* admin section */}
                    <section className="mb-10 ">
                      <div className="flex flex-col lg:flex-row">
                        <div className="flex text-2xl mb-6 mx-3 ">ADMIN</div>
                        <div className="flex flex-col  justify-between w80percent mx-auto">
                          <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                            <div className="flex items-center mb-2 md:mb-0 ">
                              <Img
                                className="bg-blue-500 w-10 h-10 flex items-center justify-center rounded-full text-lg font-medium mr-2"
                                src={teamData?.admin?.image}
                              ></Img>
                              <div>
                                <p className="font-bold">
                                  {teamData?.admin?.name}
                                </p>
                                <p>{teamData?.admin?.valorant_name}</p>
                              </div>
                            </div>
                            {/* <div className="flex items-center">
                              <span className="mr-2">IN</span>
                            </div> */}
                          </div>
                        </div>
                      </div>
                    </section>
                    <section className="mb-10 ">
                      <div className="flex flex-col lg:flex-row">
                        <div className="flex text-2xl mb-6 mx-3 ">Coach</div>
                        <div className="flex flex-col  justify-between w80percent mx-auto">
                          <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                            <div className="flex items-center mb-2 md:mb-0 ">
                              {teamData?.coach != null && (
                                <Img
                                  className="bg-blue-500 w-10 h-10 flex items-center justify-center rounded-full text-lg font-medium mr-2"
                                  src={teamData?.coach?.image}
                                />
                              )}
                              <div>
                                {teamData?.coach != null ? (
                                  <p className="font-bold">
                                    {teamData?.coach?.name}
                                  </p>
                                ) : (
                                  <p className="font-bold">None</p>
                                )}

                                <p>{teamData?.coach?.valorant_name}</p>
                              </div>
                            </div>
                            {/* <div className="flex items-center">
                              <span className="mr-2">IN</span>
                            </div> */}
                          </div>
                        </div>
                      </div>
                    </section>
                  </main>
                </div>
              )}
              {activeTab === "Matches" && (
                <div className="text-white">No Data Available</div>
              )}
              {activeTab === "Req" && (
                <div>
                  {allReq?.map((req: any) => {
                    return (
                      <div
                        key={req?.sender[0]?._id}
                        className="flex flex-col items-start pt-4"
                      >
                        <div className="flex h-14 justify-between items-center teamIndivitualRow text-white p-2">
                          <div className="flex items-center space-x-2">
                            <div className="profile-pic-container">
                              <Image
                                src={req?.sender[0]?.image}
                                alt={`User Image`}
                                width={40}
                                height={40}
                                className="rounded-full"
                              />
                            </div>
                            <p className="text-white font-semibold flex-grow">
                              {req?.sender[0]?.name}
                            </p>
                            <p className="text-white font-semibold flex-grow">
                              {req?.sender[0]?.valorant_name}
                            </p>
                          </div>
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
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </>
  );
};
export default Teamindexcomp;
