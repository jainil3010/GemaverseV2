import React, { useEffect, useState } from "react";
import Image from "next/image";
import discord from "../../assets/discorLoginDashboard.svg";
import riotId from "../../assets/riotDashboardLogin.svg";
import coins from "../../assets/solochallengeCoin.svg";
import Link from "next/link";
import UserProfile from "../../assets/megaPrizeUserIon.png";
import { AppState } from "@/utils/store";
import { useSelector } from "react-redux";
import { useRouter } from "next/router";

interface DashboardNavbarProps {
  user: any | null;
}

const truncateName = (name: string, maxLength: number) => {
  if (name.length <= maxLength) {
    return name;
  } else {
    return name.substring(0, maxLength) + "...";
  }
};

const DashboardNavbar: React.FC<DashboardNavbarProps> = ({ user }) => {
  const [userdata, setUserdata] = useState<any>(null);
  const userId = useSelector((state: AppState) => state.auth.userId);
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
  const router = useRouter();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/user/getuserdata?uid=${userId}`
        );
        if (response.ok) {
          const data = await response.json();
          setUserdata(data);
        } else {
          console.error("Error fetching users data:", response.status);
        }
      } catch (error) {
        console.error("Error fetching users data:", error);
      }
    };
    fetchUserData();
  }, [API_BASE_URL, userId]);

  // function handleLogIn() {
  //   window.location.href = `${API_BASE_URL}/auth/riot`;
  // }
  function setCookie(name: string, value: any, days: number) {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = name + "=" + value + "; expires=" + expires + "; path=/";
  }

  async function handleLogIn() {
    const urlParams = new URLSearchParams(window.location.search);
    const ref = urlParams.get("ref");
    if (ref) {
      setCookie("referralCode", ref, 1);

      window.location.href = `${API_BASE_URL}/auth/google`;
    } else {
      window.location.href = `${API_BASE_URL}/auth/google`;
    }
  }
 
  // // Referral logic for signup or dashboard
  // useEffect(() => {
  //   const { referralCode } = router.query;

  //   if (userId) {
  //     // If the user is logged in, redirect to the dashboard
  //     router.push("/dashboard");
  //   } else if (referralCode) {
  //     // If there's a referral code and the user is not logged in, store it temporarily
  //     localStorage.setItem("referralCode", referralCode as string);
  //   }
  // }, [router, userId]);

  return (
    <div>
      {!(user?.valorant_connect || userdata?.valorant_connect) ? (
        <div className="relative isolate flex items-center gap-x-6 overflow-hidden bg-black px-6 py-2.5 sm:px-3.5 sm:before:flex-1">
          <div
            className="absolute left-[max(-7rem,calc(50%-52rem))] top-1/2 -z-10 -translate-y-1/2 transform-gpu blur-2xl"
            aria-hidden="true"
          ></div>
          <div
            className="absolute left-[max(45rem,calc(50%+8rem))] top-1/2 -z-10 -translate-y-1/2 transform-gpu blur-2xl"
            aria-hidden="true"
          ></div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="text-lg leading-6 text-white">
              <strong className="font-semibold">Connect Riot</strong>
              <svg
                viewBox="0 0 2 2"
                className="mx-2 inline h-0.5 w-0.5 fill-current"
                aria-hidden="true"
              >
                <circle cx={1} cy={1} r={1} />
              </svg>
              Connect your valorant account with us.
            </p>
            <button
              onClick={handleLogIn}
              className="dashBoardRedBtn flex items-center justify-center text-white uppercase"
            >
              Authenticate with Riot
              <span aria-hidden="true" className="ml-2">
                <Image
                  onClick={handleLogIn}
                  src={riotId}
                  alt="Riot Logo"
                  className="cursor-pointer w-6"
                />
              </span>
            </button>
          </div>
          <div className="flex flex-1 justify-end">
            <button
              type="button"
              className="-m-3 p-3 focus-visible:outline-offset-[-4px]"
            >
              <span className="sr-only">Dismiss</span>
            </button>
          </div>
        </div>
      ) : (
        <></>
      )}

      <div className="w-full">
        <div className="flex justify-end">
          <div className="flex items-center w-56 h-12 overflow-hidden justify-center userProfileHold">
            <div className="flex">
              <p className="userProfileLine w-1"></p>
              <p className="userProfileLine w-1"></p>
            </div>
            <Link href={"/dashboard/Profile"}>
              <div className="flex items-center gap-4">
                <div className="flex flex-col">
                  {(user || userdata) && (
                    <>
                      <p className="uppercase font-semibold text-white text-sm">
                        {(user?.name || userdata?.name)}
                      </p>
                      <div className="flex items-center justify-end space-x-2">
                        <Image src={coins} alt="" className="w-4 h-4" />
                        <p className="text-xs text-white uppercase">
                          {(user?.tokens || userdata?.tokens)}
                        </p>
                      </div>
                    </>
                  )}
                </div>
                {(user?.premium || userdata?.premium) ? (
                  <div className="wrapper-animation">
                    <div className="border-animation"></div>
                    <div className="main-element-animation">
                      {(user?.image || userdata?.image) ? (
                        <Image
                          src={(user?.image || userdata?.image)}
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
                    {(user?.image || userdata?.image) ? (
                      <Image
                        src={(user?.image || userdata?.image)}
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

        <div className="flex justify-end">
          <div className="flex items-center gap-12 w-48 mt-4 justify-center">
            <Link href="https://discord.gg/Jzed6pEmYz" target="_blank">
              <Image src={discord} alt="Discord" className=" cursor-pointer" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardNavbar;
