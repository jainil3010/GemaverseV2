import React, { useState } from "react";
import Image from "next/image";
import { FaRegEdit } from "react-icons/fa";
import { IoSettingsOutline, IoGameControllerOutline } from "react-icons/io5";
import { FiEdit, FiExternalLink } from "react-icons/fi";
import { FaGamepad, FaCalendarAlt, FaDiscord, FaYoutube } from "react-icons/fa";
import marketPlace1 from "../../assets/steam.png";
import ReactMarkdown from "react-markdown";
import { GiHamburgerMenu } from "react-icons/gi";
import { RxUpload } from "react-icons/rx";

const ToggleButton = ({ checked, onChange, label, description }) => {
    return (
      <div className="flex items-center justify-between mb-4">
        <div className="flex flex-col">
          <span className="text-white text-lg font-semibold">{label}</span>
          <span className="text-gray-400">{description}</span>
        </div>
        <button
          onClick={onChange}
          className={`w-14 h-8 flex items-center rounded-full p-1 transition-colors ${
            checked ? "bg-blue-600" : "bg-gray-700"
          }`}
        >
          <div
            className={`transform transition-all duration-300 bg-white w-6 h-6 rounded-full shadow ${
              checked ? "translate-x-6" : "translate-x-0"
            }`}
          />
        </button>
      </div>
    );
  };

const Tournamentindexcomp = ({ isAdmin }) => {
  const fileInputRef = React.useRef(null);

  // Function to trigger the file input click event
  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  const [name, setName] = useState("");
  const [region, setRegion] = useState("");
  const [description, setDescription] = useState("");
  const [videourl, setVideourl] = useState("");
  const [contacturl, setContacturl] = useState("");
  const [activeTab, setActiveTab] = useState("about");
  const [aactiveTab, asetActiveTab] = useState("write");
  const [oactiveTab,setoactiveTab] = useState("overview")
  const [menuOpen, setMenuOpen] = useState(false);

  const [teamSize, setTeamSize] = useState("5v5");
  const [substitutes, setSubstitutes] = useState("None");
  const [coaches, setCoaches] = useState("None");
  const [allowFreeAgents, setAllowFreeAgents] = useState(true);
  const [teamHeadReadies, setTeamHeadReadies] = useState(false);
  const [unlisted, setUnlisted] = useState(false);
  const [tournamentChat, setTournamentChat] = useState(false);
  const [customprize, setCustomprize] = useState("");

  const [useVeto, setUseVeto] = useState(false);
  const [coinToss, setCoinToss] = useState(false);
  const [sideVeto, setSideVeto] = useState(false);
  const [gamemode, setGamemode] = useState("");
  const [overtimeWinByTwo, setOvertimeWinByTwo] = useState(false);
  const [maps, setMaps] = useState([
    { id: 1, name: "Bind" },
    { id: 2, name: "Haven" },
    { id: 3, name: "Split" },
    { id: 4, name: "Ascent" },
    { id: 5, name: "Breeze" },
    { id: 6, name: "Lotus" },
    { id: 7, name: "Sunset" },
  ]);

  const removeMap = (mapId) => {
    setMaps(maps.filter((map) => map.id !== mapId));
  };

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    setMenuOpen(false);
  };

  return (
    <div className="mx-auto">
      {isAdmin ? (
        <div className="mx-auto w-full md:w-4/5">
        <div className="flex flex-col md:flex-row">
          {/* Sidebar for navigation */}
          <div className="w-full md:w-64 text-white h-auto md:h-screen  md:bg-transparent">
            <div className="flex items-center justify-between p-4 md:p-0 md:flex-col md:items-center">
              <Image
                src={marketPlace1}
                alt="image"
                className="hidden md:block rounded-full w-32 h-32 object-cover"
              />
              <div className="hidden md:block text-center p-2 text-lg">
                USER NAME
              </div>
              <button
                className="md:hidden text-3xl"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                <GiHamburgerMenu />
              </button>
            </div>
            <ul
              className={`space-y-2 p-2 md:p-0 ${menuOpen ? "block" : "hidden"} md:block`}
            >
              <div className="text-sm uppercase">General</div>
              <li
                className={`${
                  activeTab === "about" ? "bg-blue-700 border-blue-500" : ""
                } p-2 flex items-center cursor-pointer rounded-lg`}
                onClick={() => handleTabClick("about")}
              >
                <FaRegEdit className="text-xl mr-2" />
                <span>About</span>
              </li>
              <li
                className={`${
                  activeTab === "general" ? "bg-blue-700 border-blue-500" : ""
                } p-2 flex items-center cursor-pointer rounded-lg`}
                onClick={() => handleTabClick("general")}
              >
                <IoSettingsOutline className="text-xl mr-2" />
                <span>General</span>
              </li>
              <li
                className={`${
                  activeTab === "game" ? "bg-blue-700 border-blue-500" : ""
                } p-2 flex items-center cursor-pointer rounded-lg`}
                onClick={() => handleTabClick("game")}
              >
                <IoGameControllerOutline className="text-xl mr-2" />
                <span>Game</span>
              </li>
            </ul>
          </div>
  
          {/* Main content area */}
          <div className="flex-1 p-2 md:p-4">
            {/* about section */}
            {activeTab === "about" && (
              <div className="text-white ">
                <div className="p-4 md:p-6 min-h-screen text-white">
                  <div className="max-w-4xl mx-auto">
                    <h1 className="text-3xl mb-6 font-bold">About</h1>
                    <p className="mb-4">
                      Let others learn more about this tournament by adding
                      relevant information.
                    </p>
  
                    <div className="space-y-6">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-semibold mb-2"
                        >
                          Name
                        </label>
                        <input
                          id="name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Name"
                          className="w-full p-2 bg-gray-800 rounded-md border border-gray-700"
                        />
                      </div>
  
                      <div>
                        <label
                          htmlFor="region"
                          className="block text-sm font-semibold mb-2"
                        >
                          Region
                        </label>
                        <select
                          id="region"
                          value={region}
                          onChange={(e) => setRegion(e.target.value)}
                          className="w-full p-2 bg-gray-800 rounded-md border border-gray-700"
                        >
                          <option value="">Select Region</option>
                          <option value="India">India</option>
                          {/* Add more regions as needed */}
                        </select>
                      </div>
  
                      <div className="pt-2">
                        <div className="flex justify-between items-center mb-4 w-full">
                          <button
                            className={`flex-1 mr-2 px-4 py-2 rounded-md text-sm ${
                              aactiveTab === "write"
                                ? "bg-blue-500 text-white"
                                : "bg-transparent text-gray-300"
                            }`}
                            onClick={() => asetActiveTab("write")}
                          >
                            Write
                          </button>
                          <button
                            className={`flex-1 ml-2 px-4 py-2 rounded-md text-sm ${
                              aactiveTab === "preview"
                                ? "bg-blue-500 text-white"
                                : "bg-transparent text-gray-300"
                            }`}
                            onClick={() => asetActiveTab("preview")}
                          >
                            Preview
                          </button>
                        </div>
                        {aactiveTab === "write" && (
                          <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Description"
                            className="w-full h-40 p-2 bg-gray-800 rounded-md border border-gray-700"
                          ></textarea>
                        )}
                        {aactiveTab === "preview" && (
                          <div className="bg-gray-800 p-4 flex flex-col items-center justify-center rounded-lg">
                            <div className="flex flex-col items-center text-center text-white">
                              <FiEdit className="text-2xl mb-1" />
                              <h1 className="text-base font-semibold">No text</h1>
                              <p className="text-sm">
                                You have not entered any text.
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
  
                      <div>
                        <label
                          htmlFor="videourl"
                          className="block text-sm font-semibold mb-2"
                        >
                          Video URL
                        </label>
                        <input
                          id="videourl"
                          type="text"
                          value={videourl}
                          onChange={(e) => setVideourl(e.target.value)}
                          placeholder="insert video link"
                          className="w-full p-2 bg-gray-800 rounded-md border border-gray-700"
                        />
                      </div>
  
                      <div>
                        <label
                          htmlFor="contacturl"
                          className="block text-sm font-semibold mb-2"
                        >
                          Contact URL
                        </label>
                        <input
                          id="contacturl"
                          type="text"
                          value={contacturl}
                          onChange={(e) => setContacturl(e.target.value)}
                          placeholder="insert contact link (e.g. Discord) "
                          className="w-full p-2 bg-gray-800 rounded-md border border-gray-700"
                        />
                      </div>
  
                      <div className="flex justify-end">
                        <button className="bg-blue-500 w-40 p-2 rounded-xl">
                          Save
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
  
            {/* general section */}
            {activeTab === "general" && (
              <div className="min-h-screen p-4 md:p-8">
                <div className="max-w-4xl mx-auto">
                  <h1 className="text-3xl font-bold text-white mb-6">General</h1>
                  <p className="text-gray-400 mb-4">Edit general settings here.</p>
  
                  {/* Team Settings */}
                  <div className="p-4 rounded-lg mb-4">
                    <div className="text-2xl font-semibold text-white mb-2">
                      Team settings
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <select
                        className="bg-gray-800 rounded p-2 text-white"
                        value={teamSize}
                        onChange={(e) => setTeamSize(e.target.value)}
                      >
                        <option value="5v5">5v5</option>
                        <option value="6v6">6v6</option>
                      </select>
                      <select
                        className="bg-gray-800 rounded p-2 text-white"
                        value={substitutes}
                        onChange={(e) => setSubstitutes(e.target.value)}
                      >
                        <option value="None">None</option>
                        <option value="1">1</option>
                      </select>
                      <select
                        className="bg-gray-800 rounded p-2 text-white"
                        value={coaches}
                        onChange={(e) => setCoaches(e.target.value)}
                      >
                        <option value="None">None</option>
                        <option value="1">1</option>
                      </select>
                    </div>
                    <ToggleButton
                      checked={allowFreeAgents}
                      onChange={() => setAllowFreeAgents(!allowFreeAgents)}
                      label="Allow Free Agents"
                      description="Allow free agents and incomplete teams to sign up to be automatically matched into complete teams right before the tournament starts."
                    />
                    <ToggleButton
                      checked={teamHeadReadies}
                      onChange={() => setTeamHeadReadies(!teamHeadReadies)}
                      label="Team head readies team"
                      description="Allow the coach or team captain to ready up their own team members for them."
                    />
                  </div>
  
                  {/* Visibility Section */}
                  <div className="p-4 rounded-lg mb-4">
                    <div className="text-2xl font-bold text-white mb-2">
                      Visibility
                    </div>
                    <ToggleButton
                      checked={unlisted}
                      onChange={() => setUnlisted(!unlisted)}
                      label="Unlisted"
                      description="Unlisted tournaments are hidden for other users and can only be accessed via a direct link."
                    />
                  </div>
  
                  {/* Other Section */}
                  <div className="p-4 rounded-lg mb-4">
                    <div className="font-semibold text-2xl text-white mb-2">
                      Other
                    </div>
                    <ToggleButton
                      checked={tournamentChat}
                      onChange={() => setTournamentChat(!tournamentChat)}
                      label="Tournament chat"
                      description="Enable a chat room for the tournament."
                    />
                    <label
                      htmlFor="customprize"
                      className="block text-sm font-semibold mb-2"
                    >
                      Custom Prize
                    </label>
                    <input
                      id="customprize"
                      type="text"
                      value={customprize}
                      onChange={(e) => setCustomprize(e.target.value)}
                      placeholder="Custom prize"
                      className="w-full p-2 bg-gray-800 rounded-md border border-gray-700"
                    />
                  </div>
  
                  {/* Save Button */}
                  <div className="flex justify-end px-4">
                    <button className="bg-blue-500 px-4 py-2 rounded-xl text-white w-40">
                      Save
                    </button>
                  </div>
                </div>
              </div>
            )}
  
            {/* game section */}
            {activeTab === "game" && (
              <div className="text-white">
                <div className="min-h-screen p-4 md:p-8">
                  <div className="max-w-4xl mx-auto">
                    <h1 className="text-3xl font-bold text-white mb-6">Game</h1>
                    <p className="text-gray-400 mb-4">Edit game settings here.</p>
                    <div className="text-xl font-semibold text-white mb-4">
                      Veto Settings
                    </div>
                    <ToggleButton
                      checked={useVeto}
                      onChange={() => setUseVeto(!useVeto)}
                      label="Use veto"
                      description="Check out our help article to find out more about the Valorant veto process and order."
                    />
                    <ToggleButton
                      checked={coinToss}
                      onChange={() => setCoinToss(!coinToss)}
                      label="Coin toss"
                      description="Toss a coin at the beginning of the game. The winner of the coin toss decides which team votes first in the veto process."
                    />
                    <ToggleButton
                      checked={sideVeto}
                      onChange={() => setSideVeto(!sideVeto)}
                      label="Side veto"
                      description="Let teams pick the starting sides for each map as part of the veto process."
                    />
                    <div className="my-2">
                      <label
                        htmlFor="gamemode"
                        className="block text-sm font-semibold mb-2"
                      >
                        Game mode
                      </label>
                      <input
                        id="gamemode"
                        type="text"
                        value={gamemode}
                        onChange={(e) => setGamemode(e.target.value)}
                        placeholder="Game mode"
                        className="w-full p-2 bg-gray-800 rounded-md border border-gray-700"
                      />
                    </div>
                    <div className="flex justify-end">
                      <button className="bg-blue-500 px-4 py-2 rounded-xl text-white w-40">
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      ) : (
        <div className="flex-1">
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
                        oactiveTab === "overview"
                          ? "text-[#BFC6CC]"
                          : "text-gray-500"
                      }`}
                    >
                      <button onClick={() => setoactiveTab("overview")}>
                        OVERVIEW
                      </button>
                    </li>
                    <li className="text-gray-500	">|</li>
                    <li
                      className={` ${
                        oactiveTab === "participants"
                          ? "text-[#BFC6CC]"
                          : "text-gray-500"
                      }`}
                    >
                      <button onClick={() => setoactiveTab("participants")}>
                        PARTICIPANTS
                      </button>
                    </li>
                    <li className="text-gray-500	">|</li>
                    <li
                      className={` ${
                        oactiveTab === "brackets"
                          ? "text-[#BFC6CC]"
                          : "text-gray-500"
                      }`}
                    >
                      <button onClick={() => setoactiveTab("brackets")}>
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
              {oactiveTab === "overview" && (
                <div className="flex flex-col lg:flex-row text-white">
                  {/* Left Side (60%) */}
                  <div className="lg:w-2/3 ">
                    {/* Title */}
                    <div className="flex items-center mb-4">
                      <Image
                        src={marketPlace1}
                        alt="Logo"
                        width={120}
                        height={120}
                        className="mr-2"
                      />
                      <h1 className="text-3xl font-bold">BEACON: North Ladder</h1>
                    </div>
                    {/* Content Sections */}
                    <div>
                      <div className="mb-4">
                        <h2 className="text-xl font-bold mb-2">
                          How to use the ladder?
                        </h2>
                        <p>
                          Click the link under YouTube to the right and go to the
                          discord...
                        </p>
                      </div>

                      <div className="mb-4">
                        <h2 className="text-xl font-bold mb-2">
                          How am I eligible?
                        </h2>
                        <ul>
                          <li>
                            If your team has 2 UK players and 1 Nordic player, you
                            can join the South ladder.
                          </li>
                          <li>
                            If your team has 2 Nordic players and 1 UK player, you
                            can only join the North ladder.
                          </li>
                          <li>
                            If your team has 2 UK players and 2 Nordic players, you
                            have the flexibility to choose either the North or South
                            ladder.
                          </li>
                        </ul>
                      </div>
                      <div className="mb-4">
                        <h2 className="text-xl font-bold mb-2">
                          How to Qualify for Circuit Finals
                        </h2>
                        <p>
                          The Ladders will run until Sunday, 19th November. Based on
                          your team's performance, you could be invited to the
                          BEACON Circuit Finals from 29th Nov – 3rd Dec, competing
                          for a share of €10,000!
                        </p>
                        <ul>
                          <li>
                            If your team has 2 UK players and 1 Nordic player, you
                            can join the South ladder.
                          </li>
                          <li>
                            If your team has 2 Nordic players and 1 UK player, you
                            can only join the North ladder.
                          </li>
                          <li>
                            If your team has 2 UK players and 2 Nordic players, you
                            have the flexibility to choose either the North or South
                            ladder.
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Right Side (40%) */}
                  <div className="lg:w-1/3">
                    <div className="p-4 sm:p-6 rounded-lg text-white max-w-4xl mx-auto">
                      <h2 className="text-2xl text-gray-500">Format</h2>

                      <div className="flex flex-col md:flex-row justify-between items-center mb-4 border-t border-gray-700">
                        <div className="flex items-center mb-4 md:mb-0 mt-3">
                          <FaGamepad className="mr-2" />
                          <span>Game</span>
                        </div>
                        <span>Valorant</span>
                      </div>

                      <div className="flex flex-col md:flex-row justify-between items-center mb-4">
                        <div className="flex items-center mb-4 md:mb-0">
                          <FaCalendarAlt className="mr-2" />
                          <span>Start date</span>
                        </div>
                        <span>28 September 2023</span>
                      </div>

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
              {oactiveTab === "participants" && <div>{/* this participent */}</div>}
              {oactiveTab === "brackets" && (
                <div className="playoff-table">
                  <div className="playoff-table-content">
                    <div className="playoff-table-tour">
                      <div className="playoff-table-group">
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">jainil</div>
                          <div className="playoff-table-right-player">bhavya</div>
                        </div>
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">jainil</div>
                          <div className="playoff-table-right-player">bbbb</div>
                        </div>
                      </div>
                      <div className="playoff-table-group">
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">hhhhh</div>
                          <div className="playoff-table-right-player">bbbbb</div>
                        </div>
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">hhhhh</div>
                          <div className="playoff-table-right-player">bbbbb</div>
                        </div>
                      </div>
                      <div className="playoff-table-group">
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">hhhhh</div>
                          <div className="playoff-table-right-player">bbbbb</div>
                        </div>
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">hhhhh</div>
                          <div className="playoff-table-right-player">bbbbb</div>
                        </div>
                      </div>
                      <div className="playoff-table-group">
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">hhhhh</div>
                          <div className="playoff-table-right-player">bbbbb</div>
                        </div>
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">hhhhh</div>
                          <div className="playoff-table-right-player">bbbbb</div>
                        </div>
                      </div>
                    </div>
                    <div className="playoff-table-tour">
                      <div className="playoff-table-group">
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">hhhhh</div>
                          <div className="playoff-table-right-player">bbbbb</div>
                        </div>
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">hhhhh</div>
                          <div className="playoff-table-right-player">bbbbb</div>
                        </div>
                      </div>
                      <div className="playoff-table-group">
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">hhhhh</div>
                          <div className="playoff-table-right-player">bbbbb</div>
                        </div>
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">hhhhh</div>
                          <div className="playoff-table-right-player">bbbbb</div>
                        </div>
                      </div>
                    </div>
                    <div className="playoff-table-tour">
                      <div className="playoff-table-group">
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">hhhhh</div>
                          <div className="playoff-table-right-player">bbbbb</div>
                        </div>
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">hhhhh</div>
                          <div className="playoff-table-right-player">bbbbb</div>
                        </div>
                      </div>
                    </div>
                    <div className="playoff-table-tour">
                      <div className="playoff-table-group">
                        <div className="playoff-table-pair playoff-table-pair-style">
                          <div className="playoff-table-left-player">khfak</div>
                          <div className="playoff-table-right-player">bbbbb</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </main>
        </div>
      )}
    </div>
  );
};

export default Tournamentindexcomp;
