import React from "react";
import DashboardSidebar from "../components/dashboard/DashboardSidebar";
import { IoChevronBackOutline } from "react-icons/io5";
import Link from "next/link";
import DashboardNavbar from "@/components/dashboard/DashboardNavbar";
import TipsIndex from "@/components/profile/TipsIndex";

const Tips = ({ user }: { user: any }) => {
  return (
    <div className="flex relative min-h-screen bg-[#080312] text-white selection:bg-purple-500/30">
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-900/20 rounded-full blur-[120px] animate-pulse delay-1000" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>
      <div className="w-24 fixed md:sticky top-0 h-screen z-20">
        <DashboardSidebar />
      </div>

      <div className="w-full relative top-4 z-10 -left-[2.5rem] md:top-0 md:-left-0 ">
        <div className="flex justify-between items-center md:items-start">
          <Link
            href={"/dashboard"}
            className="block w-32 lg:mb-14 md:mb-8 relative top-16 md:-top-6 lg:top-1"
          >
            <div className="flex items-center gap-0 md:ml-12 md:mt-12 font-semibold text-xl">
              <IoChevronBackOutline className="text-white font-semibold text-2xl" />
              <p className="text-white">Back</p>
            </div>
          </Link>

          <DashboardNavbar user={user} />
        </div>

        <div className="lg:-mt-8">
          <TipsIndex />
        </div>
      </div>
    </div>
  );
};

export default Tips;
