import React, { useEffect, useState } from "react";
import Image from "next/image";
import agentHeroStats2 from "@/assets/agentHeroStats2.png";
import dashboardProfileIcon from "@/assets/dashboardProfileIcon.png";
import { background } from "@chakra-ui/react";
import { color } from "framer-motion";
import TeamNavbar from "./TeamNavbar";

const TeamIndex = () => {
  return (
    <>
    <div className="flex  mx-auto w80percent justify-end">
      <button className="text-white montestratFont text-xs md:text-base lg:w-[11rem] lg:h-8 dashBoardHeroBtn mb-2">
        CREATE TEAM
      </button>
    </div>
    <div className="flex flex-wrap justify-between mx-auto w80percent mb-6 md:mb-2">
      <p className="text-lg font-semibold uppercase montestratFont soloChallengeHeader text-[#BFC6CC]">
      <TeamNavbar/>
      </p>
    </div>
    <div className="dashboardDividerLine w80percent mt-3 mb-7 hidden md:block"></div>

    <form className="justify-between flex flex-wrap mx-auto w80percent">
      <div className=" h-10 w-full p-0.5 mt-1.5 bg-gradient-to-r from-purple-400 via-pink-600 to-indigo-500">
        <input
          className="p-4 h-full w-full bg-[#080312] text-white uppercase focus:outline-none "
          type="text"
          placeholder="Search..."
        />
      </div>
    </form>

    <div className="mx-auto w80percent m-7">
      <div className="p-0.5 bg-gradient-to-r from-purple-400 via-pink-600 to-indigo-500">
        <div className="bg-[#080312] flex items-center justify-between space-x-2 p-2">
          <div className="flex items-center space-x-2">
            <div className="bg-white p-1 rounded-full">
              
              <Image
                src=""
                alt="Picture of the author"
                className="w-7 h-7 object-cover"
              />
            </div>
            <p className="text-white font-semibold flex-grow">TEAM NAME</p>
            <Image
                src=""
                alt="Picture of the author"
                className="w-5 h-3 object-cover"
              />
          </div>
       <button className="text-white montestratFont text-xs md:text-xs lg:text-base lg:w-[15rem] lg:h-8 dashBoardHeroBtn overflow-auto">
      REQUEST TO JOIN
    </button>
        </div>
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

export default TeamIndex;


   

