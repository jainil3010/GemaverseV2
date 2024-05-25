import React, { useState } from "react";
import Image from "next/image";
import { FiEdit } from "react-icons/fi";
import { FaRegEdit } from "react-icons/fa";
import { IoSettingsOutline, IoGameControllerOutline } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";
import marketPlace1 from "../../assets/steam.png";
import { AiOutlineControl } from "react-icons/ai";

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

const Tournamentindexcomp = () => {
  const [name, setName] = useState("");
  const [region, setRegion] = useState("");
  const [description, setDescription] = useState("");
  const [videourl, setVideourl] = useState("");
  const [contacturl, setContacturl] = useState("");
  const [activeTab, setActiveTab] = useState("Control Panel");
  const [aactiveTab, asetActiveTab] = useState("write");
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

  const steps = [
    {
      id: 1,
      title: "Schedule tournament",
      description: "Run the tournament step by step from this control panel.",
      button: false,
    },
    {
      id: 2,
      title: "Publish tournament",
      description: "Make the tournament available for players to join on Challengermode. Your tournament becomes discoverable in tournament lists and the search.",
      button: true,
      buttonText: "Publish",
    },
    {
      id: 3,
      title: "Start tournament",
      description: "The tournament becomes 'ongoing'. Seeding or reseeding is no longer possible. In automatic drive mode, the first round of the tournament will start immediately or according to a pre-defined match schedule.",
      button: true,
      buttonText: "Start",
    },
    {
      id: 4,
      title: "Complete tournament",
      description: "Once the tournament is completed, any sponsored prize money is automatically paid out to the winners according to the results scoreboard.",
      button: false,
    },
  ];

  return (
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
            className={`space-y-2 p-2 md:p-0 ${
              menuOpen ? "block" : "hidden"
            } md:block`}
          >
            <div className="text-sm uppercase">General</div>
            <li
              className={`${
                activeTab === "Control Panel"
                  ? "bg-blue-700 border-blue-500"
                  : ""
              } p-2 flex items-center cursor-pointer rounded-lg`}
              onClick={() => handleTabClick("Control Panel")}
            >
              <AiOutlineControl className="text-xl mr-2" />
              <span>Control Panel</span>
            </li>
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
          {/* control panel */}
          {activeTab === "Control Panel" && (
             <div className=" text-white p-8 rounded-lg">
             <h1 className="text-4xl font-bold mb-4">Control Panel</h1>
             <p className="text-gray-400 mb-8">Run the tournament step by step from this control panel.</p>
             <div className="space-y-6">
               {steps.map((step, index) => (
                 <div key={index} className="flex items-start space-x-4">
                   <div className={`flex items-center justify-center w-10 h-10 rounded-full text-lg ${index === 0 ? 'bg-blue-500' : 'bg-gray-700'} ${index === 0 ? 'text-white' : 'text-gray-500'}`}>
                     {index + 1}
                   </div>
                   <div className="flex flex-col w-full">
                     <h2 className="text-2xl font-semibold">{step.title}</h2>
                     <p className="text-gray-400 mb-2">{step.description}</p>
                     {step.button && (
                       <div className="flex space-x-4">
                         <button className="bg-blue-500 text-white px-4 py-2 rounded">{step.buttonText}</button>
                         {step.buttonText2 && (
                           <button className="bg-gray-700 text-white px-4 py-2 rounded">{step.buttonText2}</button>
                         )}
                       </div>
                     )}
                   </div>
                 </div>
               ))}
             </div>
           </div>
          )}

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
                <p className="text-gray-400 mb-4">
                  Edit general settings here.
                </p>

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
  );
};

export default Tournamentindexcomp;
