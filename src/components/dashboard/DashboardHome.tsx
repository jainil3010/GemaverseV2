import React, { useEffect, useState } from 'react'
import DashboardDailyChallenge from './DashboardDailyChallenge'
import DashboardCommunityChallenge from './DashboardCommunityChallenge'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { Modal, ModalBody, ModalContent, ModalOverlay } from '@chakra-ui/react'
import Image from 'next/image'
import closeBtn from "../../assets/tipsModalCross.svg"
import modalTop from "../../assets/modalTop.svg"
import { useRouter, NextRouter } from 'next/router'

interface ValorantUserData {
    name: string,
    account_level: number,
    region: string,
    tag: string,
    // Other properties...
}
interface UserData {
    _id: string;
    email: string;
    name: string;
    image: string;
    acesstoken: string;
    valorant_connect: boolean;
    clash_of_clan_connect: boolean;
    clash_of_royal_connect: boolean;
    brawl_stars_connect: boolean;
}


const headers: HeadersInit = {
    'X-Riot-Token': process.env.X_RIOT_Token as string,
};

const DashboardHome = () => {

    const router: NextRouter = useRouter();

    const { data: session } = useSession();
    const emailParam = session?.user?.email || '';
    const [userData, setUserData] = useState<any>([]);
    const [authModel, setAuthModel] = useState(false);
    const [userName, setUserName] = useState('');
    const [Tag, setTag] = useState('');
    const [authVerifyModel, setAuthVerifyModel] = useState(false);
    const [ValorantUserData, setValorantUserData] = useState<ValorantUserData | undefined>();

    const openAuthModel = () => {
        setAuthModel(true);
    };

    const closeAuthModel = () => {
        setAuthModel(false);
    };

    const closeAuthVerifyModel = async () => {
        try {
            const response = await fetch(`api/user?action=putuserdata&email=${encodeURIComponent(emailParam)}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(ValorantUserData),
            });
            console.log(response)
            if (response.ok) {
                const updatedData = await response.json();
                console.log('Updated data:', updatedData);
            } else {
                console.error('PUT request failed:', response.status, response.statusText);
            }
        } catch (error) {
            console.error('Error sending PUT request:', error);
        } finally {
            setAuthVerifyModel(false);
        }
    }


    const closeUnauthVerifyModel = () => {
        setAuthVerifyModel(false);
        setAuthModel(true);
    };

    const newTag = (Tag: string): string => Tag.replace("#", "");

    const valorantAuth = () => {
        setTag(newTag(Tag));
        fetchUserValorantData();
    };

    const fetchUserValorantData = async () => {
        try {
            const response = await fetch(`https://api.henrikdev.xyz/valorant/v1/account/${encodeURIComponent(userName)}/${encodeURIComponent(Tag)}`, { headers });
            const data = await response.json();
            if (data.status === 200) {
                setValorantUserData(data.data);
                setAuthModel(false);
                setAuthVerifyModel(true);
            } else {
                console.log("Error");
            }
        } catch (error) {
            console.log(error, "Error fetching User Valorant Data");
        }
    };

    const fetchUserData = async () => {
        try {
            const response = await fetch(`api/user?action=getuserdata&email=${encodeURIComponent(emailParam)}`);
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

    const openNextPage = async () => {
        router.push({
            pathname: '/destination',
            query: { userData: userData }
        },);
    }

    useEffect(() => {
        fetchUserData();
    }, []);

    return (
        <div>
            <div>
                <div className="w-full flex justify-center">
                    <div className="md:w-[18rem] w-[14rem] left-[-0.1rem] h-14 md:h-[2.8rem] md:-left-12 bg-[#0B111F] premiumBox3 relative top-[2.5rem] md:top-[3rem]">
                        <div className="w-full justify-center flex">
                            <p className='top-[0.5rem] md:top-[1rem] text-[11px] md:text-base text-[#ffffff] -left-[0.1rem] md:-left-11 lg:left-0 text-center tracking-widest relative '>MEGA CHALLENGE
                            </p>
                        </div>
                    </div>
                </div>

                <div className="DashboardHeroComponentMainParent relative left-[0.2rem] md:left-0 flex justify-center md:mt-8 ">


                    <div className="xl:w-[1266px] lg:w-[1100px] md:w-[900px] sm:w-[640px sm:h-[280px] h-[400px] border-[1px] backgoundpathmobile2 sm:border-0 border-[#43E5F1]">
                        <div className="xl:w-[1266px] lg:w-[1100px] md:w-[900px] sm:w-[640px] w-[400px] sm:h-[280px] h-[400px] backgoundpathfirst bg-cover sm:bg-center bg-no-repeat flex imageBg backgoundpathmobile justify-start items-start ">

                            {<div className="heroDashboardContainer md:mt-8 lg:mt-0 pb-10 relative top-12 md:ml-8 bg-black bg-opacity-40 heroGlassBox rounded">

                                <div className="flex flex-col gap-4 md:ml-5 ml-2 pt-2 pb-6 rounded-md ">
                                    <p className='blackBoxFont text-white text-7xl'>Mega prize</p>
                                    <p className='text-gray-400 mt-[-0.2rem] md:-mt-5 montestratFont lg:w-1/2 md:w-[79%]'>
                                        Join the ultimate gaming event, compete for the Mega Prize! Score points
                                        based on your in-game performance, climb the leaderboard, and win.
                                    </p>

                                    <div className="flex gap-9 items-center ">
                                        {userData && userData[0]?.valorant_connect ?
                                            <button onClick={openNextPage} className='text-white w-28 h-9 montestratFont text-sm md:text-base lg:w-[7.5rem] lg:h-9 dashBoardHeroBtn'>REGISTER</button>
                                            :
                                            <button onClick={openAuthModel} className='text-white w-28 h-9 montestratFont text-sm md:text-base lg:w-[7.5rem] lg:h-9 dashBoardHeroBtn'>REGISTER</button>
                                        }
                                        <div className="flex flex-col text-white items-start w-16 ml-1 md:w-auto md:ml-0">
                                            <p className='  text-gray-400 text-xs'>Already Registered</p>
                                            <p className='montestratFont'>23k</p>
                                        </div>

                                        <div className="flex gap-0 flex-col items-start">
                                            <p className='  text-gray-400 text-xs'>Remaining Time</p>
                                            <div className='interFont items-center  flex'>
                                                <div className='text-white'><span className='mr-0'>15</span> <span className='text-gray-400 text-xs mr-3 pl-0 timeD uppercase'>D</span> </div>
                                                <div className='text-white'><span className='mr-0'>12</span> <span className='text-gray-400 text-xs mr-3 pl-0 timeD uppercase'>H</span> </div>
                                                <div className='text-white'><span className='mr-0'>25</span> <span className='text-gray-400 text-xs pl-0 timeD uppercase'>M</span> </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>}
                        </div>
                    </div>
                </div>
            </div>
            <br />
            <br />
            <br />
            <br />

            <DashboardDailyChallenge />

            <br />
            <br />
            <DashboardCommunityChallenge />

            <br />
            <br />
            <br />
            <br />

            <div className='relative top-16'>
                <Modal isOpen={authModel} onClose={closeAuthModel} >
                    <ModalOverlay />
                    <ModalContent>
                        <div className="flex justify-center relative -top-[1.34rem]">
                            <div className="flex flex-col items-center">
                                <Image src={modalTop} alt='' quality={100} />
                            </div>
                        </div>

                        <div className="flex w-full justify-end cursor-pointer relative -top-5" >
                            <Image src={closeBtn} alt='' quality={100} onClick={closeAuthModel} />
                        </div>
                        <ModalBody>
                            <div className="flex justify-center">
                                <div>
                                    <p className='text-[#EBEBEB] montestratFont text-center uppercase text-lg md:text-2xl whitespace-nowrap tracking-[0.065em]'>AUTHENTICATE WITH RIOT ID</p>
                                    <div className="flex justify-center">
                                        <p className='purpleDividerModal'></p>
                                    </div>
                                    <br />
                                    <br />
                                    <div className=' text-white w-[82%] mx-auto'>
                                        <div className="flex justify-between w-[60%]">
                                            <p className=' uppercase text-lg tracking-[0.17em]'>USERNAME</p>
                                        </div>
                                        <input type="text" className='md:w-[60%] w-[85%] bg-transparent border-0 outline-none placeholder-[#4E4E4E]  border-b-2 pb-2' placeholder='GEMAVERSE' value={userName} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUserName(e.target.value)} />
                                        <br /><br />
                                        <div className="flex justify-between w-[60%]">
                                            <p className=' uppercase text-lg tracking-[0.17em]'>TAG</p>
                                        </div>
                                        <input type="text" className='md:w-[60%] w-[85%] bg-transparent border-0 outline-none placeholder-[#4E4E4E]  border-b-2 pb-2' placeholder='#GAME' value={Tag} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTag(e.target.value)} />
                                    </div>

                                    <br />
                                    <br />
                                    <div className="flex justify-center">
                                        <button onClick={valorantAuth} className='dashBoardHeroBtn text-white h-10'>AUTHENTICATE</button>
                                    </div>
                                    <br />
                                </div>
                            </div>

                        </ModalBody>
                    </ModalContent>
                </Modal>
            </div>

            <div className='relative top-16'>
                <Modal isOpen={authVerifyModel} onClose={closeAuthVerifyModel} >
                    <ModalOverlay />
                    <ModalContent>
                        <div className="flex justify-center relative -top-[1.34rem]">
                            <div className="flex flex-col items-center">
                                <Image src={modalTop} alt='' quality={100} />
                            </div>
                        </div>

                        <div className="flex w-full justify-end cursor-pointer relative -top-5" >
                            <Image src={closeBtn} alt='' quality={100} onClick={closeAuthVerifyModel} />
                        </div>
                        <ModalBody>
                            <div className="flex justify-center">
                                <div>
                                    <p className='text-[#EBEBEB] montestratFont text-center uppercase text-lg md:text-2xl tracking-[0.065em]'>VERIFY YOUR VALORANT ACCOUNT</p>
                                    <div className="flex justify-center">
                                        <p className='purpleDividerModal'></p>
                                    </div>
                                    <br />
                                    <br />
                                    <div className=' text-white w-[82%] mx-auto'>
                                        <div className="flex">
                                            <p className=' text-lg greenText tracking-[0.17em]'>UserName:-</p>
                                            <p className=' text-lg tracking-[0.17em]'>{ValorantUserData?.name}</p>
                                        </div>
                                        <br />
                                        <div className="flex ">
                                            <p className=' text-lg greenText tracking-[0.17em]'>Tag:-</p>
                                            <p className=' text-lg tracking-[0.17em]'>{ValorantUserData?.tag}</p>
                                        </div>
                                        <br />
                                        <div className="flex w-[60%]">
                                            <p className=' text-lg greenText tracking-[0.17em]'>Account Level:-</p>
                                            <p className='text-lg tracking-[0.17em]'>{ValorantUserData?.account_level}</p>
                                        </div>
                                        <br />
                                        <div className="flex w-[60%]">
                                            <p className=' text-lg greenText tracking-[0.17em]'>Region:-</p>
                                            <p className='text-lg tracking-[0.17em]'>{ValorantUserData?.region}</p>
                                        </div>
                                    </div>

                                    <br />
                                    <br />
                                    <div className="flex justify-evenly">
                                        <button onClick={closeUnauthVerifyModel} className='dashBoardHeroBtn text-white h-10'>NO, That's not mine</button>
                                        <button onClick={closeAuthVerifyModel} className='dashBoardHeroBtn text-white h-10'>YES, That's mine</button>
                                    </div>
                                    <br />
                                </div>
                            </div>

                        </ModalBody>
                    </ModalContent>
                </Modal>
            </div>
        </div>


    )
}

export default DashboardHome

/*


*/