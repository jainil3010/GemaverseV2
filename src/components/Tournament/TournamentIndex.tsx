import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Modal, ModalOverlay, ModalContent, ModalBody } from "@chakra-ui/react";
import closeBtn from "../../assets/tipsModalCross.svg";
import modalTop from "../../assets/modalTop.svg";
import marketPlace1 from "../../assets/steam.png";
import { useRouter } from "next/router";
import {
  GoCheckCircleFill,
} from "react-icons/go";
import { FiExternalLink } from "react-icons/fi";

const TournamentIndex = () => {
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form action
    settournamentModel(false);
    setShowToast(true); // Show toast notification
    setTimeout(() => setShowToast(false), 3000); // Hide the toast after 3 seconds
  };


  const [selectedCategory, setSelectedCategory] = useState('');

  const items = [
    { id: 1, name: 'Item 1', category: 'Category A' },
    { id: 2, name: 'Item 2', category: 'Category B' },
    { id: 3, name: 'Item 3', category: 'Category A' },
    { id: 4, name: 'Item 4', category: 'Category C' },
  ];

  const filteredItems = items.filter(item => {
    if (!selectedCategory) return true;
    return item.category === selectedCategory;
  });
  
  const [TournamentModel, settournamentModel] = useState(false);

  const openAuthModel = () => {
    settournamentModel(true);
  };

  const closeAuthModel = () => {
    settournamentModel(false);
  };

  const router = useRouter();

  const handleCardClick = () => {
    router.push("/dashboard/TournamentComp"); // Replace '/your-target-page' with the path you want to navigate to
  };

  return (
    <div className="">
      {showToast && (
      <div className="fixed top-13 right-4 bg-green-500 text-white p-4 rounded-lg shadow-lg z-50 flex">
        <GoCheckCircleFill className="mr-2 text-2xl"/>Form submitted successfully!
      </div>
    )}
      <div className="flex justify-end flex-wrap mx-auto w80percent mb-6 md:mb-2">
        <button
          className="text-white w-22 h-7 montestratFont text-xs md:text-base lg:w-[15rem] lg:h-8 dashBoardHeroBtn mb-2"
          onClick={openAuthModel}
        >
          CREATE TOURNAMENT
        </button>
      </div>
      <div className="flex flex-wrap justify-between mx-auto w80percent mb-6 md:mb-2">
        <p className="text-lg font-semibold uppercase montestratFont soloChallengeHeader text-[#BFC6CC]">
          TOURNAMENTS
        </p>
        <div>
      <select
        value={selectedCategory}
        onChange={e => setSelectedCategory(e.target.value)}
        className="border p-1 rounded bg-black text-white"
      >
        <option value="">All Categories</option>
        <option value="Category A">UpComing</option>
        <option value="Category B">OnGoing</option>
      </select>

      {/* <ul>
        {filteredItems.map(item => (
          <li key={item.id} className="mt-3">
            {item.name} - {item.category}
          </li>
        ))}
      </ul> */}
    </div>
      </div>
      <div className="dashboardDividerLine w80percent mt-3 mb-7 hidden md:block"></div>

      <div
        className="w80percent mx-auto w-5/5  md:mb-2 "
        onClick={handleCardClick}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 1 */}
          <div className="soloTournamentIndivitualCard text-white montestratFont text-sm p-2 overflow-hidden">
            <div className="flex justify-end items-center">
              <p className="rounded-full h-6 text-black uppercase bg-sky-500 px-2 py-1 flex items-center text-xs mt-1 mb-1">
                UPCOMING
              </p>
            </div>
            <div className="relative w-full h-40">
              <Image
                src={marketPlace1}
                alt="Picture of the author"
                layout="fill"
                objectFit="cover"
              />
            </div>
            <div className="flex justify-between items-end mt-2">
              <div className="text-gray-500">
                <h3 className="text-lg">Tournament Name</h3>
                <h5 className="text-sm">30 teams participated</h5>
                <p className="py-1">Start in: 00:45:05</p>
              </div>
            </div>
          </div>

          {/* Cards 2 to 4 */}
          <div className="soloTournamentIndivitualCard text-white montestratFont text-sm p-2 overflow-hidden">
            <div className="flex justify-end items-center">
              <p className="rounded-full h-6 text-black uppercase bg-sky-500 px-2 py-1 flex items-center text-xs mt-1 mb-1">
                UPCOMING
              </p>
            </div>
            <div className="relative w-full h-40">
              <Image
                src={marketPlace1}
                alt="Picture of the author"
                layout="fill"
                objectFit="cover"
              />
            </div>
            <div className="flex justify-between items-end mt-2">
              <div className="text-gray-500">
                <h3 className="text-lg">Tournament Name</h3>
                <h5 className="text-sm">30 teams participated</h5>
                <p className="py-1">Start in: 00:45:05</p>
              </div>
            </div>
          </div>

          <div className="soloTournamentIndivitualCard text-white montestratFont text-sm p-2 overflow-hidden">
            <div className="flex justify-end items-center">
              <p className="rounded-full h-6 text-black uppercase bg-sky-500 px-2 py-1 flex items-center text-xs mt-1 mb-1">
                UPCOMING
              </p>
            </div>
            <div className="relative w-full h-40">
              <Image
                src={marketPlace1}
                alt="Picture of the author"
                layout="fill"
                objectFit="cover"
              />
            </div>
            <div className="flex justify-between items-end mt-2">
              <div className="text-gray-500">
                <h3 className="text-lg">Tournament Name</h3>
                <h5 className="text-sm">30 teams participated</h5>
                <p className="py-1">Start in: 00:45:05</p>
              </div>
            </div>
          </div>

          <div className="soloTournamentIndivitualCard text-white montestratFont text-sm p-2 overflow-hidden">
            <div className="flex justify-end items-center">
              <p className="rounded-full h-6 text-black uppercase bg-sky-500 px-2 py-1 flex items-center text-xs mt-1 mb-1">
                UPCOMING
              </p>
            </div>
            <div className="relative w-full h-40">
              <Image
                src={marketPlace1}
                alt="Picture of the author"
                layout="fill"
                objectFit="cover"
              />
            </div>
            <div className="flex justify-between items-end mt-2">
              <div className="text-gray-500">
                <h3 className="text-lg">Tournament Name</h3>
                <h5 className="text-sm">30 teams participated</h5>
                <p className="py-1">Start in: 00:45:05</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative top-16 ">
        <Modal isOpen={TournamentModel} onClose={closeAuthModel}>
          <ModalOverlay />
          <ModalContent>
            <div className="flex justify-center relative -top-[1.34rem]">
              <div className="flex flex items-center">
                <Image src={modalTop} alt="" quality={100} />
              </div>
            </div>

            <div className="flex w-full justify-end cursor-pointer relative -top-5">
              <Image
                src={closeBtn}
                alt=""
                quality={100}
                onClick={closeAuthModel}
              />
            </div>
            <ModalBody>
              <div className="flex justify-center">
                <div>
                  <p className="text-[#EBEBEB] montestratFont text-center uppercase text-lg md:text-2xl whitespace-nowrap tracking-[0.065em]">
                    CREATE TOURNAMENT
                  </p>
                  <div className="flex justify-center">
                    <p className="purpleDividerModal"></p>
                  </div>
                  <br />
                  <div className=" text-white w-[82%] mx-auto">
                    <div className="flex justify-center items-center w-[full]">
                      <p className="  text-lg tracking-[0.17em]">Name</p>
                      <input
                        type="text"
                        className="md:w-[full] w-[full] bg-transparent mx-2 border-1 outline-none placeholder-[#4E4E4E]  border-b-2 pb-2"
                        placeholder="Boogyman"
                        value=""
                        // onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        //   setUserName(e.target.value)
                        // }
                      />
                    </div>
                    <br />
                    <div className="flex justify-center items-start w-[full]">
                      <p className="  text-base tracking-[0.17em]">MobNo</p>
                      <input
                        type="text"
                        className="md:w-[full] w-[full] bg-transparent border-1 mx-2 outline-none placeholder-[#4E4E4E]  border-b-2 "
                        placeholder="+91 9898989898"
                        value=""
                        // onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        //   setTag(e.target.value)
                        // }
                      />
                    </div>
                    <br />
                    <div className="flex justify-center w-[full]">
                      <p className="  text-lg tracking-[0.17em]">Email</p>
                      <input
                        type="text"
                        className="md:w-[full] w-[full] bg-transparent border-1 mx-2 placeholder-[#4E4E4E]  border-b-2 pb-2"
                        placeholder="abcdefgh@gmail.com"
                        value=""
                        // onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        //   setTag(e.target.value)
                        // }
                      />
                    </div>
                  </div>

                  <br />
                  <br />
                  <div className="flex justify-center">
                    <button className="dashBoardHeroBtn text-white h-10" onClick={handleSubmit}>
                      CONTACT US
                    </button>
                  </div>
                  <br />
                </div>
              </div>
            </ModalBody>
          </ModalContent>
        </Modal>
      </div>

      {/* extra */}

      <div className=".soloTournamentHold flex flex-wrap justify-between mx-auto w80percent mb-6 md:mb-2 invisible">
        <div className="soloTournamentIndivitualCard text-white montestratFont text-sm p-2 overflow-hidden">
          <div className="flex justify-between items-center">
            <div className="logoContainer">
              <Image
                src=""
                alt="Picture of the author"
                height={100}
                width={100}
                className="w-10 h-10 object-cover"
              ></Image>
            </div>
            <p className="rounded-full h-6 text-black uppercase bg-sky-500 p-2 flex items-center text-xs mt-1 mb-1">
              UPCOMING
            </p>
          </div>
          <div className="imageContainer flex justify-center items-center">
            <Image
              src=""
              alt="Picture of the author"
              className="bg-white object-cover"
            ></Image>
          </div>
          <div className="flex justify-between items-end mt-2">
            <div className="text-gray-500">
              <h3 className="text-lg">Tournament Name</h3>
              <h5 className="text-sm">30 teams participated</h5>
              <p className="py-1">Start in: 00:45:05</p>
            </div>

            <button className="text-white w-22 h-7 montestratFont text-xs md:text-base lg:w-[6rem] lg:h-6 dashBoardHeroBtn mb-2">
              JOIN
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TournamentIndex;
