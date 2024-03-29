import React, { useState } from "react";
import Image from "next/image";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";
import { RxUpload } from "react-icons/rx";
import marketPlace1 from "../../assets/steam.png";
import { FaDiscord, FaYoutube, FaGamepad, FaCalendarAlt } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

const Tournamentindexcomp = () => {
  const fileInputRef = React.useRef(null);

  // Function to trigger the file input click event
  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  const [activeTab, setActiveTab] = useState("overview");

  return (
    <>
      <div className="flex-1">
        {/* Content Area */}
        <div className="mt-5">
          {/* Hero Section */}
          <div
            className="relative bg-cover bg-center h-80"
            style={{ backgroundImage: "url('@/assets/agentHeroStats2.png')" }}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-blue-700 opacity-50"></div>

            {/* Content */}
            <div className="relative flex items-center justify-center h-full">
              <div className="text-center text-white">
                <h1 className="text-4xl font-bold">Welcome to Our Website</h1>
                <p className="text-xl">Enjoy our collection of resources</p>
                <button
                  type="button"
                  className="mt-4 px-6 py-2 bg-blue-500 text-white font-bold rounded hover:bg-blue-700 transition duration-300"
                  onClick={() => {}}
                >
                  Join Now
                </button>
              </div>
            </div>

            {/* Upload Button */}
            <input
              ref={fileInputRef}
              type="file"
              className="absolute opacity-0 w-0 h-0"
              onChange={(event) => {
                console.log(event.target.files);
                // Handle file selection
              }}
            />
            <button
              type="button"
              className="absolute right-0 top-0 m-4 border bg-blue-700 text-white font-bold py-2 px-4 rounded flex items-center justify-center"
              onClick={handleUploadClick}
            >
              <RxUpload />
            </button>
          </div>

          <main className="flex-1 ">
            {/* Tab navigation */}

            <nav className="">
              <div className="container flex flex-wrap justify-between w80percent items-center mx-auto ">
                <div className="w-full md:w-auto">
                  <ul className="flex flex-wrap montestratFont font-semibold text-lg uppercase soloChallengeHeader mt-4 md:flex-row space-x-2">
                    <li
                      className={` ${
                        activeTab === "overview"
                          ? "text-[#BFC6CC]"
                          : "text-gray-500"
                      }`}
                    >
                      <button onClick={() => setActiveTab("overview")}>
                        OVERVIEW
                      </button>
                    </li>
                    <li className="text-gray-500	">|</li>
                    <li
                      className={` ${
                        activeTab === "participants"
                          ? "text-[#BFC6CC]"
                          : "text-gray-500"
                      }`}
                    >
                      <button onClick={() => setActiveTab("participants")}>
                        PARTICIPANTS
                      </button>
                    </li>
                    <li className="text-gray-500	">|</li>
                    <li
                      className={` ${
                        activeTab === "brackets"
                          ? "text-[#BFC6CC]"
                          : "text-gray-500"
                      }`}
                    >
                      <button onClick={() => setActiveTab("brackets")}>
                        BRACKETS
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
                <div className="flex flex-col lg:flex-row text-white">
                  {/* Left Side (60%) */}
                  <div className="lg:w-2/3 ">
                    {/* Title */}
                    <div className="flex items-center mb-4">
                      {/* Ensure the Image component is imported from 'next/image' at the top */}
                      <Image
                        src={marketPlace1} // Replace with your actual image path or import statement
                        alt="Logo"
                        width={120} // Adjust the width as needed
                        height={120} // Adjust the height as needed
                        className="mr-2"
                      />
                      <h1 className="text-3xl font-bold">
                        BEACON: North Ladder
                      </h1>
                    </div>
                    {/* Content Sections */}
                    <div>
                      {/* Section */}
                      <div className="mb-4">
                        <h2 className="text-xl font-bold mb-2">
                          How to use the ladder?
                        </h2>
                        <p>
                          Click the link under YouTube to the right and go to
                          the discord...
                        </p>
                      </div>

                      <div className="mb-4">
                        <h2 className="text-xl font-bold mb-2">
                          How am I eligible?
                        </h2>
                        <ul>
                          <li>
                            If your team has 2 UK players and 1 Nordic player,
                            you can join the South ladder.
                          </li>
                          <li>
                            If your team has 2 Nordic players and 1 UK player,
                            you can only join the North ladder.
                          </li>
                          <li>
                            If your team has 2 UK players and 2 Nordic players,
                            you have the flexibility to choose either the North
                            or South ladder.
                          </li>
                        </ul>
                      </div>
                      <div className="mb-4">
                        <h2 className="text-xl font-bold mb-2">
                          How to Qualify for Circuit Finals
                        </h2>
                        <p>
                          The Ladders will run until Sunday, 19th November.
                          Based on your team's performance, you could be invited
                          to the BEACON Circuit Finals from 29th Nov – 3rd Dec,
                          competing for a share of €10,000!
                        </p>
                        <ul>
                          <li>
                            If your team has 2 UK players and 1 Nordic player,
                            you can join the South ladder.
                          </li>
                          <li>
                            If your team has 2 Nordic players and 1 UK player,
                            you can only join the North ladder.
                          </li>
                          <li>
                            If your team has 2 UK players and 2 Nordic players,
                            you have the flexibility to choose either the North
                            or South ladder.
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Right Side (40%) */}
                  <div className="lg:w-1/3">
                    <div className="p-4 sm:p-6 rounded-lg text-white max-w-4xl mx-auto">
                      {/* ... rest of your component */}
                      <h2 className="text-2xl text-gray-500">Format</h2>

                      {/* For larger screens, you might want to add more padding or change the layout */}
                      <div className="flex flex-col md:flex-row justify-between items-center mb-4 border-t border-gray-700">
                        {/* Game section */}
                        <div className="flex items-center mb-4 md:mb-0 mt-3">
                          <FaGamepad className="mr-2" />
                          <span>Game</span>
                        </div>
                        <span>Valorant</span>
                      </div>

                      {/* Start date section */}
                      <div className="flex flex-col md:flex-row justify-between items-center mb-4">
                        <div className="flex items-center mb-4 md:mb-0">
                          <FaCalendarAlt className="mr-2" />
                          <span>Start date</span>
                        </div>
                        <span>28 September 2023</span>
                      </div>

                      {/* Links section */}
                      <div className="border-t border-gray-700 pt-4 mt-4">
                        <a
                          href="https://discord.gg/example"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between mb-4 px-4 py-2 bg-blue-600 rounded hover:bg-blue-700 transition-colors"
                        >
                          <FaDiscord className="mr-2" />
                          DISCORD.GG/TYRF5S2ZN4
                          <FiExternalLink />
                        </a>
                        <a
                          href="https://youtu.be/example"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between px-4 py-2 bg-blue-600 rounded hover:bg-blue-700 transition-colors"
                        >
                          <FaYoutube className="mr-2" />
                          YOUTU.BE/VKBJJ_CSR8
                          <FiExternalLink />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {activeTab === "participants" && (
                <div>{/* this participent */}</div>
              )}
              {activeTab === "brackets" && (
                <div className="playoff-table">
                  <div className="playoff-table-content">
                    <div className="playoff-table-tour">
                      <div className="playoff-table-group">
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">
                            hhhh
                          </div>
                          <div className="playoff-table-right-player">
                            bbbb
                          </div>
                        </div>
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">
                            hhhhh
                          </div>
                          <div className="playoff-table-right-player">
                          bbbb
                          </div>
                        </div>
                      </div>
                      <div className="playoff-table-group">
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">
                            hhhhh
                          </div>
                          <div className="playoff-table-right-player">
                            bbbbb
                          </div>
                        </div>
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">
                          hhhhh
                          </div>
                          <div className="playoff-table-right-player">
                            bbbbb
                          </div>
                        </div>
                      </div>
                      <div className="playoff-table-group">
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">
                          hhhhh
                          </div>
                          <div className="playoff-table-right-player">
                            bbbbb
                          </div>
                        </div>
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">
                          hhhhh
                          </div>
                          <div className="playoff-table-right-player">
                            bbbbb
                          </div>
                        </div>
                      </div>
                      <div className="playoff-table-group">
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">
                          hhhhh
                          </div>
                          <div className="playoff-table-right-player">
                            bbbbb
                          </div>
                        </div>
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">
                          hhhhh
                          </div>
                          <div className="playoff-table-right-player">
                            bbbbb
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="playoff-table-tour">
                      <div className="playoff-table-group">
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">
                            hhhhh
                          </div>
                          <div className="playoff-table-right-player">
                            bbbbb
                          </div>
                        </div>
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">
                            hhhhh
                          </div>
                          <div className="playoff-table-right-player">
                            bbbbb
                          </div>
                        </div>
                      </div>
                      <div className="playoff-table-group">
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">
                            hhhhh
                          </div>
                          <div className="playoff-table-right-player">
                            bbbbb
                          </div>
                        </div>
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">
                            hhhhh
                          </div>
                          <div className="playoff-table-right-player">
                            bbbbb
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="playoff-table-tour">
                      <div className="playoff-table-group">
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">
                            hhhhh
                          </div>
                          <div className="playoff-table-right-player">
                            bbbbb
                          </div>
                        </div>
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">
                            hhhhh
                          </div>
                          <div className="playoff-table-right-player">
                            bbbbb
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="playoff-table-tour">
                      <div className="playoff-table-group">
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">
                            hhhhh
                          </div>
                          <div className="playoff-table-right-player">
                            bbbbb
                          </div>
                        </div>
                        <div className="playoff-table-third-place playoff-table-pair-style">
                          <div className="playoff-table-left-player">
                            hhhhh
                          </div>
                          <div className="playoff-table-right-player">
                            bbbbb
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {/* Add content for more tabs if necessary */}
            </div>
          </main>
        </div>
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
export default Tournamentindexcomp;
