import React, { useEffect, useState } from "react";
import Image from "next/image";
import UserProfile from "../../assets/megaPrizeUserIon.png";
import diamondPremium from "../../assets/megaPrizePremium.svg";
import { useRouter, NextRouter } from "next/router";
import { useSelector } from "react-redux";
import { AppState } from "@/utils/store";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { apiFetch } from "@/lib/api";
import { Trophy, Users, Award, Clock, Share2 } from "lucide-react";
import coins from "../../assets/solochallengeCoin.svg";

type challengeDataType = {
  id: number;
  points: number;
}[];

const CommunityChallengeIndex = () => {
  const router: NextRouter = useRouter();
  const userId = useSelector((state: AppState) => state.auth.userId);
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
  const [UserData, setUserData] = useState<any>(null);
  const [ChallengeData, setChallengeData] = useState<any>(null);
  const [ParticipateData, setParticipateData] = useState<any>([]);
  const [userDataPoint, setuserDataPoint] = useState<any>();
  const [userRank, setuserRank] = useState<any>();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const data = await apiFetch<any>(`/user/getuserdata?uid=${userId}`);
        setUserData(data);
      } catch (error) {
        console.error("Error fetching users data:", error);
      }
    };
    fetchUserData();
  }, [userId]);

  useEffect(() => {
    const fetchData = async (path: string, handleData: any) => {
      try {
        const data = await apiFetch<any>(path);
        handleData(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    const fetchParticipateData = () => {
      if (UserData !== null) {
        const path = `/challenge/getparticipatedata?challengeId=${router.query.Id}&userId=${UserData._id}`;
        fetchData(path, (data: any) => {
          setParticipateData(data.allplayerdata);
          setuserDataPoint(data.userdata);
          setuserRank(data.userrank);
        });
      }
    };

    const fetchChallenge = () => {
      if (router.query.Id !== undefined) {
        const path = `/challenge/getchallengedata?id=${router.query.Id}`;
        fetchData(path, setChallengeData);
      }
    };

    fetchChallenge();
    fetchParticipateData();
    const interval = setInterval(() => {
      fetchParticipateData();
    }, 5000);
    return () => clearInterval(interval);
  }, [router.query.Id, UserData]);

  if (UserData && ChallengeData === null) {
    return null;
  }

  const megaChallengeData: challengeDataType = [
    {
      id: 1,
      points: 40,
    },

    {
      id: 2,
      points: 20,
    },

    {
      id: 3,
      points: 10,
    },
  ];

  const handleInviteClick = () => {
    if (UserData?.referCode) {
      const referralLink = `${window.location.origin}/?ref=${UserData.referCode}`;
      if (navigator.share) {
        navigator.share({
          title: 'Join me on Gemaverse!',
          text: 'Use my referral link to sign up:',
          url: referralLink
        }).catch((error) => console.log('Error sharing:', error));
      }
    } else {
      toast.error("Referral code not available!");
    }
  };

  return (
    <div className="px-4 md:px-8 lg:px-16 py-6">
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      
      {/* Section Header */}
      <div className="max-w-7xl mx-auto mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/30 to-cyan-500/30 flex items-center justify-center">
              <Trophy className="w-5 h-5 text-purple-300" />
            </div>
            <h2 className="text-lg md:text-xl font-semibold uppercase tracking-wider text-white">
              Community Challenge
            </h2>
          </div>
        </div>
        <div className="section-divider-modern mt-4" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Main Layout: Left (User + Challenge) and Right (Prize + Leaderboard) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Side: User Info + Challenge Info Combined */}
          <div className="lg:col-span-1 space-y-6">
            {/* User Info Card */}
            <div className="glass-card p-6">
              {UserData?.premium && (
                <div className="flex justify-end mb-4">
                  <div className="flex items-center gap-2 rounded-full px-3 py-1.5 border border-yellow-500/50 bg-yellow-500/10">
                    <Image src={diamondPremium} alt="" quality={100} className="w-4 h-4" />
                    <p className="uppercase text-xs text-yellow-400 font-medium">premium</p>
                  </div>
                </div>
              )}

              <div className="flex flex-col items-center gap-4 mb-6">
                {UserData?.premium ? (
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full animate-pulse opacity-50 blur-md" />
                    {UserData?.image ? (
                      <Image
                        src={UserData.image}
                        height={100}
                        width={100}
                        className="w-24 h-24 border-2 border-white/20 rounded-full relative z-10 object-cover"
                        alt="User Profile"
                      />
                    ) : (
                      <Image
                        src={UserProfile}
                        height={100}
                        width={100}
                        className="w-24 h-24 border-2 border-white/20 rounded-full relative z-10 object-cover"
                        alt="Default Profile"
                      />
                    )}
                  </div>
                ) : (
                  <div>
                    {UserData?.image ? (
                      <Image
                        src={UserData.image}
                        height={100}
                        width={100}
                        className="w-24 h-24 border-2 border-white/10 rounded-full object-cover"
                        alt="User Profile"
                      />
                    ) : (
                      <Image
                        src={UserProfile}
                        height={100}
                        width={100}
                        className="w-24 h-24 border-2 border-white/10 rounded-full object-cover"
                        alt="Default Profile"
                      />
                    )}
                  </div>
                )}
                <p className={`text-lg font-semibold ${UserData?.premium ? "text-yellow-400" : "text-white"}`}>
                  {UserData?.name}
                </p>
              </div>

              <div className="flex flex-col items-center gap-4 pt-4 border-t border-white/10">
                <p className="text-xs uppercase text-gray-400 tracking-wider">Your Rank</p>
                <p className="text-6xl md:text-7xl font-bold text-white">
                  {userRank || '—'}
                </p>
                <button
                  onClick={handleInviteClick}
                  className="btn-modern-primary w-full text-sm py-2 flex items-center justify-center gap-2"
                >
                  <Share2 className="w-4 h-4" />
                  Invite Friend
                </button>
              </div>
            </div>

            {/* Challenge Info Card */}
            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/30 to-cyan-500/30 flex items-center justify-center">
                  <Award className="w-5 h-5 text-purple-300" />
                </div>
                <h3 className="text-xl font-semibold text-white">{ChallengeData?.Title || 'Challenge'}</h3>
              </div>
              <div className="section-divider-modern mb-4" />
              <p className="text-gray-300 leading-relaxed">
                {ChallengeData?.Description || 'No description available.'}
              </p>
            </div>

            {/* Prize Pool Card */}
            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-500/30 to-orange-500/30 flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-yellow-300" />
                </div>
                <h3 className="text-lg font-semibold uppercase tracking-wider text-white">Prize Pool</h3>
              </div>
              <div className="section-divider-modern mb-4" />
              <div className="space-y-3">
                {megaChallengeData?.map((item) => {
                  return (
                    <div
                      className="flex justify-between items-center p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                      key={item?.id}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl font-bold text-gray-400">#{item?.id}</span>
                        <span className="text-sm text-gray-400 uppercase">Place</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Image src={coins} alt="coins" quality={100} className="w-5 h-5" />
                        <span className="text-xl font-bold text-purple-300">{item?.points}</span>
                        <span className="text-xs text-gray-400 uppercase">Tokens</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Side: Leaderboard Only */}
          <div className="lg:col-span-2">
            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/30 to-cyan-500/30 flex items-center justify-center">
                  <Users className="w-5 h-5 text-purple-300" />
                </div>
                <h3 className="text-lg font-semibold uppercase tracking-wider text-white">Leaderboard</h3>
              </div>
              <div className="section-divider-modern mb-4" />
              
              {/* Header */}
              <div className="grid grid-cols-3 gap-4 mb-4 pb-3 border-b border-white/10">
                <p className="text-xs uppercase text-gray-400 tracking-wider">Rank</p>
                <p className="text-xs uppercase text-gray-400 tracking-wider">Name</p>
                <p className="text-xs uppercase text-gray-400 tracking-wider text-right">Points</p>
              </div>
              
              <div className="space-y-2 max-h-[500px] overflow-y-auto">
                {ParticipateData?.map((item: any, index: number) => {
                  let rankColor = "text-gray-400";
                  if (index === 0) {
                    rankColor = "text-yellow-400"; // Gold for rank 1
                  } else if (index === 1) {
                    rankColor = "text-gray-300"; // Silver for rank 2
                  } else if (index === 2) {
                    rankColor = "text-orange-400"; // Bronze for rank 3
                  }
                  
                  return (
                    <div
                      className="grid grid-cols-3 gap-4 items-center p-3 rounded-lg hover:bg-white/5 transition-colors"
                      key={item._id}
                    >
                      <p className={`font-bold ${rankColor}`}>
                        #{index + 1}
                      </p>
                      <div className="flex flex-col">
                        <p className={`text-sm font-medium ${item?.user?.premium ? "text-yellow-400" : "text-white"}`}>
                          {item?.user?.name}
                        </p>
                        {item?.user?.valorant_name && (
                          <p className="text-xs text-gray-400">
                            {item?.user?.valorant_name}
                          </p>
                        )}
                      </div>
                      <p className="text-white font-semibold text-right">{item?.points || 0}</p>
                    </div>
                  );
                })}

                {/* User's Rank */}
                {userRank && userDataPoint && (
                  <div className="my-4 border-t border-white/10 pt-4">
                    <div className="grid grid-cols-3 gap-4 items-center p-3 rounded-lg bg-purple-500/10 border border-purple-500/30">
                      <p className="font-bold text-purple-300">#{userRank}</p>
                      <div className="flex flex-col">
                        <p className="text-sm font-medium text-white">
                          {userDataPoint?.user?.name || 'You'}
                        </p>
                      </div>
                      <p className="text-purple-300 font-semibold text-right">{userDataPoint?.points || 0}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityChallengeIndex;
