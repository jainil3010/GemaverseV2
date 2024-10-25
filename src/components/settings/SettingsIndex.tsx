// import React, { useState, useEffect, useRef } from "react";
// import { HiPencil } from "react-icons/hi";
// import flag from "../../assets/flagSettings.png";
// import Image from "next/image";
// import discord from "../../assets/discorLoginDashboard.svg";
// import riotId from "../../assets/riotDashboardLogin.svg";
// import Link from "next/link";
// import { useSelector } from "react-redux";
// import { AppState } from "@/utils/store";
// //import axios from 'axios';

// const SettingsIndex = () => {
//   const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
//   const userId = useSelector((state: AppState) => state.auth.userId);
//   const [userData, setUserData] = useState<any>();
//   const [userName, setUserName] = useState("");
//   const [phoneNumber, setPhoneNumber] = useState("");
//   const [isEditingUserName, setIsEditingUserName] = useState(false);
//   const userNameInputRef = useRef<HTMLInputElement>(null);
//   const phoneNumberInputRef = useRef<HTMLInputElement>(null);
//   const [isEditingPhoneNumber, setIsEditingPhoneNumber] = useState(false);
// //`${API_BASE_URL}/payment/cancel-subscription?uid={userid}`
//   useEffect(() => {
//     const fetchUserData = async () => {
//       try {
//         const response = await fetch(
//           `${API_BASE_URL}/user/getuserdata?uid=${userId}`
//         );
//         if (response.ok) {
//           const data = await response.json();
//           setUserData(data);
//           setUserName(data.name);
//           setPhoneNumber(data.phone);
//         } else {
//           console.error("Error fetching users data:", response.status);
//         }
//       } catch (error) {
//         console.error("Error fetching users data:", error);
//       }
//     };
//     fetchUserData();
//   }, [API_BASE_URL, userId]);

//   const handleSave = async () => {
//     try {
//       const response = await fetch(
//         `${API_BASE_URL}/user/updateuser?uid=${userId}&name=${encodeURIComponent(
//           userName
//         )}&phone=${encodeURIComponent(phoneNumber)}`,
//         { method: "PUT" }
//       );
//       if (response.ok) {
//         const data = await response.json();
//       } else {
//         console.error("Error fetching users data:", response.status);
//       }
//     } catch (error) {
//       console.error("Error fetching users data:", error);
//     }
//   };

//   const handleEditUserNameClick = () => {
//     setIsEditingUserName(true);
//     setTimeout(() => {
//       userNameInputRef.current?.focus();
//     }, 0);
//   };

//   const handleEditPhoneNumberClick = () => {
//     setIsEditingPhoneNumber(true);
//     setTimeout(() => {
//       phoneNumberInputRef.current?.focus();
//     }, 0);
//   };

//   /*CANCLE SUBSCRIPTION */
//   // const CancleSubscription = async () =>{
//   //   try{
//   //     const response = await axios.post(
//   //       `${API_BASE_URL}/payment/cancel-subscription?uid=${userId}`
//   //     );
//   //     if (response.status === 200) {
//   //       console.log('Your subscription has been canceled successfully.');
//   //     } else {
//   //       console.log('Failed to cancel the subscription.');
//   //     }
//   //   }catch(error){
//   //     console.error('Error canceling subscription:', error);
//   //     alert('An error occurred while canceling the subscription.');
//   //   }
//   // }
//   return (
//     <div className="text-white relative left-2">
//       <div className="flex items-start md:ml-4 lg:ml-0 relative top-24 gap-20 md:gap-0 md:top-0 flex-wrap justify-evenly">
//         <div className="flex flex-col lg:w-[45%] w-full">
//           <p className=" uppercase text-xl mb-1 text-gray-400 tracking-[0.17em] font-bold">
//             my details
//           </p>
//           <div className="settingsHorizontalDivider mb-2"></div>
//           <br />
//           <div className="flex flex-col gap-4">
//             <div className="flex justify-between w-[60%]">
//               <p className=" uppercase text-lg tracking-[0.17em]">DISPLAY NAME</p>
//               <HiPencil
//                 className="text-2xl text-white cursor-pointer"
//                 onClick={handleEditUserNameClick}
//               />
//             </div>
//             {isEditingUserName ? (
//               <input
//                 type="text"
//                 ref={userNameInputRef}
//                 className="md:w-[60%] w-[85%] bg-transparent border-0 outline-none placeholder-[#4E4E4E] border-b-2 pb-2"
//                 value={userName}
//                 onChange={(e) => setUserName(e.target.value)}
//               />
//             ) : (
//               <p className="md:w-[60%] w-[85%] pb-2 border-b-2">{userName}</p>
//             )}
//           </div>
//           <br />
//           <div className="flex flex-col gap-4">
//             <div className="flex justify-between w-[60%]">
//               <p className=" uppercase text-lg tracking-[0.17em]">Email</p>
//             </div>
//             <p className=" text-lg tracking-[0.17em]">{userData?.email}</p>
//           </div>
//           <br />
//           <p className="uppercase text-lg mb-2 mt-2 tracking-[0.17em]">
//             Country
//           </p>
//           <Image
//             src={flag}
//             alt=""
//             quality={100}
//             className="w-24 relative  -left-5"
//           />
//           <br />
//           <div className="flex flex-col gap-4">
//             <div className="flex justify-between w-[60%]">
//               <p className=" uppercase text-lg tracking-[0.17em]">Phone no</p>
//               <HiPencil
//                 className="text-2xl text-white cursor-pointer"
//                 onClick={handleEditPhoneNumberClick}
//               />
//             </div>
//             {isEditingPhoneNumber ? (
//               <input
//                 type="tel"
//                 ref={phoneNumberInputRef}
//                 name="telphone"
//                 pattern="[0-9]{3} [0-9]{3} [0-9]{4}"
//                 maxLength={13}
//                 className="md:w-[60%] w-[85%] bg-transparent border-0 outline-none placeholder-[#4E4E4E] border-b-2 pb-2"
//                 value={phoneNumber}
//                 onChange={(e) => setPhoneNumber(e.target.value)}
//                 placeholder="+91 8989898989"
//               />
//             ) : (
//               <p className="md:w-[60%] w-[85%] pb-2 border-b-2">
//                 {phoneNumber}
//               </p>
//             )}
//           </div>
//           <br />
//           <br />
//           <div className="flex justify-center  md:gap-16 gap-4 w-full items-center">
//             <button className="blueButton w-36" onClick={() => handleSave()}>
//               Save
//             </button>
//           </div>
//           <br/>
//           <div className=". md:gap-16 gap-4 w-full ">
//             <button className="blueButton w-50" 
//              >
//               Manage Subscription
//             </button>
//           </div>
//           {/* <p className='text-xl text-gray-400 mb-3 tracking-[0.17em] uppercase font-bold'>Subscription</p>
//                     <div className='settingsHorizontalDivider mb-8'></div>
//                     <div className="settingsSubscriptionBoxHold relative -left-[0.2rem] md:-left-0">
//                         <div className="flex md:justify-even justify-start md:gap-20 gap-14 mb-4 relative -top-3 md:-top-0 md:pt-0 w-full items-center">
//                             <p className='md:text-2xl tracking-[0.17em]'>DATE</p>
//                             <p className='md:text-2xl tracking-[0.17em]'>STATUS</p>
//                         </div>
//                         <div className="flex justify-center  md:gap-16 gap-4 w-full items-center">
//                             <p className='md:text-xl font-light tracking-[0.17em]'>22/12/23</p>
//                             <p className='md:text-xl uppercase text-green-500 tracking-[0.17em]'>active</p>
//                             <button className='blueButton w-36'>View </button>
//                         </div>
//                     </div> */}
//         </div>
//         <div className="flex flex-col lg:w-[45%] w-full">
//           <p className=" uppercase text-xl mb-2 text-gray-400 tracking-[0.17em] font-bold">
//             my social links
//           </p>
//           <div className="settingsHorizontalDivider mb-2"></div>
//           <p className="text-xl text-white mt-4 mb-5 uppercase tracking-[0.17em]">
//             discord
//           </p>
//           <Link href={"https://discord.gg/Jzed6pEmYz"} target={"_blank"}>
//             <div className="flex cursor-pointer w-[90%] items-center mb-4 settingsSocialsButton mr-2 md:mr-0">
//               <p>Connect</p>
//               <Image src={discord} alt="" quality={100} />
//             </div>
//           </Link>
//           <br />
//           <p className=" uppercase text-xl mb-2 text-gray-400 mt-2 tracking-[0.17em] font-bold">
//             GAME ACCOUNT
//           </p>
//           <div className="settingsHorizontalDivider mb-5"></div>
//           <p className="text-xl text-white mb-3 uppercase tracking-[0.17em]">
//             Riot
//           </p>
//           <div className="flex cursor-pointer w-[90%] items-center settingsSocialsButton mb-2 mr-2 md:mr-0">
//             {userData?.valorant_name === undefined ? (
//               <p>Connect with Riot</p>
//             ) : (
//               <p>Connected with {userData?.valorant_name} </p>
//             )}
//             <Image src={riotId} alt="" quality={100} />
//           </div>
//           <br />

//           <div className="settingsHorizontalDivider mb-5"></div>
//           <p className="text-xl text-white mb-3 uppercase tracking-[0.17em]">
//             Clash of Royal
//           </p>
//           <div className="flex cursor-pointer w-[90%] items-center settingsSocialsButton mb-2 mr-2 md:mr-0">
//             {userData?.clash_of_royal_name === undefined ? (
//               <p>Connect with Clash of Royal</p>
//             ) : (
//               <p>Connected with {userData?.clash_of_royal_name} </p>
//             )}

//             {/* <Image src={riotId} alt="" quality={100} /> */}
//           </div>
//           <br />
//           <div className="settingsHorizontalDivider mb-5"></div>
//           <p className="text-xl text-white mb-3 uppercase tracking-[0.17em]">
//             Brawl Star
//           </p>
//           <div className="flex cursor-pointer w-[90%] items-center settingsSocialsButton mb-2 mr-2 md:mr-0">
//             {userData?.brawl_stars_name === undefined ? (
//               <p>Connect with Brawl Star</p>
//             ) : (
//               <p>Connected with {userData?.brawl_stars_name} </p>
//             )}
//             {/* <Image src={riotId} alt="" quality={100} /> */}
//           </div>
//           <br />
//           <br />
//           <br />
//         </div>
//       </div>
//       <br />
//       <br />
//       <br />
//       <br />
//     </div>
//   );
// };

// export default SettingsIndex;
import React, { useState, useEffect, useRef } from "react";
import { HiPencil } from "react-icons/hi";
import flag from "../../assets/flagSettings.png";
import Image from "next/image";
import discord from "../../assets/discorLoginDashboard.svg";
import riotId from "../../assets/riotDashboardLogin.svg";
import Link from "next/link";
import { useSelector } from "react-redux";
import { AppState } from "@/utils/store";


const SettingsIndex = () => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
  const userId = useSelector((state: AppState) => state.auth.userId);
  const [userData, setUserData] = useState<any>();
  const [userName, setUserName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isEditingUserName, setIsEditingUserName] = useState(false);
  const userNameInputRef = useRef<HTMLInputElement>(null);
  const phoneNumberInputRef = useRef<HTMLInputElement>(null);
  const [isEditingPhoneNumber, setIsEditingPhoneNumber] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
const [subscriptionData, setSubscriptionData] = useState<any>(null);

const handleManageSubscription = async () => {
  setIsModalOpen(true);
  try {
    const response = await fetch(
      `${API_BASE_URL}/payment/cancel-subscription?uid=${userId}`
    );
    if (response.ok) {
      const data = await response.json();
      setSubscriptionData(data);
    } else {
      console.error("Error fetching subscription data:", response.status);
    }
  } catch (error) {
    console.error("Error fetching subscription data:", error);
  }
};


//`${API_BASE_URL}/payment/cancel-subscription?uid={userid}`
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/user/getuserdata?uid=${userId}`
        );
        if (response.ok) {
          const data = await response.json();
          setUserData(data);
          setUserName(data.name);
          setPhoneNumber(data.phone);
        } else {
          console.error("Error fetching users data:", response.status);
        }
      } catch (error) {
        console.error("Error fetching users data:", error);
      }
    };
    fetchUserData();
  }, [API_BASE_URL, userId]);

  const handleSave = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/user/updateuser?uid=${userId}&name=${encodeURIComponent(
          userName
        )}&phone=${encodeURIComponent(phoneNumber)}`,
        { method: "PUT" }
      );
      if (response.ok) {
        const data = await response.json();
      } else {
        console.error("Error fetching users data:", response.status);
      }
    } catch (error) {
      console.error("Error fetching users data:", error);
    }
  };

  const handleEditUserNameClick = () => {
    setIsEditingUserName(true);
    setTimeout(() => {
      userNameInputRef.current?.focus();
    }, 0);
  };

  const handleEditPhoneNumberClick = () => {
    setIsEditingPhoneNumber(true);
    setTimeout(() => {
      phoneNumberInputRef.current?.focus();
    }, 0);
  };

  
  return (
    <div className="text-white relative left-2">
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg w-1/2">
            <h2 className="text-lg font-bold">Manage Subscription</h2>
            {subscriptionData ? (
              <p>Subscription Status: {subscriptionData.status}</p>
            ) : (
              <p>Loading subscription details...</p>
            )}
            <button
              onClick={() => setIsModalOpen(false)}
              className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <div className="flex items-start md:ml-4 lg:ml-0 relative top-24 gap-20 md:gap-0 md:top-0 flex-wrap justify-evenly">
        <div className="flex flex-col lg:w-[45%] w-full">
          <p className=" uppercase text-xl mb-1 text-gray-400 tracking-[0.17em] font-bold">
            my details
          </p>
          <div className="settingsHorizontalDivider mb-2"></div>
          <br />
          <div className="flex flex-col gap-4">
            <div className="flex justify-between w-[60%]">
              <p className=" uppercase text-lg tracking-[0.17em]">DISPLAY NAME</p>
              <HiPencil
                className="text-2xl text-white cursor-pointer"
                onClick={handleEditUserNameClick}
              />
            </div>
            {isEditingUserName ? (
              <input
                type="text"
                ref={userNameInputRef}
                className="md:w-[60%] w-[85%] bg-transparent border-0 outline-none placeholder-[#4E4E4E] border-b-2 pb-2"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
              />
            ) : (
              <p className="md:w-[60%] w-[85%] pb-2 border-b-2">{userName}</p>
            )}
          </div>
          <br />
          <div className="flex flex-col gap-4">
            <div className="flex justify-between w-[60%]">
              <p className=" uppercase text-lg tracking-[0.17em]">Email</p>
            </div>
            <p className=" text-lg tracking-[0.17em]">{userData?.email}</p>
          </div>
          <br />
          <p className="uppercase text-lg mb-2 mt-2 tracking-[0.17em]">
            Country
          </p>
          <Image
            src={flag}
            alt=""
            quality={100}
            className="w-24 relative  -left-5"
          />
          <br />
          <div className="flex flex-col gap-4">
            <div className="flex justify-between w-[60%]">
              <p className=" uppercase text-lg tracking-[0.17em]">Phone no</p>
              <HiPencil
                className="text-2xl text-white cursor-pointer"
                onClick={handleEditPhoneNumberClick}
              />
            </div>
            {isEditingPhoneNumber ? (
              <input
                type="tel"
                ref={phoneNumberInputRef}
                name="telphone"
                pattern="[0-9]{3} [0-9]{3} [0-9]{4}"
                maxLength={13}
                className="md:w-[60%] w-[85%] bg-transparent border-0 outline-none placeholder-[#4E4E4E] border-b-2 pb-2"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="+91 8989898989"
              />
            ) : (
              <p className="md:w-[60%] w-[85%] pb-2 border-b-2">
                {phoneNumber}
              </p>
            )}
          </div>
          <br />
          <br />
          <div className="flex justify-center  md:gap-16 gap-4 w-full items-center">
            <button className="blueButton w-36" onClick={() => handleSave()}>
              Save
            </button>
          </div>
          <br/>
          <div className=". md:gap-16 gap-4 w-full ">
            <button className="blueButton w-50" onClick={handleManageSubscription}>
              Manage Subscription
            </button>
          </div>
          
        </div>
        <div className="flex flex-col lg:w-[45%] w-full">
          <p className=" uppercase text-xl mb-2 text-gray-400 tracking-[0.17em] font-bold">
            my social links
          </p>
          <div className="settingsHorizontalDivider mb-2"></div>
          <p className="text-xl text-white mt-4 mb-5 uppercase tracking-[0.17em]">
            discord
          </p>
          <Link href={"https://discord.gg/Jzed6pEmYz"} target={"_blank"}>
            <div className="flex cursor-pointer w-[90%] items-center mb-4 settingsSocialsButton mr-2 md:mr-0">
              <p>Connect</p>
              <Image src={discord} alt="" quality={100} />
            </div>
          </Link>
          <br />
          <p className=" uppercase text-xl mb-2 text-gray-400 mt-2 tracking-[0.17em] font-bold">
            GAME ACCOUNT
          </p>
          <div className="settingsHorizontalDivider mb-5"></div>
          <p className="text-xl text-white mb-3 uppercase tracking-[0.17em]">
            Riot
          </p>
          <div className="flex cursor-pointer w-[90%] items-center settingsSocialsButton mb-2 mr-2 md:mr-0">
            {userData?.valorant_name === undefined ? (
              <p>Connect with Riot</p>
            ) : (
              <p>Connected with {userData?.valorant_name} </p>
            )}
            <Image src={riotId} alt="" quality={100} />
          </div>
          <br />

          <div className="settingsHorizontalDivider mb-5"></div>
          <p className="text-xl text-white mb-3 uppercase tracking-[0.17em]">
            Clash of Royal
          </p>
          <div className="flex cursor-pointer w-[90%] items-center settingsSocialsButton mb-2 mr-2 md:mr-0">
            {userData?.clash_of_royal_name === undefined ? (
              <p>Connect with Clash of Royal</p>
            ) : (
              <p>Connected with {userData?.clash_of_royal_name} </p>
            )}

            {/* <Image src={riotId} alt="" quality={100} /> */}
          </div>
          <br />
          <div className="settingsHorizontalDivider mb-5"></div>
          <p className="text-xl text-white mb-3 uppercase tracking-[0.17em]">
            Brawl Star
          </p>
          <div className="flex cursor-pointer w-[90%] items-center settingsSocialsButton mb-2 mr-2 md:mr-0">
            {userData?.brawl_stars_name === undefined ? (
              <p>Connect with Brawl Star</p>
            ) : (
              <p>Connected with {userData?.brawl_stars_name} </p>
            )}
            {/* <Image src={riotId} alt="" quality={100} /> */}
          </div>
          <br />
          <br />
          <br />
        </div>
      </div>
      <br />
      <br />
      <br />
      <br />
    </div>
  );
};

export default SettingsIndex;
