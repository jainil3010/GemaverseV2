import React, { useState } from "react";
import { IoChevronBackOutline } from "react-icons/io5";
import Link from "next/link";
import Image from "next/image";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { RxUpload } from "react-icons/rx";
import marketPlace1 from "../../assets/steam.png";
import {
  FaDiscord,
  FaTwitch,
  FaYoutube,
  FaGamepad,
  FaCalendarAlt,
} from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

function TeamComp() {
  const fileInputRef = React.useRef(null);

  // Function to trigger the file input click event
  const handleUploadClick = () => {
    // fileInputRef.current.click();
  };

  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="bg-black">
      <div className="flex flex-col md:flex-row">
        <div className="w-full md:w-24 bg-gray-800">
          <div className="sticky top-0">
            <DashboardSidebar />
          </div>
        </div>
        <div className="flex-1">
          <DashboardNavbar />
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
                        className={`mr-2 ${
                          activeTab === "overview"
                            ? "text-blue-500 border-blue-500"
                            : "text-[#BFC6CC]"
                        }`}
                      >
                        <button onClick={() => setActiveTab("overview")}>
                          OVERVIEW
                        </button>
                      </li>
                      <li className="text-gray-500	">|</li>
                      <li
                        className={`mr-2 ${
                          activeTab === "ladder"
                            ? "text-blue-500 border-blue-500"
                            : "text-[#BFC6CC]"
                        }`}
                      >
                        <button onClick={() => setActiveTab("ladder")}>
                          LADDER
                        </button>
                      </li>
                      <li className="text-gray-500	">|</li>
                      <li
                        className={`mr-2 ${
                          activeTab === "Req"
                            ? "text-blue-500 border-blue-500"
                            : "text-[#BFC6CC]"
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
                  <div className="flex flex-col lg:flex-row text-white">
                    {/* Left Side (60%) */}
                    <div className="lg:w-2/3 ">
                      {/* Title */}
                      <div className="flex items-center mb-4">
                        {/* Ensure the Image component is imported from 'next/image' at the top */}
                        <Image
                          src={marketPlace1} // Replace with your actual image path or import statement
                          alt="Logo"
                          width={80} // Adjust the width as needed
                          height={80} // Adjust the height as needed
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
                              If your team has 2 UK players and 2 Nordic
                              players, you have the flexibility to choose either
                              the North or South ladder.
                            </li>
                          </ul>
                        </div>
                        <div className="mb-4">
                          <h2 className="text-xl font-bold mb-2">
                            How to Qualify for Circuit Finals
                          </h2>
                          <p>
                            The Ladders will run until Sunday, 19th November.
                            Based on your team&apos;s performance, you could be
                            invited to the BEACON Circuit Finals from 29th Nov –
                            3rd Dec, competing for a share of €10,000!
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
                              If your team has 2 UK players and 2 Nordic
                              players, you have the flexibility to choose either
                              the North or South ladder.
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
                {activeTab === "ladder" && (
                  <div>{/* Ladder tab content */}</div>
                )}
                {activeTab === "Req" && <div>{/* Ladder tab content */}</div>}
                {/* Add content for more tabs if necessary */}
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TeamComp;
