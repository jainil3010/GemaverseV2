import React from "react";
import Image from "next/image";
import Link from "next/link";
import { IoBagHandleOutline } from "react-icons/io5";
import { MdInventory } from "react-icons/md";
import { IoSettingsOutline } from "react-icons/io5";
import expandBtn from "../../assets/dashboardExpandBtn.png";
import { BsBoxArrowInLeft } from "react-icons/bs";
import { useState } from "react";
import { MdWorkspacePremium } from "react-icons/md";
import { FaUsers } from "react-icons/fa";
import { BiUserCircle } from "react-icons/bi";
import { MdDashboard } from "react-icons/md";
import { TbTournament } from "react-icons/tb";
import { AiOutlineBarChart } from "react-icons/ai";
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

  // Helper function to determine if a route is active
  const isActive = (route: string | undefined) => {
    if (route === undefined) {
      return dashboarScreendName === undefined ||
        dashboarScreendName === "Megaprize" ||
        dashboarScreendName === "Communitychallenge";
    }
    return dashboarScreendName === route;
  };

  // Navigation items configuration
  const mainNavItems = [
    { href: "/dashboard", route: undefined, icon: MdDashboard, label: "Dashboard" },
    { href: "/dashboard/Marketplace", route: "Marketplace", icon: IoBagHandleOutline, label: "Marketplace" },
    { href: "/dashboard/Inventory", route: "Inventory", icon: MdInventory, label: "Inventory" },
    { href: "/dashboard/Premium", route: "Premium", icon: MdWorkspacePremium, label: "Premium" },
    { href: "/dashboard/aistats", route: "aistats", icon: AiOutlineBarChart, label: "AI Stats" },
    { href: "/dashboard/Tournament", route: "Tournament", icon: TbTournament, label: "Tournament" },
    { href: "/dashboard/Team", route: "Team", icon: FaUsers, label: "Teams" },
  ];

  const bottomNavItems = [
    { href: "/dashboard/Profile", route: "Profile", icon: BiUserCircle, label: "Profile" },
    { href: "/dashboard/Settings", route: "Settings", icon: IoSettingsOutline, label: "Settings" },
  ];

  return (
    <div>
      <div className="flex left-[1rem] relative sm:left-0 sm:static">
        {/* Desktop Sidebar */}
        <div className="sidebar-modern h-screen w-24 hidden md:flex flex-col gap-8 items-center justify-center">
          <div className="relative flex flex-col gap-8 items-center justify-center">
            {/* Expand Button */}
            <div
              className="glass-card-subtle rounded-xl w-10 h-10 flex relative cursor-pointer -top-6 justify-center items-center hover:scale-105 transition-transform"
              onClick={onOpen}
            >
              <Image quality={100} src={expandBtn} priority alt="expand" />
            </div>

            {/* Main Navigation Icons */}
            <div className="mt-4 -top-5 flex flex-col items-center gap-3">
              {mainNavItems.map((item) => (
                <Link href={item.href} key={item.href}>
                  <div
                    className={`${
                      isActive(item.route)
                        ? "sidebar-icon-active"
                        : "sidebar-icon-modern"
                    } flex justify-center items-center w-12 h-12`}
                  >
                    <item.icon
                      className={`text-xl cursor-pointer ${
                        isActive(item.route) ? "text-white" : "text-gray-400"
                      }`}
                    />
                  </div>
                </Link>
              ))}
            </div>

            {/* Bottom Navigation Icons */}
            <div className="mt-8 flex flex-col items-center gap-3">
              {bottomNavItems.map((item) => (
                <Link href={item.href} key={item.href}>
                  <div
                    className={`${
                      isActive(item.route)
                        ? "sidebar-icon-active"
                        : "sidebar-icon-modern"
                    } flex justify-center items-center w-12 h-12`}
                  >
                    <item.icon
                      className={`text-2xl cursor-pointer ${
                        isActive(item.route) ? "text-white" : "text-gray-400"
                      }`}
                    />
                  </div>
                </Link>
              ))}
            </div>

            {/* Logout Icon */}
            <div
              className="mt-12 cursor-pointer p-3 rounded-xl hover:bg-red-500/20 transition-all duration-300"
              onClick={openSecondModal}
            >
              <BsBoxArrowInLeft className="text-2xl text-gray-400 hover:text-red-400 transition-colors" />
            </div>
          </div>

          {/* Desktop Drawer */}
          <Drawer placement={"left"} onClose={onClose} isOpen={isOpen}>
            <DrawerOverlay className="backdrop-blur-sm" />
            <DrawerContent className="drawer-modern" style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
              <DrawerHeader style={{ flexShrink: 0 }}>
                <div
                  className="glass-card-subtle rounded-xl w-10 h-10 flex relative mt-6 ml-2 justify-center items-center cursor-pointer hover:scale-105 transition-transform"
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
              <DrawerBody 
                className="scrollbar-modern" 
                style={{ 
                  overflowY: 'auto', 
                  flex: 1, 
                  minHeight: 0,
                  paddingBottom: '2rem'
                }}
              >
                <div className="flex flex-col md:gap-6 gap-5 mt-3 items-start">
                  {mainNavItems.map((item) => (
                    <Link href={item.href} key={item.href} className="w-full">
                      <div className="flex gap-4 items-center group p-2 rounded-xl hover:bg-white/5 transition-all duration-300">
                        <div
                          className={`${
                            isActive(item.route)
                              ? "sidebar-icon-active"
                              : "sidebar-icon-modern"
                          } flex justify-center items-center w-12 h-12`}
                        >
                          <item.icon
                            className={`text-xl ${
                              isActive(item.route) ? "text-white" : "text-gray-400"
                            }`}
                          />
                        </div>
                        <p
                          className={`${
                            isActive(item.route)
                              ? "text-white font-medium"
                              : "text-gray-400"
                          } text-base transition-colors group-hover:text-white`}
                        >
                          {item.label}
                        </p>
                      </div>
                    </Link>
                  ))}

                  <div className="w-full h-px bg-gradient-to-r from-purple-500/30 to-transparent my-2" />

                  {bottomNavItems.map((item) => (
                    <Link href={item.href} key={item.href} className="w-full">
                      <div className="flex gap-4 items-center group p-2 rounded-xl hover:bg-white/5 transition-all duration-300">
                        <div
                          className={`${
                            isActive(item.route)
                              ? "sidebar-icon-active"
                              : "sidebar-icon-modern"
                          } flex justify-center items-center w-12 h-12`}
                        >
                          <item.icon
                            className={`text-2xl ${
                              isActive(item.route) ? "text-white" : "text-gray-400"
                            }`}
                          />
                        </div>
                        <p
                          className={`${
                            isActive(item.route)
                              ? "text-white font-medium"
                              : "text-gray-400"
                          } text-base transition-colors group-hover:text-white`}
                        >
                          {item.label}
                        </p>
                      </div>
                    </Link>
                  ))}

                  <div className="w-full h-px bg-gradient-to-r from-purple-500/30 to-transparent my-2" />

                  <div
                    className="flex items-center gap-4 p-2 rounded-xl cursor-pointer hover:bg-red-500/10 transition-all duration-300 w-full group"
                    onClick={openSecondModal}
                  >
                    <Image src={sidebarLogout} alt="" quality={100} className="w-10" />
                    <p className="text-gray-400 text-base group-hover:text-red-400 transition-colors">
                      Logout
                    </p>
                  </div>
                </div>
              </DrawerBody>
            </DrawerContent>
          </Drawer>
        </div>

        {/* Mobile Menu Button */}
        <div
          className="glass-card-subtle rounded-xl w-10 h-10 md:hidden flex relative cursor-pointer ml-4 top-6 z-10 justify-center items-center hover:scale-105 transition-transform"
          onClick={onOpen}
        >
          <Image quality={100} src={expandBtn} priority alt="expand" />
        </div>

        {/* Mobile Drawer */}
        <div className="md:hidden">
          <Drawer placement={"left"} onClose={onClose} isOpen={isOpen}>
            <DrawerOverlay className="backdrop-blur-sm" />
            <DrawerContent className="drawer-modern" style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
              <DrawerHeader style={{ flexShrink: 0 }}>
                <div
                  className="glass-card-subtle rounded-xl w-10 h-10 flex relative mt-6 ml-2 justify-center items-center cursor-pointer hover:scale-105 transition-transform"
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
              <DrawerBody 
                className="scrollbar-modern" 
                style={{ 
                  overflowY: 'auto', 
                  flex: 1, 
                  minHeight: 0,
                  paddingBottom: '2rem'
                }}
              >
                <div className="flex flex-col gap-5 mt-3 items-start">
                  {mainNavItems.map((item) => (
                    <Link href={item.href} key={item.href} className="w-full">
                      <div className="flex gap-4 items-center group p-2 rounded-xl hover:bg-white/5 transition-all duration-300">
                        <div
                          className={`${
                            isActive(item.route)
                              ? "sidebar-icon-active"
                              : "sidebar-icon-modern"
                          } flex justify-center items-center w-11 h-11`}
                        >
                          <item.icon
                            className={`text-lg ${
                              isActive(item.route) ? "text-white" : "text-gray-400"
                            }`}
                          />
                        </div>
                        <p
                          className={`${
                            isActive(item.route)
                              ? "text-white font-medium"
                              : "text-gray-400"
                          } text-sm transition-colors group-hover:text-white`}
                        >
                          {item.label}
                        </p>
                      </div>
                    </Link>
                  ))}

                  <div className="w-full h-px bg-gradient-to-r from-purple-500/30 to-transparent my-2" />

                  {bottomNavItems.map((item) => (
                    <Link href={item.href} key={item.href} className="w-full">
                      <div className="flex gap-4 items-center group p-2 rounded-xl hover:bg-white/5 transition-all duration-300">
                        <div
                          className={`${
                            isActive(item.route)
                              ? "sidebar-icon-active"
                              : "sidebar-icon-modern"
                          } flex justify-center items-center w-11 h-11`}
                        >
                          <item.icon
                            className={`text-xl ${
                              isActive(item.route) ? "text-white" : "text-gray-400"
                            }`}
                          />
                        </div>
                        <p
                          className={`${
                            isActive(item.route)
                              ? "text-white font-medium"
                              : "text-gray-400"
                          } text-sm transition-colors group-hover:text-white`}
                        >
                          {item.label}
                        </p>
                      </div>
                    </Link>
                  ))}

                  <div className="w-full h-px bg-gradient-to-r from-purple-500/30 to-transparent my-2" />

                  <div
                    className="flex items-center gap-4 p-2 rounded-xl cursor-pointer hover:bg-red-500/10 transition-all duration-300 w-full group"
                    onClick={openSecondModal}
                  >
                    <Image src={sidebarLogout} alt="" quality={100} className="w-9" />
                    <p className="text-gray-400 text-sm group-hover:text-red-400 transition-colors">
                      Logout
                    </p>
                  </div>
                </div>
              </DrawerBody>
            </DrawerContent>
          </Drawer>
        </div>
      </div>

      {/* Logout Modal */}
      <div className="relative">
        <Modal isOpen={secondModalIsOpen} onClose={closeSecondModal}>
          <ModalOverlay className="backdrop-blur-sm" />
          <ModalContent className="modal-modern mx-4">
            <div className="flex w-full justify-end cursor-pointer p-4">
              <div
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                onClick={closeSecondModal}
              >
                <Image
                  src={closeBtn}
                  alt=""
                  quality={100}
                  className="w-5 h-5"
                />
              </div>
            </div>
            <ModalBody className="pb-8">
              <div className="text-center">
                <h2 className="AmericanCaptain gradient-text text-5xl md:text-6xl font-normal mb-4">
                  LOG OUT NOW!
                </h2>
                <p className="proxonFont text-gray-300 text-lg mb-8">
                  Are you sure you want to log out?
                </p>
                <div className="flex justify-center gap-4">
                  <button
                    className="btn-modern-secondary px-8"
                    onClick={closeSecondModal}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn-modern-primary px-8"
                    onClick={handleLogout}
                  >
                    Yes, Logout
                  </button>
                </div>
              </div>
            </ModalBody>
          </ModalContent>
        </Modal>
      </div>
    </div>
  );
};

export default DashboardSidebar;
