import React, { useState } from "react";
import { IoChevronBackOutline } from "react-icons/io5";
import Link from "next/link";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";
import TournamentIndex from "@/components/Tournament/TournamentIndex";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { RxUpload } from "react-icons/rx";
import TeamNavbar2 from "@/components/Team/TeamNavbar2";
import Head from "next/head";

function TeamComp() {
  const fileInputRef = React.useRef(null);

  // Function to trigger the file input click event
  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  const [activeTab, setActiveTab] = useState("overview");

  const players = [
    {
      id: 1,
      initial: "G",
      username: "ghosttyfps56",
      name: "GHOSTY",
      country: "🇮🇳",
    },
    { id: 2, initial: "W", username: "warrior", name: "soumit", country: "🇮🇳" },
    // ... other players
  ];

  const teamOwners = [
    {
      id: 1,
      initial: "R",
      username: "rockmafia",
      name: "Shayak Das Adhikari",
      country: "🇮🇳",
    },
    // ... other team owners
  ];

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
                    <ul className="flex flex-wrap montestratFont font-semibold text-lg uppercase soloChallengeHeader  mt-4 md:flex-row space-x-2">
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
                          activeTab === "Member"
                            ? "text-blue-500 border-blue-500"
                            : "text-[#BFC6CC]"
                        }`}
                      >
                        <button onClick={() => setActiveTab("Member")}>
                        MEMBER
                        </button>
                      </li>
                      <li className="text-gray-500">|</li>
                      <li
                        className={`mr-2 ${
                          activeTab === "Matches"
                            ? "text-blue-500 border-blue-500"
                            : "text-[#BFC6CC]"
                        }`}
                      >
                        <button onClick={() => setActiveTab("Matches")}>
                        MATCHES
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
                 <div className="min-h-screen text-white">
                 <Head>
                   <meta
                     name="viewport"
                     content="initial-scale=1.0, width=device-width"
                   />
                 </Head>
   
                 <main className="">
                   {/* player section  */}
                   <section className="mb-10 ">
                     <div className="flex flex-col lg:flex-row">
                       <div className="flex text-2xl mb-6 ">PLAYERS_CATEGORY</div>
                       <div className="flex flex-col  justify-between w80percent mx-auto">
                         {players.map((player) => (
                           <div
                             key={player.id}
                             className="flex flex-col md:flex-row md:items-center justify-between mb-4 "
                           >
                             <div className="flex items-center mb-2 md:mb-0 ">
                               <div className="bg-blue-500 w-10 h-10 flex items-center justify-center rounded-full text-lg font-medium mr-2">
                                 {player.initial}
                               </div>
                               <div>
                                 <p className="font-bold">{player.username}</p>
                                 <p>{player.name}</p>
                               </div>
                             </div>
                             <div className="flex items-center">
                               <span className="mr-2">{player.country}</span>
                               <button className=" hover:bg-blue-700 text-sm py-2 px-4 rounded transition duration-300">
                                 VIEW PROFILE
                               </button>
                             </div>
                           </div>
                         ))}
                       </div>
                     </div>
                   </section>
   
                  {/* admin section */}
                   <section className="mb-10 ">
                     <div className="flex flex-col lg:flex-row">
                       <div className="flex text-2xl mb-6 ">ADMIN_CATEGORY</div>
                       <div className="flex flex-col  justify-between w80percent mx-auto">
                         {players.map((player) => (
                           <div
                             key={player.id}
                             className="flex flex-col md:flex-row md:items-center justify-between mb-4"
                           >
                             <div className="flex items-center mb-2 md:mb-0 ">
                               <div className="bg-blue-500 w-10 h-10 flex items-center justify-center rounded-full text-lg font-medium mr-2">
                                 {player.initial}
                               </div>
                               <div>
                                 <p className="font-bold">{player.username}</p>
                                 <p>{player.name}</p>
                               </div>
                             </div>
                             <div className="flex items-center">
                               <span className="mr-2">{player.country}</span>
                               <button className=" hover:bg-blue-700 text-sm py-2 px-4 rounded transition duration-300">
                                 VIEW PROFILE
                               </button>
                             </div>
                           </div>
                         ))}
                       </div>
                     </div>
                   </section>
                 </main>
               </div>
                )}
                {activeTab === "Member" && (
                  <div>{/* Member tab content */}</div>
                )}
                 {activeTab === "Matches" && (
                  <div>{/* Matches tab content */}</div>
                )}
                {activeTab === "Req" && <div>{/* Req tab content */}</div>}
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
