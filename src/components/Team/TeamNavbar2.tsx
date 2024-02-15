import React, { useEffect, useState } from "react";
import Image from "next/image";

const TeamNavbar2 = () => {
  return (
    <div>
      <nav className ="">
        <div className="container flex flex-wrap justify-between w80percent items-center mx-auto">
          <div className="w-full md:w-auto">
            <ul className="flex flex-wrap montestratFont mt-4 md:flex-row space-x-2">
              <li>
                <a
                  href="#"
                  className="text-white"
                  aria-current="page"
                >
                  TEAMS
                </a>
              </li>
              <li>|</li>
              <li>
                <a
                  href="#"
                  className="text-slate-600	"
                >
                  PLAYERS
                </a>
              </li>
              <li>|</li>
              <li>
                <a
                  href="#"
                  className="text-slate-600	"
                >
                  PLAYERS
                </a>
              </li>
              <li>|</li>
              <li>
                <a
                  href="#"
                  className="text-slate-600	"
                >
                  PLAYERS
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <div className="dashboardDividerLine w80percent mt-3 mb-7 hidden md:block"></div>
    </div>
  );
};
export default TeamNavbar2;
