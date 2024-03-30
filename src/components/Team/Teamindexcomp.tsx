import React, { useState } from "react";
import Image from "next/image";
import { RxUpload } from "react-icons/rx";
import Head from "next/head";

const Teamindexcomp = () => {
  const fileInputRef = React.useRef(null);

  // Function to trigger the file input click event
  const handleUploadClick = () => {
    // fileInputRef.current.click();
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

  const teams = [
    {
      id:1,
      initial: "R",
      teamname: "rockmafia",
      country: "🇮🇳",
    },
    {
      id:2,
      initial: "m",
      teamname: "rockmafia",
      country: "🇮🇳",
    },
    // ... other team owners
  ];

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
                        className={`${
                          activeTab === "Member"
                            ? "text-[#BFC6CC]"
                            : "text-gray-500"
                        }`}
                      >
                        <button onClick={() => setActiveTab("Member")}>
                        MEMBER
                        </button>
                      </li>
                      <li className="text-gray-500">|</li>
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
                          activeTab === "Req"
                            ? "text-[#BFC6CC]"
                            : "text-gray-500"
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
export default Teamindexcomp;
