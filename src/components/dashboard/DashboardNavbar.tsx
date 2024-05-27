import React, { useEffect, useState } from "react";
import Image from "next/image";
import discord from "../../assets/discorLoginDashboard.svg";
import riotId from "../../assets/riotDashboardLogin.svg";
import { Tooltip } from "@chakra-ui/react";
import coins from "../../assets/solochallengeCoin.svg";
import Link from "next/link";
import UserProfile from "../../assets/megaPrizeUserIon.png";
import { AppState } from "@/utils/store";
import { useSelector } from "react-redux";

const truncateName = (name: string, maxLength: number) => {
  if (name.length <= maxLength) {
    return name;
  } else {
    return name.substring(0, maxLength) + "...";
  }
};

const DashboardNavbar = () => {
  const [user, setUser] = useState<any>(null);
  const [username, setUserName] = useState("BOB");
  const userId = useSelector((state: AppState) => state.auth.userId);
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/user/getuserdata?uid=${userId}`
        );
        if (response.ok) {
          const data = await response.json();
          setUser(data);
          setUserName(data?.name ? truncateName(data?.name, 12) : "");
        } else {
          console.error("Error fetching users data:", response.status);
        }
      } catch (error) {
        console.error("Error fetching users data:", error);
      }
    };
    fetchUserData();
  }, [API_BASE_URL, userId]);

  function handleLogIn() {
    window.location.href = `${API_BASE_URL}/auth/riot`;
  }

  return (
    <div>
      <div className="w-full">
        <div className="flex justify-between items-center w-full">
          <div className="flex justify-center w-full pl-28">
          <button
                                className="dashBoardRedBtn text-red-500 uppercase "
                                onClick={handleLogIn}
                              >
                              Connect with Roit</button>
          </div>
          <div className="flex justify-end">
            <div className="flex items-center w-56 h-12 overflow-hidden justify-center userProfileHold">
              <div className="flex">
                <p className="userProfileLine w-1"></p>
                <p className="userProfileLine w-1"></p>
              </div>
              <Link href={"/dashboard/Profile"}>
                <div className="flex items-center gap-4">
                  <div className="flex flex-col">
                    {user && (
                      <>
                        <p className="uppercase font-semibold text-white text-sm">
                          {username}
                        </p>
                        <div className="flex items-center justify-end space-x-2">
                          <Image src={coins} alt="" className="w-4 h-4" />
                          <p className="text-xs text-white uppercase">
                            {user.tokens}
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                  {user?.premium ? (
                    <div className="wrapper-animation">
                      <div className="border-animation"></div>
                      <div className="main-element-animation">
                        {user?.image ? (
                          <Image
                            src={user.image}
                            height={33}
                            width={33}
                            className="profile-image"
                            alt="User Profile"
                          />
                        ) : (
                          <Image
                            src={UserProfile}
                            height={33}
                            width={33}
                            className="profile-image"
                            alt="Default Profile"
                          />
                        )}
                      </div>
                    </div>
                  ) : (
                    <div>
                      {user?.image ? (
                        <Image
                          src={user.image}
                          height={100}
                          width={100}
                          className="w-10 h-10 rounded-full object-cover"
                          alt=""
                        />
                      ) : (
                        <Image
                          src={UserProfile}
                          height={100}
                          width={100}
                          className="w-10 h-10 rounded-full object-cover"
                          alt=""
                        />
                      )}
                    </div>
                  )}
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* <div className="flex justify-end">
          <div className="flex items-center gap-12 w-48 mt-4 justify-center">
            <Tooltip hasArrow placement={"bottom"} label="Login with Discord">
              <Image src={discord} alt="" className=" cursor-pointer" />
            </Tooltip>

            <Tooltip hasArrow placement={"bottom"} label="Login with Riot">
              <Image
                onClick={handleLogIn}
                src={riotId}
                alt=""
                className=" cursor-pointer w-6"
              />
            </Tooltip>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default DashboardNavbar;
