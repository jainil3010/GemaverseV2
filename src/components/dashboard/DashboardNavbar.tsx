import React, { useEffect, useState } from "react";
import Image from "next/image";
import coins from "../../assets/solochallengeCoin.svg";
import Link from "next/link";
import UserProfile from "../../assets/megaPrizeUserIon.png";
import { AppState } from "@/utils/store";
import { useSelector } from "react-redux";
import { apiFetch } from "@/lib/api";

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

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const data = await apiFetch<any>(`/user/getuserdata?uid=${userId}`);
        setUserdata(data);
      } catch (error) {
        console.error("Error fetching users data:", error);
      }
    };
    fetchUserData();
  }, [userId]);

  return (
    <div>
      <div className="w-full">
        <div className="flex justify-end">
          <div className="flex items-center w-56 h-12 overflow-hidden justify-center userProfileHold">
            <Link href={"/dashboard/Profile"}>
              <div className="flex items-center gap-4">
                <div className="flex flex-col">
                  {(user || userdata) && (
                    <>
                      <p className="uppercase font-semibold text-white text-sm">
                        {user?.name || userdata?.name}
                      </p>
                      <div className="flex items-center justify-end space-x-2">
                        <Image src={coins} alt="" className="w-4 h-4" />
                        <p className="text-xs text-white uppercase">
                          {user?.tokens || userdata?.tokens}
                        </p>
                      </div>
                    </>
                  )}
                </div>
                {user?.premium || userdata?.premium ? (
                  <div className="wrapper-animation">
                    <div className="border-animation"></div>
                    <div className="main-element-animation">
                      {user?.image || userdata?.image ? (
                        <Image
                          src={user?.image || userdata?.image}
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
                    {user?.image || userdata?.image ? (
                      <Image
                        src={user?.image || userdata?.image}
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
    </div>
  );
};

export default DashboardNavbar;
