import React from "react";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";

import Teamcomp from "@/components/Team/Teamcomp";
import Tournamentcomp from "@/components/Tournament/Tournamentindexcomp";
import Tournamentindexcomp from "@/components/Tournament/Tournamentindexcomp";

function TeamComp() {
  return (
    <div className="flex bgImage">
      <div className="w-24 relative min-h-full">
        <div className="md:sticky top-0">
          <DashboardSidebar />
        </div>
      </div>

      <div className="w-full relative bgOverlay -left-[3.5rem] md:top-0 md:-left-0 ">
        <DashboardNavbar />
        <br />
        <Tournamentindexcomp/>
      </div>
    </div>
  );
}

export default TeamComp;
