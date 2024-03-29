import React, { useEffect, useState } from "react";
import Image from "next/image";
import CHchallengeVallorant from "@/assets/CHchallengeVallorant.png";
import dashboardProfileIcon from "@/assets/dashboardProfileIcon.png";
import { background } from "@chakra-ui/react";
import { color } from "framer-motion";
import { Modal, ModalOverlay, ModalContent, ModalBody } from "@chakra-ui/react";
import closeBtn from "../../assets/tipsModalCross.svg";
import modalTop from "../../assets/modalTop.svg";
import { useRouter } from "next/router";
import Link from "next/link";
import { AppState } from "@/utils/store";
import { useSelector } from "react-redux";

const TeamIndex = () => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
  const userId = useSelector((state: AppState) => state.auth.userId);
  const [teamName, setTeamName] = useState("");
  const [country, setCountry] = useState("");
  const [shortName, setShortName] = useState("");
  const [admin, setAdmin] = useState("");
  const [adminRole, setAdminRole] = useState("");
  const [description, setDescription] = useState("");

  const [TeamModel, setTeamModel] = useState(false);

  const [activeTab, setActiveTab] = useState("Teams");

  const openAuthModel = () => {
    setTeamModel(true);
  };

  const handleCreateTeam = async () => {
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
    } catch (error) {
      console.error("Error creating Team", error);
    }
  };

  const [isUserInTeam, setIsUserInTeam] = useState(false);

  useEffect(() => {
    // Check if user is in a team when component mounts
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
    router.push("/dashboard/TeamComp"); // Replace '/your-target-page' with the path you want to navigate to
  };

  const closeAuthModel = () => {
    setTeamModel(false);
  };

  const [teams, setTeams] = useState([
    {
      id: 1,
      name: "TEAMNAME",
      countryFlag: "🇮🇳",
      imageUrl: { dashboardProfileIcon },
    },
    {
      id: 2,
      name: "TEAMNAME",
      countryFlag: "🇮🇳",
      imageUrl: { dashboardProfileIcon },
    },
  ]);

  return (
    <>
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
                    activeTab === "Request"
                      ? "text-blue-500 border-blue-500"
                      : "text-[#BFC6CC]"
                  }`}
                >
                  <button onClick={() => setActiveTab("Request")}>
                    Request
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
                    className="w-full bg-transparent uppercase focus:outline-none text-white"
                    type="text"
                    placeholder="Search..."
                  />
                </div>
              </div>
              <div>
                {teams.map((team) => (
                  <div key={team.id} className="flex flex-col items-start pt-4">
                    <div className="flex h-14 justify-between items-center teamIndivitualRow text-white p-2">
                      <div className="flex items-center space-x-2">
                        <div className="bg-white p-1 rounded-full">
                          <Image
                            src={CHchallengeVallorant}
                            alt="Team Image"
                            className="bg-black w-10 h-10 object-cover"
                          />
                        </div>
                        <p
                          className="text-white font-semibold flex-grow"
                          onClick={() => handleteamnameClick()}
                        >
                          {team.name}
                        </p>
                        <span>{team.countryFlag}</span>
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
            </div>
          )}
          {activeTab === "players" && <div>{/* Req tab content */}</div>}
          {/* Add content for more tabs if necessary */}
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
                      <p className="text-lg tracking-[0.17em]">TeamName</p>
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
                      <p className=" text-lg tracking-[0.17em]">Admin</p>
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
