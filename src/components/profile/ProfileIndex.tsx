import React, { useState, useEffect } from "react";
import Image from "next/image";
import Valorantlogo from "../../assets/CITYPNG 1.png";
import { NextRouter, useRouter } from "next/router";
import { useSelector } from "react-redux";
import { AppState } from "@/utils/store";
import AIDeepAnalysis from "./AIDeepAnalysis";
import { apiFetch } from "@/lib/api";

const ProfileIndex = () => {
  const router: NextRouter = useRouter();
  const userId = useSelector((state: AppState) => state.auth.userId);
  const [userData, setUserData] = useState<any>();
  const [totalTokens, setTotalTokens] = useState<number>(0);
  const [userLastFiveData, setUserLastFiveData] = useState<any>();
  const [challengeHistory, setChallengeHistory] = useState<any>();

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const data = await apiFetch<any>(`/user/getuserdata?uid=${userId}`);
        setUserData(data);
        setTotalTokens((data?.usedTokens || 0) + (data?.tokens || 0));
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error("Error fetching users data:", error);
      }
      try {
        const lastFive = await apiFetch<any>(`/user/getuserlastfivedata?uid=${userId}`);
        setUserLastFiveData(lastFive);
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error("Error fetching users stats:", error);
      }
      try {
        const history = await apiFetch<any>(`/user/getchallengehistory?uid=${userId}`);
        setChallengeHistory(history);
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error("Error fetching users challenge data:", error);
      }
    };
    fetchAll();
  }, [userId]);

  return (
    <div className="p-4 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0F1923] to-[#1A1A27] p-4 rounded-lg border border-gray-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full overflow-hidden border border-gray-700">
              {userData?.image ? (
                <Image src={userData?.image} alt="" width={64} height={64} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gray-700" />
              )}
            </div>
            <div>
              <p className="text-white text-xl font-semibold uppercase">
                {userData?.name}
              </p>
              {userData?.valorant_connect && (
                <div className="flex items-center gap-2 text-gray-300 text-xs">
                  <Image src={Valorantlogo} alt="Valorant Logo" />
                  <span>Playing as {userData?.valorant_name}#{userData?.valorant_tag}</span>
                </div>
              )}
            </div>
          </div>
          {userData?.premium && (
            <button className="dashBoardRedBtn text-white px-3 py-1 uppercase">Premium</button>
          )}
        </div>
      </div>

      {/* Stats summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800 text-center">
          <p className="text-gray-400 text-xs">TOTAL TOKENS</p>
          <p className="text-3xl font-bold">{totalTokens}</p>
        </div>
        <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800 text-center">
          <p className="text-gray-400 text-xs">CURRENT TOKENS</p>
          <p className="text-3xl font-bold">{userData?.tokens || 0}</p>
        </div>
        <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800 text-center">
          <p className="text-gray-400 text-xs">USED TOKENS</p>
          <p className="text-3xl font-bold">{userData?.usedTokens || 0}</p>
        </div>
      </div>

      {/* Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-gray-400 text-sm font-medium">CHALLENGE HISTORY</h2>
          </div>
          <div className="divide-y divide-gray-800">
            {challengeHistory?.length > 0 ? (
              challengeHistory.map((item: any, index: number) => (
                <div key={item._id} className="py-2 flex items-center justify-between text-xs">
                  <div className="text-gray-400">{index + 1}</div>
                  <div className="flex-1 text-gray-400 ml-2">{item.createdAt}</div>
                  <div className="uppercase text-white">{item.game}</div>
                  <div className="text-yellow-400">{item.tokenAwarded}</div>
                </div>
              ))
            ) : (
              <p className="text-gray-400 text-xs">No Data Available</p>
            )}
          </div>
        </div>
        <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-gray-400 text-sm font-medium">MATCH HISTORY</h2>
          </div>
          <div className="divide-y divide-gray-800">
            {userLastFiveData?.length > 0 ? (
              userLastFiveData.map((item: any, index: number) => (
                <div key={item.id || index} className="py-2 flex items-center justify-between text-xs">
                  <div className="text-gray-400">#{index + 1}</div>
                  <div className="flex-1 text-gray-400 ml-2">{item.matchData?.matchInfo?.gameStartMillis}</div>
                </div>
              ))
            ) : (
              <p className="text-gray-400 text-xs">No Data Available</p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6">
        <AIDeepAnalysis data={userLastFiveData} />
      </div>
    </div>
  );
};

export default ProfileIndex;
