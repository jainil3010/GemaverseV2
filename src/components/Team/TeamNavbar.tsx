import React, { useEffect, useState } from "react";
import Image from "next/image";

const TeamNavbarIndex = () => {
  return (
    <div>
      <nav className ="">
        <div className="container flex flex-wrap justify-between items-center mx-auto">
          <div className="w-full md:w-auto" id="mobile-menu">
            <ul className="flex flex-wrap montestratFont mt-4 md:flex-row space-x-2">
              <li>
                <a
                  href="#"
                  className=""
                  aria-current="page"
                >
                  TEAMS
                </a>
              </li>
              <li className="text-indigo-600">|</li>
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
    </div>
  );
};
export default TeamNavbarIndex;
