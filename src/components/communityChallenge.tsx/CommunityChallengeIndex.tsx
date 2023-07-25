import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import UserProfile from "../../assets/megaPrizeUserIon.png";
import diamondPremium from "../../assets/megaPrizePremium.svg"
import { AiFillStar } from "react-icons/ai"
import { useRouter, NextRouter } from 'next/router'
import { useSession } from 'next-auth/react';

type challendDataType = {
    id: number,
    title: string,
    points: number
}[]

const CommunityChallengeIndex = () => {
    const router: NextRouter = useRouter();
    const { data: session } = useSession();
    const API_BASE_URL = 'http://localhost:3000/api';
    const API_BASE_URL_PROD = 'https://gemaverse.in/api';
    const emailParam = session?.user?.email || '';
    const [loggedIn, setLoggedIn] = useState(false);
    const [UserData, setUserData] = useState<any>(null)
    const [ChallengeData, setChallengeData] = useState<any>(null)
    const [ChallengeId, setChallengeId] = useState<any>()
    const [ParticipateData, setParticipateData] = useState<any>([])
    const [userDataPoint, setuserDataPoint] = useState<any>()
    const [userRank, setuserRank] = useState<any>()


    useEffect(() => {
        setChallengeId(router.query.Id)
    }, [router.query]);

    useEffect(() => {
        fetchUserData();
    }, [emailParam])

    useEffect(() => {
        fetchChallenge();
        fetchParticipateData();
    }, [ChallengeId])

    if (UserData && ChallengeData === null) {
        return null;
    }

    setTimeout(() => {
        fetchParticipateData();
    }, 1000);

    const fetchUserData = async () => {
        try {
            const response = await fetch(`${API_BASE_URL_PROD}/user?action=getuserdata&email=${encodeURIComponent(emailParam)}`);
            if (response.ok) {
                const data = await response.json();
                setUserData(data);
            } else {
                console.error('Error fetching users data:', response.status);
            }
        } catch (error) {
            console.error('Error fetching users data:', error);
        }
    };

    const fetchChallenge = async () => {
        try {
            const response = await fetch(`${API_BASE_URL_PROD}/challenge?action=getchallengedata&id=${ChallengeId}`);
            if (response.ok) {
                const data = await response.json();
                setChallengeData(data);
            } else {
                console.error('Error fetching users data:', response.status);
            }
        } catch (error) {
            console.error('Error fetching Challenge data:', error);
        }
    }
    const fetchParticipateData = async () => {
        try {
            console.log("data in particpate")
            const response = await fetch(`${API_BASE_URL_PROD}/challenge?action=getparticipatedata&challengeId=${ChallengeId}&userId=${UserData._id}`);
            if (response.ok) {
                const data = await response.json();
                setParticipateData(data.allplayerdata);
                setuserDataPoint(data.userdata)
                setuserRank(data.userrank)
            } else {
                console.error('Error fetching users data:', response.status);
            }
        } catch (error) {
            console.error('Error fetching Challenge data:', error);
        }
    }

    const megaChallengeData: challendDataType = [
        {
            id: 1,
            title: "get 5 kills with vandal using jett", //  vandal (uppercase) rest all capitalize
            points: 500,
        },

        {
            id: 2,
            title: "get 5 kills with vandal using jett", //  vandal (uppercase) rest all capitalize
            points: 300,
        },

        {
            id: 3,
            title: "get 5 kills with vandal using jett", //  vandal (uppercase) rest all capitalize
            points: 100,
        },
        {
            id: 4,
            title: "get 5 kills with vandal using jett", //  vandal (uppercase) rest all capitalize
            points: 50,
        },
        {
            id: 5,
            title: "get 5 kills with vandal using jett", //  vandal (uppercase) rest all capitalize
            points: 30,
        },
        {
            id: 6,
            title: "get 5 kills with vandal using jett", //  vandal (uppercase) rest all capitalize
            points: 20,
        },



    ]

    return (
        <div className="flex flex-wrap justify-evenly gap-0">

            <div className="flex flex-col gap-5 items-center">

                <div className="maegaPrizeBox1 md:pl-7 pl-4 pt-3">

                    <div className="flex justify-end">
                        <div className="gap-3 items-center rounded-full w-28 flex justify-center h-10 border-yellow-500 border bg-black" onClick={() => setLoggedIn(!loggedIn)}>
                            <Image src={diamondPremium} alt='' quality={100} />
                            <p className='uppercase text-xs text-white'>premium</p>
                        </div>
                    </div>
                    <div className="flex justify-around md:gap-12 mt-6 w-full items-center">
                        <div className="flex flex-col">
                            <Image src={UserProfile} alt='' quality={100} className='w-24 border-white border border-solid rounded-full' />
                            <div className="flex justify-end">
                                <AiFillStar className='text-yellow-500 relative -top-4 -left-3' />
                            </div>
                            <p className='uppercase text-white text-lg'>{UserData?.name}</p>
                            {/* <p className='text-gray-500 text-sm'>silver rank</p> */}
                        </div>

                        <div className='bg-gray-500 h-32 megaPrizeDivider'></div>

                        <div className='flex flex-col items-center'>
                            <p className='uppercase text-xl text-gray-500'>RANK</p>
                            <p className='text-8xl text-white blackBoxFont'>{userRank}</p>
                        </div>
                    </div>
                </div>

                <div>
                    <div className="flex w-[93%] justify-center">
                        <div className="lg:h-[3rem] md:h-[2.99rem] bg-[#0B111F] premiumBox3 relative top-[4rem] md:top-[3.7rem] w-[72%] left-[0.5rem] md:left-4 h-12 md:w-[56%] lg:w-[48%] ">
                        </div>
                    </div>
                    <p className='text-[#A3C7D7] text-[10px] top-4 md:-left-1 md:text-base relative md:top-5 text-center'>COMMUNITY CHALLENGE</p>
                    {/* second shape */}
                    <div className="w-[38rem] h-[15.1rem] border-[#43E5F1] border-[1px] bg-[#43E5F1] SecondShapecss2 my-5 ">
                        <div className="w-[38rem] h-[15rem] border-[#43E5F1]  bg-[#000000] SecondShapecss">
                            <div className="flex marker:pl-3 md:pl-0 pt-8 md:pt-14 items-center text-gray-400 w-full h-full">
                                <div>
                                    <p className=' mx-auto'>
                                        {ChallengeData?.Title}
                                        {/* {ChallengeData.PointTable} */}
                                    </p>
                                    <br />
                                    <p className='mx-auto pb-5'>
                                        {ChallengeData?.Description}
                                    </p>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>


                { /* other boxex  */}
                <div>
                    <div className="flex w-[93%] justify-center">
                        <div className="lg:h-[3rem] md:h-[2.99rem] bg-[#0B111F] premiumBox3 relative top-[3.4rem] md:top-[3.3rem] w-[72%] left-[0.5rem] md:left-4 h-12 md:w-[45%] lg:w-[48%] ">
                        </div>
                    </div>
                    <p className='text-[#A3C7D7] -left-3 md:left-0 text-lg relative top-3 text-center'>PRIZE</p>
                    <div className="w-[38rem] md:h-[16.1rem] h-[18.1rem]   border-[#43E5F1] border-[1px] bg-[#43E5F1]  ThirdShapecss2Iphone ">
                        <div className="w-[38rem] md:h-[16rem]   h-[18rem] border-[#43E5F1]  bg-[#000000] MeagPrizeBoxInnder2">
                            <div className="flex flex-col items-center gap-4 pt-12 ">
                                {megaChallengeData?.map((item) => {
                                    return (
                                        <div className="flex  h-14 justify-between pr-10 pl-10 items-center megaChallengeIndivitualRow text-white" key={item?.id}>
                                            <div className='flex gap-2 text-3xl items-center'> <span className='font-light text-white text-3xl '>#</span> {item?.id} </div>
                                            <div className="flex justify-evenly w-[45%] items-center gap-1">
                                                <p className='font-light text-gray-200 text-sm'>TOKENS</p>
                                                <p className='blackBoxFont text-4xl  text-white'> {item?.points} </p>
                                            </div>
                                        </div>

                                    )
                                })}
                            </div>
                            <br />
                        </div>

                    </div>
                </div>
            </div>


            <div className='h-[50rem] mt-16 lg:-mt-20'>
                <div className="flex w-[93%] justify-center">
                    <div className="lg:h-[3.2rem] md:h-[3.2rem] bg-[#0B111F] premiumBox3 relative top-[3.9rem] md:top-[3.4rem] w-[81%] left-[0.7rem] md:left-5 h-16 md:w-[72%] lg:w-[48%] ">
                    </div>
                </div>

                <p className='text-[#A3C7D7]  md:text-xl w-full text-center top-4 md:-left-[0.3rem] relative'>LEADERBOARD</p>
                <div className="w-[40rem] h-[100%] border-[#43E5F1] border-[1px] bg-[#43E5F1] FirstShapecss2">
                    <div className="w-[40rem] h-[100%] bg-[#000000]  FirstShapecss ">
                        <div className="flex flex-col pt-20 gap-2 items-center">
                            <div className="flex w-full justify-around gap-4 mb-3 items-center">
                                <p className='uppercase text-white'>rank</p>
                                <p className='uppercase text-white'>name</p>
                                <p className='uppercase text-white'>points</p>
                            </div>

                            {ParticipateData?.map((item: any, index: number) => {
                                let rankClass = "leaderBoardRankText";
                                if (index === 0) {
                                    rankClass = "goldText"; // assign golden color to rank 1
                                } else if (index === 1) {
                                    rankClass = "silverText"; // assign silver color to rank 2
                                } else if (index === 2) {
                                    rankClass = "bronzeText"; // assign bronze color to rank 3
                                }
                                return (
                                    <div className="flex items-center w-full h-12 justify-around gap-3 leaderBoardIndivitualRow" key={index}>
                                        <p className={rankClass}> {index < 3 && <span>#</span>} {index + 1} </p>
                                        <p className='text-white font-light uppercase text-xl'>{item?.userName} </p>
                                        <p className='text-white'> {item?.points} </p>
                                    </div>
                                )
                            })}

                            <div className="flex flex-col text-xs">
                                <p className='text-white'>.</p>
                                <p className='text-gray-500 -mt-2'>.</p>
                                <p className='text-gray-500 -mt-2'>.</p>
                                <p className='text-gray-500 -mt-2'>.</p>
                                <p className='text-gray-500 -mt-2'>.</p>
                                <p className='text-gray-500 -mt-2'>.</p>
                            </div>
                            <div className="flex items-center w-full h-12 justify-around gap-3 leaderBoardIndivitualRow " key={userRank}>
                                <p className={"text-white"}> {userRank} </p>
                                <p className='text-white font-light uppercase text-xl'>{userDataPoint?.userName} </p>
                                <p className='text-white'> {userDataPoint?.points} </p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            <br />
            <br />

        </div>
    )
}

export default CommunityChallengeIndex