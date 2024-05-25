import React, { useState } from "react";
import Image from "next/image";
import { Modal, ModalOverlay, ModalContent, ModalBody } from "@chakra-ui/react";
import closeBtn from "../../assets/tipsModalCross.svg";
import modalTop from "../../assets/modalTop.svg";
import marketPlace1 from "../../assets/TournamentCover.webp";
import { useRouter } from "next/router";
import { GoCheckCircleFill } from "react-icons/go";
import agentHeroStats2 from "../../assets/agentHeroStats2.png";

const TournamentIndex = () => {
  const [showToast, setShowToast] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [TournamentModel, settournamentModel] = useState(false);

  const handleSubmit = (e: any) => {
    e.preventDefault();
    settournamentModel(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const [step, setStep] = useState(1);

  const nextStep = () => {
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const tournaments = [
    {
      id: 1,
      name: "Coming Soon",
      teamsParticipated: 0,
      startTime: "00:00:00",
      imageUrl: "/path/to/marketPlace1.jpg",
      status: "UpComing",
    },
    // Add more tournaments as needed...
  ];

  const filteredTournaments = tournaments.filter((tournament) => {
    if (!selectedCategory) return true;
    return tournament.status === selectedCategory;
  });

  const openAuthModel = () => {
    settournamentModel(true);
  };

  const closeAuthModel = () => {
    settournamentModel(false);
  };

  const router = useRouter();

  const handleCardClick = () => {
    router.push("/dashboard/TournamentComp");
  };

  return (
    <div className="">
      {showToast && (
        <div className="fixed top-13 right-4 bg-green-500 text-white p-4 rounded-lg shadow-lg z-50 flex">
          <GoCheckCircleFill className="mr-2 text-2xl" />
          Form submitted successfully!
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
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border p-1 rounded bg-black text-white"
          >
            <option value="">All Categories</option>
            <option value="UpComing">UpComing</option>
            <option value="OnGoing">OnGoing</option>
          </select>
        </div>
      </div>
      <div className="dashboardDividerLine w80percent mt-3 mb-7 hidden md:block"></div>

      {/* Card section */}
      <div
        className="w-5/5 w80percent mx-auto md:mb-2"
        onClick={handleCardClick}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {filteredTournaments.map((tournament) => (
            <div
              key={tournament.id}
              className="soloTournamentIndivitualCard text-white montestratFont text-sm p-2 overflow-hidden"
            >
              <div className="flex justify-end items-center">
                <p className="rounded-full h-6 text-black uppercase bg-sky-500 px-2 py-1 flex items-center text-xs mt-1 mb-1">
                  {tournament.status}
                </p>
              </div>
              <div className="relative w-full h-40">
                <Image
                  src={marketPlace1}
                  alt={`Banner of ${tournament.name}`}
                  layout="fill"
                  objectFit="cover"
                />
              </div>
              <div className="flex justify-between items-end mt-2">
                <div className="text-gray-500">
                  <h3 className="text-lg">{tournament.name}</h3>
                  <h5 className="text-sm">
                    {tournament.teamsParticipated} teams participated
                  </h5>
                  <p className="py-1">Start in: {tournament.startTime}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

         {/* card */}
      {/* <div className=".soloTournamentHold flex justify-center p-2 invisible">
        <div className="soloTournamentIndivitualCard text-white montestratFont text-sm p-2 overflow-hidden">
          <div className="flex justify-between items-center">
            <div className="logoContainer">
              <Image
                src={agentHeroStats2}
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
              src={agentHeroStats2}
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
        </div> */}
      </div>

      {/* modal */}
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
              <p className="text-[#EBEBEB] montestratFont text-center uppercase text-lg md:text-2xl whitespace-nowrap tracking-[0.065em]">
                Create Tournament
              </p>
              <div className="flex justify-center">
                <p className="purpleDividerModal mx-8"></p>
              </div>
              <div className=" text-white rounded-lg p-6 w-full">
                <div className="flex justify-center items-center mb-6">
                  <div className="flex items-center">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-6 h-6 flex items-center justify-center rounded-full ${
                          step >= 1
                            ? "bg-blue-500 text-white"
                            : "bg-gray-500 text-gray-500"
                        }`}
                      >
                        {step > 1 ? (
                          <GoCheckCircleFill className="text-white" />
                        ) : null}
                      </div>
                      <span
                        className={`mt-2 tracking-[0.17em] ${
                          step >= 1 ? "text-white" : "text-gray-500"
                        }`}
                      >
                        General
                      </span>
                    </div>
                    <div
                      className={`w-24 h-1 mb-8 ${
                        step >= 2 ? "bg-blue-500" : "bg-gray-500"
                      }`}
                    ></div>
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-6 h-6 flex items-center justify-center rounded-full ${
                          step >= 2
                            ? "bg-blue-500 text-white"
                            : "bg-gray-500 text-gray-500"
                        }`}
                      >
                        {step > 2 ? (
                          <GoCheckCircleFill className="text-white" />
                        ) : null}
                      </div>
                      <span
                        className={`mt-2 tracking-[0.17em] ${
                          step >= 2 ? "text-white" : "text-gray-500"
                        }`}
                      >
                        Teams
                      </span>
                    </div>
                    <div
                      className={`w-24 h-1 mb-8 ${
                        step >= 3 ? "bg-blue-500" : "bg-gray-500"
                      }`}
                    ></div>
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-6 h-6 flex items-center justify-center rounded-full ${
                          step >= 3
                            ? "bg-blue-500 text-white"
                            : "bg-gray-500 text-gray-500"
                        }`}
                      >
                        {step > 3 ? (
                          <GoCheckCircleFill className="text-white" />
                        ) : null}
                      </div>
                      <span
                        className={`mt-2 tracking-[0.17em] ${
                          step >= 3 ? "text-white" : "text-gray-500"
                        }`}
                      >
                        Date
                      </span>
                    </div>
                  </div>
                </div>
                {step === 1 && (
                  <div className="text-white rounded-lg w-full">
                  <h3 className="font-semibold text-lg tracking-[0.17em]">General</h3>
                  <p className="text-gray-400 mb-4 text-lg tracking-[0.17em]">
                    Basic information about your tournament.
                  </p>
                
                  <div className="text-white w-full mx-auto">
                    <div className="flex justify-between w-full">
                      <p className="text-lg tracking-[0.17em]">Name:</p>
                      <input
                        type="text"
                        className="md:w-full block w-full mx-2 bg-transparent border-0 placeholder-[#4E4E4E] border-b-2 pb-2"
                        placeholder="GEMAVERSE"
                        value=""
                      />
                    </div>
                  </div>
                    <div className="mt-4 flex justify-between">
                      <button
                        className="bg-blue-500 px-4 py-2 rounded-lg ml-auto"
                        onClick={nextStep}
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
                {step === 2 && (
                  <div className="text-white rounded-lg  w-full">
                    <h3 className="font-semibold mb-2 text-lg tracking-[0.17em]">
                      Players per team
                    </h3>
                    <p className="text-gray-400 mb-4 text-lg tracking-[0.17em]">
                      Choose how many players can be in each team.
                    </p>
                    <form>
                      <div className="mb-4">
                        <label className="flex items-center  p-4 rounded-lg mb-2 cursor-pointer">
                          <input
                            type="radio"
                            name="players"
                            value="4v4"
                            className="form-radio text-blue-500 h-4 w-4 mr-3"
                          />
                          <span>4v4</span>
                        </label>
                        <label className="flex items-center  p-4 rounded-lg cursor-pointer">
                          <input
                            type="radio"
                            name="players"
                            value="5v5"
                            className="form-radio text-blue-500 h-4 w-4 mr-3"
                          />
                          <span>5v5</span>
                        </label>
                      </div>
                    </form>
                    <div className="mt-4 flex justify-between">
                      <button
                        className="bg-gray-600 px-4 py-2 rounded-lg"
                        onClick={prevStep}
                      >
                        Back
                      </button>
                      <button
                        className="bg-blue-500 px-4 py-2 rounded-lg"
                        onClick={nextStep}
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
                {step === 3 && (
                  <div className="text-white rounded-lg w-full ">
                    <h3 className="font-semibold mb-2 text-lg tracking-[0.17em]">
                      Date and time
                    </h3>
                    <p className="text-gray-400 mb-4 text-lg tracking-[0.17em]">
                      Pick a date and time for your tournament.
                    </p>
                    <input
                      type="datetime-local"
                      className="w-full text-white font-sans bg-transparent border-0 placeholder-[#4E4E4E] border-b-2 pb-2 focus:outline-none focus:border-blue-500"
                    />
                    <div className="mt-4 flex justify-between">
                      <button
                        className="bg-gray-600 px-4 py-2 rounded-lg"
                        onClick={prevStep}
                      >
                        Back
                      </button>
                      <button className="bg-blue-500 px-4 py-2 rounded-lg">
                        Submit
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </ModalBody>
          </ModalContent>
        </Modal>
      </div>
    </div>
  );
};

export default TournamentIndex;
