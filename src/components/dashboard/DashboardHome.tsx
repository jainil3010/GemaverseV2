// import React, { useEffect, useState } from "react";
// import DashboardDailyChallenge from "./DashboardDailyChallenge";
// import DashboardCommunityChallenge from "./DashboardCommunityChallenge";
// import { Modal, ModalBody, ModalContent, ModalOverlay } from "@chakra-ui/react";
// import Image from "next/image";
// import closeBtn from "../../assets/tipsModalCross.svg";
// import modalTop from "../../assets/modalTop.svg";
// import { useRouter, NextRouter } from "next/router";
// import { useSelector } from "react-redux";
// import { AppState } from "../../utils/store";
// import { toast } from "react-toastify";
// import axios from "axios";


// const DashboardHome: React.FC = () => {
//   const router: NextRouter = useRouter();
//   const userId = useSelector((state: AppState) => state.auth.userId);
//   const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
//   const [userData, setUserData] = useState<any>();
//   const [showWelcomeModal, setShowWelcomeModal] = useState(false);

//   // Function to check if we should show welcome modal
//   const shouldShowWelcomeModal = (userData: any): boolean => {
//     // Don't show modal if user is premium
//     if (userData?.premium) {
//       return false;
//     }

//     const lastShownDate = localStorage.getItem("welcomeModalLastShown");

//     if (!lastShownDate) {
//       return true;
//     }

//     const lastShown = new Date(lastShownDate);
//     const currentDate = new Date();

//     // Get the previous Sunday (start of the week)
//     const prevSunday = new Date(currentDate);
//     prevSunday.setDate(currentDate.getDate() - currentDate.getDay());
//     prevSunday.setHours(0, 0, 0, 0);

//     return lastShown < prevSunday;
//   };

//   function getCookie(name: string): string | undefined {
//     const value = `; ${document.cookie}`;
//     const parts = value.split(`; ${name}=`);
//     if (parts.length === 2) {
//       const part = parts.pop();
//       if (part) {
//         return part.split(";").shift();
//       }
//     }
//     return undefined;
//   }

//   useEffect(() => {
//     const fetchUserData = async () => {
//       try {
//         const response = await fetch(
//           `${API_BASE_URL}/user/getuserdata?uid=${userId}`
//         );
//         if (response.ok) {
//           const data = await response.json();
//           setUserData(data);

//           if (shouldShowWelcomeModal(data)) {
//             setShowWelcomeModal(true);
//           }
//         } else {
//           console.error("Error fetching users data:", response.status);
//         }
//       } catch (error) {
//         console.error("Error fetching users data:", error);
//       }
//     };

//     const handleAfterLogin = async () => {
//       const referralCode = getCookie("referralCode");

//       if (referralCode) {
//         try {
//           await axios.post(`${API_BASE_URL}/user/update-referral`, {
//             referralCode: referralCode,
//             userId: userId,
//           });   

//           document.cookie =
//             "referralCode=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
//         } catch (error) {
//           console.error("Error updating referral information:", error);
//         }
//       }
//     };
//     fetchUserData();
//     handleAfterLogin();
//   }, [API_BASE_URL, userId]);

//   const openNextPage = async () => {
//     router.push({
//       pathname: "/dashboard/Megaprize",
//       query: { Id: userData._id },
//     });
//   };

//   const closeWelcomeModal = () => {
//     localStorage.setItem("welcomeModalLastShown", new Date().toISOString());
//     setShowWelcomeModal(false);
//   };

//   const handleNotify = async () => {
//     const response = await fetch(
//       `${API_BASE_URL}/user/notifyme?uid=${userId}`,
//       { method: "PUT" }
//     );
//     if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
//     toast.success("We will notify you when the challenge starts");
//   };

//   function handleLogIn() {
//     window.location.href = `${API_BASE_URL}/auth/riot`;
//   }
    
//   return (
//     <div>
//       <div>
//         <div className="w-full flex justify-center">
//           <div className="md:w-[18rem] w-[14rem] left-[-0.1rem] h-14 md:h-[2.8rem] md:-left-12 bg-[#0B111F] premiumBox3 relative top-[2.5rem] md:top-[3rem]">
//             <div className="w-full justify-center flex">
//               <p className="top-[0.5rem] md:top-[1rem] text-[11px] md:text-base text-[#ffffff] -left-[0.1rem] md:-left-11 lg:left-0 text-center tracking-widest relative ">
//                 MEGA CHALLENGE
//               </p>
//             </div>
//           </div>
//         </div>
//         <div className="DashboardHeroComponentMainParent relative left-[0.2rem] md:left-0 flex justify-center md:mt-8 ">
//           <div className="xl:w-[1266px] lg:w-[1100px] md:w-[900px] sm:w-[640px sm:h-[280px] h-[400px] border-[1px] backgoundpathmobile2 sm:border-0 border-[#43E5F1]">
//             <div className="xl:w-[1266px] lg:w-[1100px] md:w-[900px] sm:w-[640px] w-[400px] sm:h-[280px] h-[400px] backgoundpathfirst bg-cover sm:bg-center bg-no-repeat flex imageBg backgoundpathmobile justify-start items-start ">
//               {
//                 <div className="heroDashboardContainer md:mt-8 lg:mt-0 pb-10 relative top-12 md:ml-8 bg-black bg-opacity-40 heroGlassBox rounded">
//                   <div className="flex flex-col gap-4 md:ml-5 ml-2 pt-2 pb-6 rounded-md ">
//                     <p className="americanCaptainFontText text-white text-6xl pb-4">
//                       Mega prize
//                     </p>
//                     <p className="text-gray-400 mt-[-0.2rem] md:-mt-5 montestratFont lg:w-1/2 md:w-[79%]">
//                       Join the ultimate gaming event, compete for the Mega
//                       Prize! Score points based on your in-game performance,
//                       climb the leaderboard, and win Valorant Points.
//                     </p>

//                     <div className="flex gap-9 items-center ">
//                       {userData?.valorant_connect ? (
//                         <button
//                           onClick={handleNotify}
//                           className="uppercase text-white w-auto h-9 montestratFont text-sm md:text-base lg:w-[auto] lg:h-9 dashBoardHeroBtn"
//                         >
//                           Intrested? Click to Notify
//                         </button>
//                       ) : (
//                         <button
//                           onClick={handleLogIn}
//                           className=" uppercase text-white w-auto h-9 montestratFont text-sm md:text-base lg:w-[auto] lg:h-9 dashBoardHeroBtn"
//                         >
//                           Authenticate With Riot ID
//                         </button>
//                       )}
//                       {/* <div className="flex flex-col text-white items-start w-16 ml-1 md:w-auto md:ml-0">
//                         <p className="  text-gray-400 text-xs">
//                           Already Registered
//                         </p>
//                         <p className="montestratFont">23k</p>
//                       </div> */}
//                       <button
                         
//                           className="uppercase text-white w-auto h-9 montestratFont text-sm md:text-base lg:w-[auto] lg:h-9 dashBoardHeroBtn"
//                         >
//                           Invite Your Friend
//                       </button>


//                       <div className="flex gap-0 flex-col items-start">
//                         <p className="  text-gray-400 text-xs">Start in</p>
//                         <p className="text-white montestratFont">Few Days</p>
//                         {/* <div className="interFont items-center  flex">
//                           <div className="text-white">
//                             <span className="mr-0">15</span>{" "}
//                             <span className="text-gray-400 text-xs mr-3 pl-0 timeD uppercase">
//                               D
//                             </span>{" "}
//                           </div>
//                           <div className="text-white">
//                             <span className="mr-0">12</span>{" "}
//                             <span className="text-gray-400 text-xs mr-3 pl-0 timeD uppercase">
//                               H
//                             </span>{" "}
//                           </div>
//                           <div className="text-white">
//                             <span className="mr-0">25</span>{" "}
//                             <span className="text-gray-400 text-xs pl-0 timeD uppercase">
//                               M
//                             </span>{" "}
//                           </div>
//                         </div> */}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               }
//             </div>
//           </div>
//         </div>
//       </div>
//       <br />
//       <br />
//       <br />
//       <br />

//       <DashboardDailyChallenge userdata={userData} setuserData={setUserData} />

//       <br />
//       <br />
//       <DashboardCommunityChallenge
//         userdata={userData}
//         setuserData={setUserData}
//       />

//       <br />
//       <br />
//       <br />
//       <br />

//       <Modal isOpen={showWelcomeModal} onClose={closeWelcomeModal}>
//         <ModalOverlay />
//         <ModalContent>
//           <div className="flex justify-center relative -top-[1.34rem]">
//             <div className="flex flex-col items-center">
//               <Image src={modalTop} alt="Modal Header" quality={100} />
//             </div>
//           </div>

//           <div className="flex w-full justify-end cursor-pointer relative -top-5">
//             <Image
//               src={closeBtn}
//               alt="Close Button"
//               quality={100}
//               onClick={closeWelcomeModal}
//             />
//           </div>
//           <ModalBody>
//             <div className="flex justify-center">
//               <div>
//                 <p className="text-[#EBEBEB] montestratFont text-center uppercase text-lg md:text-2xl tracking-[0.065em]">
//                   Welcome to GemaVerse!
//                 </p>
//                 <div className="flex justify-center">
//                   <p className="purpleDividerModal"></p>
//                 </div>
//                 <br />
//                 <div className="text-white w-[82%] mx-auto">
//                   <p className="text-center text-lg">
//                     Get started with premium features and unlock exclusive
//                     benefits.
//                   </p>
//                 </div>
//                 <br />
//                 <div className="flex justify-evenly">
//                   <button
//                     onClick={closeWelcomeModal}
//                     className="dashBoardHeroBtn text-white h-10"
//                   >
//                     Maybe Later
//                   </button>
//                   <button
//                     onClick={() => {
//                       closeWelcomeModal();
//                       router.push("/dashboard/Premium");
//                     }}
//                     className="dashBoardHeroBtn text-white h-10"
//                   >
//                     Explore Premium
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </ModalBody>
//         </ModalContent>
//       </Modal>
//     </div>
//   );
// };

// export default DashboardHome;
// import React, { useEffect, useState } from "react";
// import DashboardDailyChallenge from "./DashboardDailyChallenge";
// import DashboardCommunityChallenge from "./DashboardCommunityChallenge";
// import { Modal, ModalBody, ModalContent, ModalOverlay } from "@chakra-ui/react";
// import Image from "next/image";
// import closeBtn from "../../assets/tipsModalCross.svg";
// import modalTop from "../../assets/modalTop.svg";
// import { useRouter, NextRouter } from "next/router";
// import { useSelector } from "react-redux";
// import { AppState } from "../../utils/store";
// import { toast } from "react-toastify";
// import axios from "axios";


// const DashboardHome: React.FC = () => {
//   const router: NextRouter = useRouter();
//   const userId = useSelector((state: AppState) => state.auth.userId);
//   const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
//   const [userData, setUserData] = useState<any>();
//   const [showWelcomeModal, setShowWelcomeModal] = useState(false);

//   // Function to check if we should show welcome modal
//   const shouldShowWelcomeModal = (userData: any): boolean => {
//     // Don't show modal if user is premium
//     if (userData?.premium) {
//       return false;
//     }

//     const lastShownDate = localStorage.getItem("welcomeModalLastShown");

//     if (!lastShownDate) {
//       return true;
//     }

//     const lastShown = new Date(lastShownDate);
//     const currentDate = new Date();

//     // Get the previous Sunday (start of the week)
//     const prevSunday = new Date(currentDate);
//     prevSunday.setDate(currentDate.getDate() - currentDate.getDay());
//     prevSunday.setHours(0, 0, 0, 0);

//     return lastShown < prevSunday;
//   };

//   function getCookie(name: string): string | undefined {
//     const value = `; ${document.cookie}`;
//     const parts = value.split(`; ${name}=`);
//     if (parts.length === 2) {
//       const part = parts.pop();
//       if (part) {
//         return part.split(";").shift();
//       }
//     }
//     return undefined;
//   }

//   useEffect(() => {
//     const fetchUserData = async () => {
//       try {
//         const response = await fetch(
//           `${API_BASE_URL}/user/getuserdata?uid=${userId}`
//         );
//         if (response.ok) {
//           const data = await response.json();
//           setUserData(data);

//           if (shouldShowWelcomeModal(data)) {
//             setShowWelcomeModal(true);
//           }
//         } else {
//           console.error("Error fetching users data:", response.status);
//         }
//       } catch (error) {
//         console.error("Error fetching users data:", error);
//       }
//     };

//     const handleAfterLogin = async () => {
//       const referralCode = getCookie("referralCode");

//       if (referralCode) {
//         try {
//           await axios.post(`${API_BASE_URL}/user/update-referral`, {
//             referralCode: referralCode,
//             userId: userId,
//           });   

//           document.cookie =
//             "referralCode=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
//         } catch (error) {
//           console.error("Error updating referral information:", error);
//         }
//       }
//     };
//     fetchUserData();
//     handleAfterLogin();
//   }, [API_BASE_URL, userId]);

//   const openNextPage = async () => {
//     router.push({
//       pathname: "/dashboard/Megaprize",
//       query: { Id: userData._id },
//     });
//   };

//   const closeWelcomeModal = () => {
//     localStorage.setItem("welcomeModalLastShown", new Date().toISOString());
//     setShowWelcomeModal(false);
//   };

//   const handleNotify = async () => {
//     const response = await fetch(
//       `${API_BASE_URL}/user/notifyme?uid=${userId}`,
//       { method: "PUT" }
//     );
//     if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
//     toast.success("We will notify you when the challenge starts");
//   };

//   function handleLogIn() {
//     window.location.href = `${API_BASE_URL}/auth/riot`;
//   }
    
//   const generateReferralLink = (referralCode: string) => {
//     return `${window.location.origin}/register?ref=${referralCode}`;
//   };

//   const shareInviteLink = (referralLink: string) => {
//     if (navigator.share) {
//       navigator
//         .share({
//           title: "Join the Mega Challenge!",
//           text: "Join me on GemaVerse and compete in exciting challenges!",
//           url: referralLink,
//         })
//         .then(() => console.log("Shared successfully"))
//         .catch((error) => console.error("Error sharing:", error));
//     } else {
//       navigator.clipboard
//         .writeText(referralLink)
//         .then(() => alert("Referral link copied to clipboard!"))
//         .catch((error) => console.error("Error copying link:", error));
//     }
//   };
  
//   return (
//     <div>
//       <div>
//         <div className="w-full flex justify-center">
//           <div className="md:w-[18rem] w-[14rem] left-[-0.1rem] h-14 md:h-[2.8rem] md:-left-12 bg-[#0B111F] premiumBox3 relative top-[2.5rem] md:top-[3rem]">
//             <div className="w-full justify-center flex">
//               <p className="top-[0.5rem] md:top-[1rem] text-[11px] md:text-base text-[#ffffff] -left-[0.1rem] md:-left-11 lg:left-0 text-center tracking-widest relative ">
//                 MEGA CHALLENGE
//               </p>
//             </div>
//           </div>
//         </div>
//         <div className="DashboardHeroComponentMainParent relative left-[0.2rem] md:left-0 flex justify-center md:mt-8 ">
//           <div className="xl:w-[1266px] lg:w-[1100px] md:w-[900px] sm:w-[640px sm:h-[280px] h-[400px] border-[1px] backgoundpathmobile2 sm:border-0 border-[#43E5F1]">
//             <div className="xl:w-[1266px] lg:w-[1100px] md:w-[900px] sm:w-[640px] w-[400px] sm:h-[280px] h-[400px] backgoundpathfirst bg-cover sm:bg-center bg-no-repeat flex imageBg backgoundpathmobile justify-start items-start ">
//               {
//                 <div className="heroDashboardContainer md:mt-8 lg:mt-0 pb-10 relative top-12 md:ml-8 bg-black bg-opacity-40 heroGlassBox rounded">
//                   <div className="flex flex-col gap-4 md:ml-5 ml-2 pt-2 pb-6 rounded-md ">
//                     <p className="americanCaptainFontText text-white text-6xl pb-4">
//                       Mega prize
//                     </p>
//                     <p className="text-gray-400 mt-[-0.2rem] md:-mt-5 montestratFont lg:w-1/2 md:w-[79%]">
//                       Join the ultimate gaming event, compete for the Mega
//                       Prize! Score points based on your in-game performance,
//                       climb the leaderboard, and win Valorant Points.
//                     </p>

//                     <div className="flex gap-9 items-center ">
//                       {userData?.valorant_connect ? (
//                         <button
//                           onClick={handleNotify}
//                           className="uppercase text-white w-auto h-9 montestratFont text-sm md:text-base lg:w-[auto] lg:h-9 dashBoardHeroBtn"
//                         >
//                           Intrested? Click to Notify
//                         </button>
//                       ) : (
//                         <button
//                           onClick={handleLogIn}
//                           className=" uppercase text-white w-auto h-9 montestratFont text-sm md:text-base lg:w-[auto] lg:h-9 dashBoardHeroBtn"
//                         >
//                           Authenticate With Riot ID
//                         </button>
//                       )}
//                       {/* <div className="flex flex-col text-white items-start w-16 ml-1 md:w-auto md:ml-0">
//                         <p className="  text-gray-400 text-xs">
//                           Already Registered
//                         </p>
//                         <p className="montestratFont">23k</p>
//                       </div> */}
//                       <button
//                           onClick={() => {
//                             if (userData?.referralCode) {
//                               const referralLink = generateReferralLink(userData.referralCode);
//                               shareInviteLink(referralLink);
//                             } else {
//                               alert("Referral code not found!");
//                             }
//                           }}
//                           className="uppercase text-white w-auto h-9 montestratFont text-sm md:text-base lg:w-[auto] lg:h-9 dashBoardHeroBtn"
//                         >
//                           Invite Your Friend
//                       </button>
                      


//                       <div className="flex gap-0 flex-col items-start">
//                         <p className="  text-gray-400 text-xs">Start in</p>
//                         <p className="text-white montestratFont">Few Days</p>
//                         {/* <div className="interFont items-center  flex">
//                           <div className="text-white">
//                             <span className="mr-0">15</span>{" "}
//                             <span className="text-gray-400 text-xs mr-3 pl-0 timeD uppercase">
//                               D
//                             </span>{" "}
//                           </div>
//                           <div className="text-white">
//                             <span className="mr-0">12</span>{" "}
//                             <span className="text-gray-400 text-xs mr-3 pl-0 timeD uppercase">
//                               H
//                             </span>{" "}
//                           </div>
//                           <div className="text-white">
//                             <span className="mr-0">25</span>{" "}
//                             <span className="text-gray-400 text-xs pl-0 timeD uppercase">
//                               M
//                             </span>{" "}
//                           </div>
//                         </div> */}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               }
//             </div>
//           </div>
//         </div>
//       </div>
//       <br />
//       <br />
//       <br />
//       <br />

//       <DashboardDailyChallenge userdata={userData} setuserData={setUserData} />

//       <br />
//       <br />
//       <DashboardCommunityChallenge
//         userdata={userData}
//         setuserData={setUserData}
//       />

//       <br />
//       <br />
//       <br />
//       <br />

//       <Modal isOpen={showWelcomeModal} onClose={closeWelcomeModal}>
//         <ModalOverlay />
//         <ModalContent>
//           <div className="flex justify-center relative -top-[1.34rem]">
//             <div className="flex flex-col items-center">
//               <Image src={modalTop} alt="Modal Header" quality={100} />
//             </div>
//           </div>

//           <div className="flex w-full justify-end cursor-pointer relative -top-5">
//             <Image
//               src={closeBtn}
//               alt="Close Button"
//               quality={100}
//               onClick={closeWelcomeModal}
//             />
//           </div>
//           <ModalBody>
//             <div className="flex justify-center">
//               <div>
//                 <p className="text-[#EBEBEB] montestratFont text-center uppercase text-lg md:text-2xl tracking-[0.065em]">
//                   Welcome to GemaVerse!
//                 </p>
//                 <div className="flex justify-center">
//                   <p className="purpleDividerModal"></p>
//                 </div>
//                 <br />
//                 <div className="text-white w-[82%] mx-auto">
//                   <p className="text-center text-lg">
//                     Get started with premium features and unlock exclusive
//                     benefits.
//                   </p>
//                 </div>
//                 <br />
//                 <div className="flex justify-evenly">
//                   <button
//                     onClick={closeWelcomeModal}
//                     className="dashBoardHeroBtn text-white h-10"
//                   >
//                     Maybe Later
//                   </button>
//                   <button
//                     onClick={() => {
//                       closeWelcomeModal();
//                       router.push("/dashboard/Premium");
//                     }}
//                     className="dashBoardHeroBtn text-white h-10"
//                   >
//                     Explore Premium
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </ModalBody>
//         </ModalContent>
//       </Modal>
//     </div>
//   );
// };

// export default DashboardHome;


import React, { useEffect, useState } from "react";
import DashboardDailyChallenge from "./DashboardDailyChallenge";
import DashboardCommunityChallenge from "./DashboardCommunityChallenge";
import { Modal, ModalBody, ModalContent, ModalOverlay } from "@chakra-ui/react";
import Image from "next/image";
import closeBtn from "../../assets/tipsModalCross.svg";
import modalTop from "../../assets/modalTop.svg";
import { useRouter, NextRouter } from "next/router";
import { useSelector } from "react-redux";
import { AppState } from "../../utils/store";
import { toast } from "react-toastify";
import axios from "axios";

const DashboardHome: React.FC = () => {
  const router: NextRouter = useRouter();
  const userId = useSelector((state: AppState) => state.auth.userId);
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
  const [userData, setUserData] = useState<any>();
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [referralLink, setReferralLink] = useState("");

  // Function to generate the referral link
  const generateReferralLink = () => {
    if (userData?.referCode) {
      return `${window.location.origin}/signup?referralCode=${userData.referCode}`;
    }
    return "";
  };

  const shouldShowWelcomeModal = (userData: any): boolean => {
    if (userData?.premium) {
      return false;
    }

    const lastShownDate = localStorage.getItem("welcomeModalLastShown");

    if (!lastShownDate) {
      return true;
    }

    const lastShown = new Date(lastShownDate);
    const currentDate = new Date();

    const prevSunday = new Date(currentDate);
    prevSunday.setDate(currentDate.getDate() - currentDate.getDay());
    prevSunday.setHours(0, 0, 0, 0);

    return lastShown < prevSunday;
  };

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/user/getuserdata?uid=${userId}`
        );
        if (response.ok) {
          const data = await response.json();
          setUserData(data);

          if (shouldShowWelcomeModal(data)) {
            setShowWelcomeModal(true);
          }
        } else {
          console.error("Error fetching users data:", response.status);
        }
      } catch (error) {
        console.error("Error fetching users data:", error);
      }
    };

    fetchUserData();
  }, [API_BASE_URL, userId]);

  const openNextPage = async () => {
    router.push({
      pathname: "/dashboard/Megaprize",
      query: { Id: userData._id },
    });
  };

  const closeWelcomeModal = () => {
    localStorage.setItem("welcomeModalLastShown", new Date().toISOString());
    setShowWelcomeModal(false);
  };

  const handleNotify = async () => {
    const response = await fetch(
      `${API_BASE_URL}/user/notifyme?uid=${userId}`,
      { method: "PUT" }
    );
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    toast.success("We will notify you when the challenge starts");
  };

  function handleLogIn() {
    window.location.href = `${API_BASE_URL}/auth/riot`;
  }

  // Handle the click event for sharing the referral link
  const handleShareReferralLink = () => {
    if (referralLink) {
      navigator.clipboard.writeText(referralLink);
      toast.success("Referral link copied to clipboard!");
    }
  };

  useEffect(() => {
    setReferralLink(generateReferralLink());
  }, [userData]);

  // Handle redirect for new users clicking the referral link
  useEffect(() => {
    const { referralCode } = router.query;

    // If there's a referral code in the URL and the user is not logged in
    if (referralCode && !userId) {
      router.push("/signup?referralCode=" + referralCode); // Redirect to signup page
    } else if (userId) {
      router.push("/dashboard"); // Redirect to dashboard if already logged in
    }
  }, [router, userId]);

  return (
    <div>
      <div>
        <div className="w-full flex justify-center">
          <div className="md:w-[18rem] w-[14rem] left-[-0.1rem] h-14 md:h-[2.8rem] md:-left-12 bg-[#0B111F] premiumBox3 relative top-[2.5rem] md:top-[3rem]">
            <div className="w-full justify-center flex">
              <p className="top-[0.5rem] md:top-[1rem] text-[11px] md:text-base text-[#ffffff] -left-[0.1rem] md:-left-11 lg:left-0 text-center tracking-widest relative ">
                MEGA CHALLENGE
              </p>
            </div>
          </div>
        </div>

        {/* Dashboard Hero Section */}
        <div className="DashboardHeroComponentMainParent relative left-[0.2rem] md:left-0 flex justify-center md:mt-8 ">
          <div className="xl:w-[1266px] lg:w-[1100px] md:w-[900px] sm:w-[640px sm:h-[280px] h-[400px] border-[1px] backgoundpathmobile2 sm:border-0 border-[#43E5F1]">
            <div className="xl:w-[1266px] lg:w-[1100px] md:w-[900px] sm:w-[640px] w-[400px] sm:h-[280px] h-[400px] backgoundpathfirst bg-cover sm:bg-center bg-no-repeat flex imageBg backgoundpathmobile justify-start items-start ">
              {
                <div className="heroDashboardContainer md:mt-8 lg:mt-0 pb-10 relative top-12 md:ml-8 bg-black bg-opacity-40 heroGlassBox rounded">
                  <div className="flex flex-col gap-4 md:ml-5 ml-2 pt-2 pb-6 rounded-md ">
                    <p className="americanCaptainFontText text-white text-6xl pb-4">
                      Mega prize
                    </p>
                    <p className="text-gray-400 mt-[-0.2rem] md:-mt-5 montestratFont lg:w-1/2 md:w-[79%]">
                      Join the ultimate gaming event, compete for the Mega
                      Prize! Score points based on your in-game performance,
                      climb the leaderboard, and win Valorant Points.
                    </p>

                    <div className="flex gap-9 items-center ">
                      {userData?.valorant_connect ? (
                        <button
                          onClick={handleNotify}
                          className="uppercase text-white w-auto h-9 montestratFont text-sm md:text-base lg:w-[auto] lg:h-9 dashBoardHeroBtn"
                        >
                          Interested? Click to Notify
                        </button>
                      ) : (
                        <button
                          onClick={handleLogIn}
                          className=" uppercase text-white w-auto h-9 montestratFont text-sm md:text-base lg:w-[auto] lg:h-9 dashBoardHeroBtn"
                        >
                          Authenticate With Riot ID
                        </button>
                      )}
                      <button
                        onClick={handleShareReferralLink}
                        className="uppercase text-white w-auto h-9 montestratFont text-sm md:text-base lg:w-[auto] lg:h-9 dashBoardHeroBtn"
                      >
                        Share Invite Link
                      </button>
                    </div>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      </div>

      {/* Render Challenges */}
      <DashboardDailyChallenge userdata={userData} setuserData={setUserData} />
      <DashboardCommunityChallenge
        userdata={userData}
        setuserData={setUserData}
      />

      {/* Welcome Modal */}
      <Modal isOpen={showWelcomeModal} onClose={closeWelcomeModal}>
        <ModalOverlay />
        <ModalContent>
          <div className="flex justify-center relative -top-[1.34rem]">
            <div className="flex flex-col items-center">
              <Image src={modalTop} alt="Modal Header" quality={100} />
            </div>
          </div>

          <div className="flex w-full justify-end cursor-pointer relative -top-5">
            <Image
              src={closeBtn}
              alt="Close Button"
              quality={100}
              onClick={closeWelcomeModal}
            />
          </div>
          <ModalBody>
            <div className="flex justify-center">
              <div>
                <p className="text-[#EBEBEB] montestratFont text-center uppercase text-lg md:text-2xl tracking-[0.065em]">
                  Welcome to GemaVerse!
                </p>
                <div className="flex justify-center">
                  <p className="purpleDividerModal"></p>
                </div>
                <br />
                <div className="text-white w-[82%] mx-auto text-center">
                  <p className="montestratFont text-sm md:text-base">
                    We are excited to have you on board! Our Mega Prize challenge
                    starts soon, and we want to keep you informed. Please enable
                    notifications to stay updated on this challenge.
                  </p>
                </div>
                <br />
              </div>
            </div>
          </ModalBody>
        </ModalContent>
      </Modal>
    </div>
  );
};

export default DashboardHome;
