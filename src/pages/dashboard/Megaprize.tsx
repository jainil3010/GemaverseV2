import React from "react";
import DashboardSidebar from "../../components/dashboard/DashboardSidebar";
import { IoChevronBackOutline } from "react-icons/io5";
import Link from "next/link";
import MegaPrizeIndex from "@/components/megaPrize/MegaPrizeIndex";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";
import useAuth from "../../hooks/useAuth";

const Megaprize = () => {
  const isAuthenticated = useAuth();

  if (!isAuthenticated) {
    return <>Loading...</>; // Or a loading spinner
  }
  return (
    <div className="flex bgImage">
      <div className="w-24 relative min-h-full">
        <div className="md:sticky top-0">
          <DashboardSidebar />
        </div>
      </div>

      <div className="w-full relative top-4 bgOverlay -left-[2.5rem] md:top-0 md:-left-0 ">
        <div className="mb-8 md:mb-1">
          <DashboardNavbar />
        </div>

        <br />

        <MegaPrizeIndex />
      </div>
    </div>
  );
};

export default Megaprize;
