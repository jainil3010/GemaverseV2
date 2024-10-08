import React from "react";
import Image from "next/image";
import Link from "next/link";
import dashboardLine from "../../assets/Vector17.svg";
import { IoBagHandleOutline } from "react-icons/io5";
import { MdInventory } from "react-icons/md";
import { IoSettingsOutline } from "react-icons/io5";
import expandBtn from "../../assets/dashboardExpandBtn.png";
import diamondSidebarIconsHold from "../../assets/sidebarIconHold.png";
import dashboardSidebarDiamond2 from "../../assets/dashboardSidebarDiamon2.png";
import { BsBoxArrowInLeft } from "react-icons/bs";
import { useState, useRef } from "react";
import { MdWorkspacePremium } from "react-icons/md";
import { FaUsers } from "react-icons/fa";
import { BiUserCircle } from "react-icons/bi";
import { MdDashboard } from "react-icons/md";
import { TbTournament } from "react-icons/tb";
import closeBtn from "../../assets/tipsModalCross.svg";
import {
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
} from "@chakra-ui/react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalBody,
  useDisclosure,
} from "@chakra-ui/react";
import drawerCloseBtn from "../../assets/drawerCloseBtn.png";
import { useRouter } from "next/router";
import sidebarLogout from "../../assets/sidebarLogout.svg";
import { useDispatch } from "react-redux";
import { clearUserId } from "../../utils/authSlice";

const DashboardSidebar = () => {
  const dispatch = useDispatch();
  const [tabState, setTabState] = useState("dashboard");
  const { isOpen, onOpen, onClose } = useDisclosure();
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  const router = useRouter();
  const dashboarScreendName = router.pathname.split("/dashboard/")[1];
  const [secondModalIsOpen, setSecondModalIsOpen] = useState(false);

  const openSecondModal = () => {
    setSecondModalIsOpen(true);
  };

  const closeSecondModal = () => {
    setSecondModalIsOpen(false);
  };

  function handleLogout() {
    dispatch(clearUserId());
    window.location.href = `${API_BASE_URL}/auth/logout`;
  }

  return (
    <div>
      <div className="flex">
        <div className="sideBarHold min-h-screen w-24 hidden md:flex flex-col gap-8 items-center justify-center">
          <div className="relative  flex flex-col gap-8 items-center justify-center">
            <div
              className="expandButtonHold rounded w-10 h-10 flex relative cursor-pointer -top-6 justify-center items-center"
              onClick={onOpen}
            >
              <Image quality={100} src={expandBtn} priority alt="expand" />
            </div>
            {/* sidebar non-expanded */}
            <div className="relative mt-4 -top-5">
              <Image
                src={diamondSidebarIconsHold}
                alt="expand"
                className="diamondSidebarIconsHold "
              />
              <div className="flex flex-col sidebarIconsHold absolute top-1/2 left-1/2 transform items-center gap-3 -translate-x-1/2 -translate-y-1/2">
                <Link href={"/dashboard"}>
                  <div
                    className={`${
                      dashboarScreendName === undefined
                        ? "activeTabSidebar"
                        : dashboarScreendName === "Megaprize"
                        ? "activeTabSidebar"
                        : dashboarScreendName === "Communitychallenge"
                        ? "activeTabSidebar"
                        : "inactiveTabSidebar"
                    } flex justify-center items-center w-12 h-12 sidebarIndivitualIcon`}
                  >
                    <MdDashboard
                      className="text-lg cursor-pointer"
                      onClick={() => setTabState("dashboard")}
                    />
                  </div>
                </Link>

                <Link href={"/dashboard/Marketplace"}>
                  <div
                    className={`${
                      dashboarScreendName === "Marketplace"
                        ? "activeTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                        : "inactiveTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                    }`}
                  >
                    <IoBagHandleOutline className="text-lg cursor-pointer font-bold" />
                  </div>
                </Link>

                <Link href={"/dashboard/Inventory"}>
                  <div
                    className={`${
                      dashboarScreendName === "Inventory"
                        ? "activeTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                        : "inactiveTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                    }`}
                  >
                    <MdInventory className="text-lg cursor-pointer" />
                  </div>
                </Link>

                <Link href={"/dashboard/Premium"}>
                  <div
                    className={`${
                      dashboarScreendName === "Premium"
                        ? "activeTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                        : "inactiveTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                    }`}
                  >
                    <MdWorkspacePremium className="text-lg cursor-pointer" />
                  </div>
                </Link>

                {/* <Link href={"/dashboard/Stats"}>
                  <div
                    className={`${
                      dashboarScreendName === "Stats"
                        ? "activeTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                        : "inactiveTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                    }`}
                  >
                    <AiOutlineBarChart className="text-xl cursor-pointer" />
                  </div>
                </Link> */}

                <Link href={"/dashboard/Tournament"}>
                  <div
                    className={`${
                      dashboarScreendName === "Tournament"
                        ? "activeTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                        : "inactiveTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                    }`}
                  >
                    <TbTournament className="text-xl cursor-pointer" />
                  </div>
                </Link>

                <Link href={"/dashboard/Team"}>
                  <div
                    className={`${
                      dashboarScreendName === "Team"
                        ? "activeTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                        : "inactiveTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                    }`}
                  >
                    <FaUsers className="text-xl cursor-pointer" />
                  </div>
                </Link>
              </div>
            </div>

            <div className="relative">
              <Image
                src={dashboardSidebarDiamond2}
                alt="expand"
                className=" h-28"
              />
              <div className="flex flex-col sidebarIconsHold absolute top-1/2 left-1/2 transform items-center gap-3 -translate-x-1/2 -translate-y-1/2">
                <Link href={"/dashboard/Profile"}>
                  <div
                    className={`${
                      dashboarScreendName === "Profile"
                        ? "activeTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                        : "inactiveTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                    }`}
                  >
                    <BiUserCircle className="text-2xl cursor-pointer" />
                  </div>
                </Link>

                <Link href={"/dashboard/Settings"}>
                  <div
                    className={`${
                      dashboarScreendName === "Settings"
                        ? "activeTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                        : "inactiveTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                    }`}
                  >
                    <IoSettingsOutline className="text-lg cursor-pointer" />
                  </div>
                </Link>
              </div>
            </div>

            <div className="mt-12 cursor-pointer" onClick={openSecondModal}>
              <BsBoxArrowInLeft className="text-2xl text-white" />
            </div>

            {/* END */}
          </div>

          <>
            <Drawer placement={"left"} onClose={onClose} isOpen={isOpen}>
              <DrawerOverlay />
              <DrawerContent>
                <DrawerHeader>
                  <div
                    className="expandButtonHold rounded w-10 h-10 flex relative mt-6 ml-2 justify-center items-center cursor-pointer"
                    onClick={onClose}
                  >
                    <Image
                      quality={100}
                      src={drawerCloseBtn}
                      priority
                      alt="expand"
                      className="cursor-pointer"
                    />
                  </div>
                </DrawerHeader>
                <DrawerBody>
                  <div>
                    <div className="flex flex-col md:gap-8 gap-7 mt-3 items-start">
                      <Link href={"/dashboard"}>
                        <div className="flex gap-6 items-center">
                          <div
                            className={`${
                              dashboarScreendName === undefined
                                ? "activeTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                                : "inactiveTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                            }`}
                          >
                            <MdDashboard
                              className="text-lg cursor-pointer"
                              onClick={() => setTabState("dashboard")}
                            />
                          </div>
                          <p
                            onClick={() => setTabState("dashboard")}
                            className={`${
                              dashboarScreendName === undefined
                                ? "text-white interFont md:text-lg drawerText lg:text-xl text-sm"
                                : " drawerText sidebarText md:text-lg lg:text-xl text-sm interFont"
                            }`}
                          >
                            Dashboard
                          </p>
                        </div>
                      </Link>

                      <Link href={"/dashboard/Marketplace"}>
                        <div className="flex gap-6 items-center">
                          <div
                            className={`${
                              dashboarScreendName === "Marketplace"
                                ? "activeTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                                : "inactiveTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                            }`}
                          >
                            <IoBagHandleOutline className="text-lg cursor-pointer" />
                          </div>
                          <p
                            className={`${
                              dashboarScreendName === "Marketplace"
                                ? "text-white interFont md:text-lg lg:text-xl drawerText text-sm"
                                : "sidebarText drawerText md:text-lg lg:text-xl text-sm interFont"
                            }`}
                          >
                            Market place
                          </p>
                        </div>
                      </Link>

                      <Link href={"/dashboard/Inventory"}>
                        <div className="flex gap-6 items-center">
                          <div
                            className={`${
                              dashboarScreendName === "Inventory"
                                ? "activeTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                                : "inactiveTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                            }`}
                          >
                            <MdInventory className="text-lg cursor-pointer" />
                          </div>
                          <p
                            className={`${
                              dashboarScreendName === "Inventory"
                                ? "text-white interFont md:text-lg lg:text-xl drawerText text-sm"
                                : "sidebarText drawerText md:text-lg lg:text-xl text-sm interFont"
                            }`}
                          >
                            Inventory
                          </p>
                        </div>
                      </Link>

                      <Link href={"/dashboard/Premium"}>
                        <div className="flex gap-6 items-center">
                          <div
                            className={`${
                              dashboarScreendName === "Premium"
                                ? "activeTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                                : "inactiveTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                            }`}
                          >
                            <MdWorkspacePremium className="text-lg cursor-pointer" />
                          </div>
                          <p
                            className={`${
                              dashboarScreendName === "Premium"
                                ? "text-white interFont md:text-lg lg:text-xl drawerText text-sm"
                                : "sidebarText drawerText md:text-lg lg:text-xl text-sm interFont"
                            }`}
                          >
                            Premium
                          </p>
                        </div>
                      </Link>

                      {/* <Link href={"/dashboard/Stats"}>
                        <div className="flex gap-6 items-center">
                          <div
                            className={`${
                              dashboarScreendName === "Stats"
                                ? "activeTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                                : "inactiveTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                            }`}
                          >
                            <AiOutlineBarChart className="text-xl cursor-pointer" />
                            <p
                              className={`${
                                dashboarScreendName === "Stats"
                                  ? "text-white interFont md:text-lg lg:text-xl drawerText text-sm"
                                  : "sidebarText drawerText md:text-lg lg:text-xl text-sm interFont"
                              }`}
                            >
                              Stats
                            </p>
                          </div>
                        </div>
                      </Link> */}

                      <Link href={"/dashboard/Tournament"}>
                        <div className="flex gap-6 items-center">
                          <div
                            className={`${
                              dashboarScreendName === "Tournament"
                                ? "activeTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                                : "inactiveTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                            }`}
                          >
                            <TbTournament className="text-xl cursor-pointer" />
                            <p
                              className={`${
                                dashboarScreendName === "Tournament"
                                  ? "text-white interFont md:text-lg lg:text-xl drawerText text-sm"
                                  : "sidebarText drawerText md:text-lg lg:text-xl text-sm interFont"
                              }`}
                            >
                              Tournament
                            </p>
                          </div>
                        </div>
                      </Link>

                      <Link href={"/dashboard/Team"}>
                        <div className="flex gap-6 items-center">
                          <div
                            className={`${
                              dashboarScreendName === "Team"
                                ? "activeTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                                : "inactiveTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                            }`}
                          >
                            <FaUsers className="text-xl cursor-pointer" />
                            <p
                              className={`${
                                dashboarScreendName === "Team"
                                  ? "text-white interFont md:text-lg lg:text-xl drawerText text-sm"
                                  : "sidebarText drawerText md:text-lg lg:text-xl text-sm interFont"
                              }`}
                            >
                              Teams
                            </p>
                          </div>
                        </div>
                      </Link>

                      <Link href={"/dashboard/Profile"}>
                        <div className="flex gap-6 items-center">
                          <div
                            className={`${
                              dashboarScreendName === "Profile"
                                ? "activeTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                                : "inactiveTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                            }`}
                          >
                            <BiUserCircle className="text-2xl cursor-pointer" />
                          </div>
                          <p
                            className={`${
                              dashboarScreendName === "Profile"
                                ? "text-white interFont md:text-lg lg:text-xl drawerText text-sm"
                                : "sidebarText drawerText md:text-lg lg:text-xl text-sm interFont"
                            }`}
                          >
                            Profile
                          </p>
                        </div>
                      </Link>

                      <Link href={"/dashboard/Settings"}>
                        <div className="flex gap-6 items-center">
                          <div
                            className={`${
                              dashboarScreendName === "Settings"
                                ? "activeTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                                : "inactiveTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                            }`}
                          >
                            <IoSettingsOutline className="text-lg cursor-pointer" />
                          </div>
                          <p
                            className={`${
                              dashboarScreendName === "Settings"
                                ? "text-white interFont md:text-lg lg:text-xl drawerText text-sm"
                                : "sidebarText drawerText md:text-lg lg:text-xl text-sm interFont"
                            }`}
                          >
                            Settings
                          </p>
                        </div>
                      </Link>

                      <div
                        className="flex items-center gap-[1.3rem]"
                        onClick={openSecondModal}
                      >
                        <Image src={sidebarLogout} alt="" quality={100} />
                        <p className="text-white text-sm font-light md:text-xl interFont drawerText">
                          Logout
                        </p>
                      </div>
                    </div>
                  </div>
                </DrawerBody>
              </DrawerContent>
            </Drawer>
          </>
        </div>

        <div className="hidden md:block">
          <Image src={dashboardLine} alt="" quality={100} />
        </div>

        <div
          className="expandButtonHold rounded w-10 h-10 md:hidden flex relative cursor-pointer ml-4 top-6 z-10 justify-center items-center"
          onClick={onOpen}
        >
          <Image quality={100} src={expandBtn} priority alt="expand" />
        </div>

        <div className="md:hidden">
          <>
            <Drawer placement={"left"} onClose={onClose} isOpen={isOpen}>
              <DrawerOverlay />
              <DrawerContent>
                <DrawerHeader>
                  <div
                    className="expandButtonHold rounded w-10 h-10 flex relative mt-6 ml-2 justify-center items-center cursor-pointer"
                    onClick={onClose}
                  >
                    <Image
                      quality={100}
                      priority
                      src={drawerCloseBtn}
                      alt="expand"
                      className="cursor-pointer"
                    />
                  </div>
                </DrawerHeader>
                {/*  drawer mobile as well as big screens */}
                <DrawerBody>
                  <div>
                    <div className="flex flex-col md:gap-8 gap-7 mt-3 items-start">
                      {/* 
                                            <div className="flex flex-col justify-evenly h-screen -mt-6  items-start">
                                        */}

                      <div className="flex gap-6 items-center">
                        <Link href={"/dashboard"}>
                          <div
                            className={`${
                              dashboarScreendName === undefined
                                ? "activeTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                                : "inactiveTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                            }`}
                          >
                            <MdDashboard className="text-lg cursor-pointer" />
                          </div>
                        </Link>

                        <Link href={"/dashboard"}>
                          <p
                            className={`${
                              dashboarScreendName === "dashboard"
                                ? "text-white interFont md:text-lg drawerText lg:text-xl text-sm"
                                : " drawerText sidebarText md:text-lg lg:text-xl text-sm interFont"
                            }`}
                          >
                            Dashboard
                          </p>
                        </Link>
                      </div>

                      <div className="flex gap-6 items-center">
                        <Link href={"/dashboard/Marketplace"}>
                          <div
                            className={`${
                              dashboarScreendName === "Marketplace"
                                ? "activeTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                                : "inactiveTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                            }`}
                          >
                            <IoBagHandleOutline className="text-lg cursor-pointer" />
                          </div>
                        </Link>

                        <Link href={"/dashboard/Marketplace"}>
                          <p
                            className={`${
                              dashboarScreendName === "Marketplace"
                                ? "text-white interFont md:text-lg lg:text-xl drawerText text-sm"
                                : "sidebarText drawerText md:text-lg lg:text-xl text-sm interFont"
                            }`}
                          >
                            Market place
                          </p>
                        </Link>
                      </div>

                      <div className="flex gap-6 items-center">
                        <Link href={"/dashboard/Inventory"}>
                          <div
                            className={`${
                              dashboarScreendName === "Inventory"
                                ? "activeTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                                : "inactiveTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                            }`}
                          >
                            <MdInventory className="text-lg cursor-pointer" />
                          </div>
                        </Link>
                        <Link href={"/dashboard/Inventory"}>
                          <p
                            className={`${
                              dashboarScreendName === "Inventory"
                                ? "text-white interFont md:text-lg lg:text-xl drawerText text-sm"
                                : "sidebarText drawerText md:text-lg lg:text-xl text-sm interFont"
                            }`}
                          >
                            Inventory
                          </p>
                        </Link>
                      </div>

                      <div className="flex gap-6 items-center">
                        <Link href={"/dashboard/Premium"}>
                          <div
                            className={`${
                              dashboarScreendName === "Premium"
                                ? "activeTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                                : "inactiveTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                            }`}
                          >
                            <MdWorkspacePremium className="text-lg cursor-pointer" />
                          </div>
                        </Link>
                        <Link href={"/dashboard/Premium"}>
                          <p
                            className={`${
                              dashboarScreendName === "Premium"
                                ? "text-white interFont md:text-lg lg:text-xl drawerText text-sm"
                                : "sidebarText drawerText md:text-lg lg:text-xl text-sm interFont"
                            }`}
                          >
                            Premium
                          </p>
                        </Link>
                      </div>

                      {/* <div className="flex gap-6 items-center">
                        <Link href={"/dashboard/Stats"}>
                          <div
                            className={`${
                              dashboarScreendName === "Stats"
                                ? "activeTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                                : "inactiveTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                            }`}
                          >
                            <AiOutlineBarChart className="text-xl cursor-pointer" />
                          </div>
                        </Link>

                        <Link href={"/dashboard/Stats"}>
                          <p
                            className={`${
                              dashboarScreendName === "Stats"
                                ? "text-white interFont md:text-lg lg:text-xl drawerText text-sm"
                                : "sidebarText drawerText md:text-lg lg:text-xl text-sm interFont"
                            }`}
                          >
                            Stats
                          </p>
                        </Link>
                      </div> */}

                      <div className="flex gap-6 items-center">
                        <Link href={"/dashboard/Tournament"}>
                          <div
                            className={`${
                              dashboarScreendName === "Tournament"
                                ? "activeTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                                : "inactiveTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                            }`}
                          >
                            <TbTournament className="text-xl cursor-pointer" />
                          </div>
                        </Link>

                        <Link href={"/dashboard/Tournament"}>
                          <p
                            className={`${
                              dashboarScreendName === "Tournament"
                                ? "text-white interFont md:text-lg lg:text-xl drawerText text-sm"
                                : "sidebarText drawerText md:text-lg lg:text-xl text-sm interFont"
                            }`}
                          >
                            Tournament
                          </p>
                        </Link>
                      </div>

                      <div className="flex gap-6 items-center">
                        <Link href={"/dashboard/Team"}>
                          <div
                            className={`${
                              dashboarScreendName === "Team"
                                ? "activeTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                                : "inactiveTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                            }`}
                          >
                            <FaUsers className="text-xl cursor-pointer" />
                          </div>
                        </Link>

                        <Link href={"/dashboard/Team"}>
                          <p
                            className={`${
                              dashboarScreendName === "Team"
                                ? "text-white interFont md:text-lg lg:text-xl drawerText text-sm"
                                : "sidebarText drawerText md:text-lg lg:text-xl text-sm interFont"
                            }`}
                          >
                            Teams
                          </p>
                        </Link>
                      </div>

                      <div className="flex gap-6 items-center">
                        <Link href={"/dashboard/Profile"}>
                          <div
                            className={`${
                              dashboarScreendName === "Profile"
                                ? "activeTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                                : "inactiveTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                            }`}
                          >
                            <BiUserCircle className="text-2xl cursor-pointer" />
                          </div>
                        </Link>

                        <Link href={"/dashboard/Profile"}>
                          <p
                            className={`${
                              dashboarScreendName === "Profile"
                                ? "text-white interFont md:text-lg lg:text-xl drawerText text-sm"
                                : "sidebarText drawerText md:text-lg lg:text-xl text-sm interFont"
                            }`}
                          >
                            Profile
                          </p>
                        </Link>
                      </div>

                      <div className="flex gap-6 items-center">
                        <Link href={"/dashboard/Settings"}>
                          <div
                            className={`${
                              dashboarScreendName === "Settings"
                                ? "activeTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                                : "inactiveTabSidebar flex justify-center items-center w-12 h-12 sidebarIndivitualIcon"
                            }`}
                          >
                            <IoSettingsOutline className="text-lg cursor-pointer" />
                          </div>
                        </Link>

                        <Link href={"/dashboard/Settings"}>
                          <p
                            className={`${
                              dashboarScreendName === "Settings"
                                ? "text-white interFont md:text-lg lg:text-xl drawerText text-sm"
                                : "sidebarText drawerText md:text-lg lg:text-xl text-sm interFont"
                            }`}
                          >
                            Settings
                          </p>
                        </Link>
                      </div>

                      <div
                        className="flex items-center gap-[1.3rem] relative left-1"
                        onClick={openSecondModal}
                      >
                        <Image src={sidebarLogout} alt="" quality={100} />
                        <p className="text-white text-sm font-light md:text-xl interFont drawerText">
                          Logout
                        </p>
                      </div>
                      <br />
                    </div>
                  </div>
                </DrawerBody>
              </DrawerContent>
            </Drawer>
          </>
        </div>
      </div>

      {/*  MODAL Logout*/}

      <div className="relative">
        <Modal isOpen={secondModalIsOpen} onClose={closeSecondModal}>
          <ModalOverlay />
          <ModalContent className="LogoutModel">
            <div className="flex w-full justify-end cursor-pointer relative">
              <Image
                src={closeBtn}
                alt=""
                quality={100}
                onClick={closeSecondModal}
              />
            </div>
            <ModalBody>
              <div className="Title-logout mt-10">
                <p className="americanCaptainFontText text-center offWhite text-6xl mt-2 font-normal">
                  LOG OUT NOW!
                </p>
              </div>
              <div className="Subtitle-logout">
                <p className="proxonFont text-center offWhite text-xl mt-2 font-normal">
                  Are you sure you want to log out?
                </p>
              </div>
              <div className="Buttons mt-10 justify-evenly flex">
                <button
                  className="text-white dashBoardHeroBtn uppercase h-9 w-28"
                  onClick={closeSecondModal}
                >
                  Cancel
                </button>
                <button
                  className="text-white dashBoardHeroBtn uppercase h-9 w-28"
                  // onClick={() => signOut().then((res) => router.push("/"))}
                  onClick={handleLogout}
                >
                  Yes
                </button>
              </div>
            </ModalBody>
          </ModalContent>
        </Modal>
      </div>
    </div>
  );
};

export default DashboardSidebar;
