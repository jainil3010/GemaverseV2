import React, { useState } from "react";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";
import Teamindexcomp from "@/components/Team/Teamindexcomp";
import TournamentIndex from "@/components/Tournament/TournamentIndex";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { RxUpload } from "react-icons/rx";
import Head from "next/head";

function TeamComp() {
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
    <div className="flex bgImage">
      <div className="w-24 relative min-h-full">
        <div className="md:sticky top-0">
          <DashboardSidebar />
        </div>
      </div>

      <div className="w-full relative bgOverlay -left-[3.5rem] md:top-0 md:-left-0 ">
        <DashboardNavbar />
        <br />
        <Teamindexcomp/>
      </div>
    </div>
  );
}

export default TeamComp;
