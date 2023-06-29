import React, { useEffect } from 'react'
import valorant from "../../assets/CHchallengeVallorant.png"
import heart from "../../assets/CHchallengeHeart.png"
import Image, { StaticImageData } from 'next/image'
import tokens from "../../assets/solochallengeCoin.svg"
import rightArrbox from "../../assets/communityRightArr.svg"
import lefArrBox from "../../assets/communityLeftArr.svg"
import { BsArrowRight, BsArrowLeft } from "react-icons/bs";
import greenTRI2 from "../../assets/communityGreenTRI.svg"
import redTri from "../../assets/redTri.svg"
import {
    Modal,
    ModalOverlay,
    ModalContent,
    ModalBody,
    useDisclosure
} from '@chakra-ui/react'
import closeBtn from "../../assets/tipsModalCross.svg"
import modalTop from "../../assets/modalTop.svg"
import { useState } from 'react'
import cloud from "../../assets/cloudUpload.svg"
import Countdown from "react-countdown";
import { ObjectId } from 'mongoose'

type challengeDataType = {
    id: number,
    title: string,
    subTitle: string,
    coins: number,
    challengeImage: HTMLImageElement | StaticImageData,
    timeLeft?: string,
    completionStatus: string,
    color: string
}[]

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
    ChallengeActivate: string;
    ChallengeOngoing: ObjectId;
}

interface DashboardDailyChallengeProps {
    userdata: UserData;
}

const DashboardCommunityChallenge: React.FC<DashboardDailyChallengeProps> = ({ userdata }) => {

    const { isOpen, onOpen, onClose } = useDisclosure()
    const [firstModalIsOpen, setFirstModalIsOpen] = useState(false);
    const [secondModalIsOpen, setSecondModalIsOpen] = useState(false);
    const [challenges, setchallenges] = useState([{

        "_id":
            "6484ce13af99923801c9db1e",
        "Title":
            "Daily Trophy Grind",
        "Duration":
            "Daily",
        "Image":
            "https://gemaverse.s3.ap-south-1.amazonaws.com/dynamics_assets/br.png",
        "Description":
            "Get The Most Trophy by Playing BR",
        "Type":
            "Game",
        "Game":
            "Brawl Stars",
        "Agent":
            "Any",
        "ChallengeType":
            "Trophy",
        "WeaponType":
            "Any",
        "MatchType":
            "Power League",
        "Total_prize_pool":
            "5000",
        "First_prize":
            "500",
        "Second_prize":
            "450",
        "Third_prize":
            "400",
        "Fourth_prize":
            "350",
        "Fifth_prize":
            "300",
        "Sixth_prize":
            "250",
        "Seventh_prize":
            "200",
        "Eighth_prize":
            "150",
        "Nineth_prize":
            "100",
        "Tenth_prize":
            "50",
        "starting_date":
            "2023-06 - 10T19: 25:07.083 +00:00",
        "ending_date":
            "2023-06 - 11T19: 25:07.083 +00:00",
        "completionStatus":
            "ongoing",
        "challengeImage": valorant
    }])
    const [UserData, setUserData] = useState<any>()


    const fetchChallenges = async () => {
        try {
            const response = await fetch('api/challenge?action=getvalorantcommunitychallenges');
            if (response.ok) {
                const data = await response.json();
                setchallenges(data);
                data.map((i: any) => {
                    console.log(i.ending_date)
                })
            } else {
                console.error('Error fetching challenges:', response.status);
            }
        } catch (error) {
            console.error('Error fetching challenges:', error);
        }
    };
    useEffect(() => {
        setUserData(userdata)
    }, [userdata])

    useEffect(() => {
        fetchChallenges();
    }, []);

    if (!userdata) {
        return null;
    }

    const callfun = () => {
        console.log("game")
    }

    const openFirstModal = () => {
        setFirstModalIsOpen(true);
    }

    const closeFirstModal = () => {
        setFirstModalIsOpen(false);
    }

    const openSecondModal = () => {
        setSecondModalIsOpen(true);
    }

    const closeSecondModal = () => {
        setSecondModalIsOpen(false);
    }

    return (
        <div className=''>

            <div className='w92percent'>
                <div className="flex justify-end">
                    <p className='activePlayersMonthly'>10K ACTIVE PLAYER
                        <br />
                        MONTHLY</p>
                </div>
            </div>


            <div className="flex flex-wrap justify-between mx-auto w80percent">
                <p className='text-lg font-semibold uppercase montestratFont soloChallengeHeader text-[#BFC6CC]'>community & health challenge</p>
                <div className='flex mb-8 md:mb-2 mt-6 md:mt-2 lg:mt-0'>
                    <Image src={lefArrBox} quality={100} alt='' className='-mr-4' />
                    <div className='leftArrDashboard relative'>
                        <BsArrowLeft className='text-gray-500 text-sm cursor-pointer' />
                    </div>

                    <Image src={rightArrbox} quality={100} alt='' />
                    <div className='rightArrDashboard relative'>
                        <BsArrowRight className='text-white text-sm cursor-pointer ' />
                    </div>

                </div>
            </div>
            <div className='dashboardDividerLine  w80percent mt-3 mb-7 hidden md:block'></div>
            <div className="soloChallengesHold relative left-[0.3rem] md:left-0 flex flex-wrap gap-32 justify-center">
                {challenges && challenges.map((item) => {
                    return (
                        <div className={`${item.completionStatus === "ongoing" ? "communityChallengeIndivitual overflow-hidden" : " overflow-hidden communityGreenBorder"}`} key={item._id} >

                            <div className="flex gap-4 items-center mt-4 justify-around pr-2">
                                <Image src={item.Image} width={70} height={70} alt='' quality={100} className='' />
                                <div className="flex items-center gap-3">
                                    {item.ending_date && <p className='text-gray-300 font-light whitespace-nowrap'>Ends in :</p>}
                                    <p className='text-red-500 font-semibold'>
                                        <Countdown
                                            // onComplete={() => window.location.reload()}
                                            date={item.ending_date}
                                            renderer={({ days, hours, minutes, seconds }) => (
                                                <>
                                                    {String(days) === "0" ? (
                                                        <>
                                                            {hours}H {minutes}M {seconds}S
                                                        </>
                                                    ) : (
                                                        <>
                                                            {days}D <br />
                                                            {hours}H {minutes}M {seconds}S
                                                        </>
                                                    )}
                                                </>
                                            )}
                                        /></p>
                                </div>
                                {/* <p className={`${item.completionStatus === "ongoing" ? "rounded-full w-24 h-7 bg-blue-400 flex justify-center items-center text-xs uppercase font-semibold " : " uppercase font-semibold rounded-full w-24 h-7 bg-green-400 flex justify-center items-center text-xs"}`}>{item.completionStatus}</p> */}
                            </div>

                            <br />
                            {item.ending_date ? <br /> : <p className='mt-3'></p>}
                            <div className="flex justify-around">
                                <div className="flex flex-col gap-3">
                                    <p className=' uppercase text-white text-lg'> {item.Title} </p>
                                    <p className='text-white uppercase text-xs'> community challenge </p>
                                </div>

                                <div className="flex flex-col gap-2 items-center pr-2">
                                    <p className='text-xs greenText capitalize'>Prize Pool</p>
                                    <div className="flex items-center gap-2">
                                        <Image src={tokens} alt='' quality={100} />
                                        <p className='text-white text-xs'> {item.Total_prize_pool} </p>
                                    </div>
                                    {item.Game === "Valorant" ? (
                                        UserData.Valorant_connect ? (
                                            <button className='text-white dashBoardHeroBtn uppercase h-9 w-28' onClick={callfun}>
                                                join Valorant
                                            </button>
                                        ) : (
                                            <button className='text-white dashBoardHeroBtn uppercase h-9 w-28' onClick={callfun}>
                                                Connect Valorant
                                            </button>
                                        )
                                    ) : item.Game === "Clash of Clan" ? (
                                        UserData.COC_connect ? (
                                            <button className='text-white dashBoardHeroBtn uppercase h-9 w-28' onClick={callfun}>
                                                join COC
                                            </button>
                                        ) : (
                                            <button className='text-white dashBoardHeroBtn uppercase h-9 w-28' onClick={callfun}>
                                                connect COC
                                            </button>
                                        )
                                    ) : item.Game === "Clash of Royal" ? (
                                        UserData.COR_connect ? (
                                            <button className='text-white dashBoardHeroBtn uppercase h-9 w-28' onClick={callfun}>
                                                join COR
                                            </button>
                                        ) : (
                                            <button className='text-white dashBoardHeroBtn uppercase h-9 w-28' onClick={callfun}>
                                                connect COR
                                            </button>
                                        )
                                    ) : item.Game === "Brawl Stars" ? (
                                        UserData.BR_connect ? (
                                            <button className='text-white dashBoardHeroBtn uppercase h-9 w-28' onClick={callfun}>
                                                join BS
                                            </button>
                                        ) : (
                                            <button className='text-white dashBoardHeroBtn uppercase h-9 w-28' onClick={callfun}>
                                                connect BS
                                            </button>
                                        )
                                    ) : (
                                        <button className='text-white dashBoardHeroBtn uppercase h-9 w-28' onClick={callfun}>
                                            join
                                        </button>
                                    )}
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <p className={`${item.completionStatus === "ongoing" ? "redGradient rounded-full w-12 h-12 relative left-4" : "greenGradient rounded-full w-12 h-12 relative left-4"}`}></p>
                            </div>
                            {/* <div className='flex justify-end'>
                                <Image src={redTri} alt='' quality={100} className='communityChallengeTriangle' />
                            </div> */}
                        </div>
                    )
                })}
            </div>



            { /*  MODAL HEALTH CHALLENGE 1 */}

            <div className='relative top-16'>
                <Modal isOpen={firstModalIsOpen} onClose={closeFirstModal}>
                    <ModalOverlay />
                    <ModalContent className='HealthChallenegModal'>
                        <div className="flex justify-center relative -top-[1.5rem]">
                            <div className="flex flex-col items-center">
                                {/*<Image src={HeaderImage} alt='' quality={100} />*/}
                                {<Image src={modalTop} alt='' quality={100} />}
                            </div>
                        </div>
                        {/* <div className="flex w-full justify-end cursor-pointer relative -top-[4.7rem]" >
                            <Image src={closeBtn} alt='' quality={100} onClick={closeFirstModal} />
                </div>*/}

                        {<div className="flex w-full justify-end cursor-pointer relative -top-5" >
                            <Image src={closeBtn} alt='' quality={100} onClick={closeFirstModal} />
                        </div>}
                        <ModalBody>
                            <div className="flex justify-center relative -top-6">
                                <div>
                                    <p className='text-[#EBEBEB] text-center uppercase text-5xl md:text-6xl whitespace-nowrap blackBoxFont tracking-[0.065em]'>HEALTH <br /> CHALLENGE </p>
                                    <div className='w-[90%] mx-auto'>
                                        <p className='text-[#D9D9D9] montestratFont md:text-base text-center mt-2'>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit.</p>
                                    </div>
                                    <br />
                                    <div className="flex justify-center">
                                        <button className='dashBoardHeroBtn text-white h-10' onClick={openSecondModal}>PARTICIPATE</button>
                                        <br />
                                    </div>
                                    <br />
                                    <br />
                                    <div className='text-white text-[10px] text-center'>Terms And Conditions: <span className='text-[#5A5A5A]'>Don&apos;t Create Toxicity environment due to the Gemaverse Challenge.</span> </div>
                                </div>
                            </div>
                        </ModalBody>
                    </ModalContent>
                </Modal>
            </div>




            { /*  MODAL UPLOAD 2  file upload*/}

            <div className='relative'>
                <Modal isOpen={secondModalIsOpen} onClose={closeSecondModal}>
                    <ModalOverlay />
                    <ModalContent className='uploadModal'>
                        <div className="flex justify-center relative -top-[1.34rem]">
                            <div className="flex flex-col items-center">
                                <Image src={modalTop} alt='' quality={100} />
                            </div>
                        </div>

                        <div className="flex w-full justify-end cursor-pointer relative -top-5" >
                            <Image src={closeBtn} alt='' quality={100} onClick={closeSecondModal} />
                        </div>
                        <ModalBody>
                            <div className="flex justify-center relative -top-6">
                                <div>
                                    <p className='text-[#EBEBEB] montestratFont text-center uppercase text-lg md:text-xl whitespace-nowrap tracking-[0.065em]'>CLICK SELFIE WITH YOUR FAMILY</p>
                                    <div className="flex justify-center">
                                        <p className=' mt-2 purpleDividerModal2'></p>
                                    </div>

                                    <br />
                                    <br />

                                    <div className='flex items-end gap-3'>
                                        <label htmlFor="fileInput" className='dashBoardHeroBtn text-white h-9 cursor-pointer'>
                                            UPLOAD
                                        </label>
                                        <div className="text-xs text-gray-400 text-[9px]">
                                            .jpg/.pdf/.png
                                        </div>
                                    </div>

                                    <br />

                                    <div className="modalCloudMainParent">
                                        <label htmlFor="fileInput">
                                            <div className=" flex flex-col items-center gap-4">
                                                <Image src={cloud} alt='' quality={100} className=' cursor-pointer' />
                                                <div className='text-white text-[9px] cursor-pointer'>DROP YOUR IMAGE HERE OR <span className='text-blue-500'>BROWSE</span> </div>
                                                <input type="file" id='fileInput' className='hidden' />
                                            </div>
                                        </label>
                                    </div>

                                    <br />
                                    <br />

                                    <div className="flex justify-center items-center">
                                        <div className="flex flex-col gap-7 items-center">
                                            <button className='dashBoardHeroBtn text-white h-9'>SUBMIT</button>
                                            <div className='text-white text-[10px] text-center'>Terms And Conditions: <span className='text-[#5A5A5A]'>Don&apos;t Create Toxicity environment due to the Gemaverse Challenge.</span> </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </ModalBody>


                    </ModalContent>
                </Modal>
            </div>


        </div >
    )
}

export default DashboardCommunityChallenge