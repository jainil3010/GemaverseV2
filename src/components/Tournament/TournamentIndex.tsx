import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Modal, ModalOverlay, ModalContent, ModalBody } from "@chakra-ui/react";
import closeBtn from "../../assets/tipsModalCross.svg";
import modalTop from "../../assets/modalTop.svg";
import marketPlace1 from "../../assets/TournamentCover.webp";
import { useRouter } from "next/router";
import { GoCheckCircleFill } from "react-icons/go";
import { AppState } from "@/utils/store";
import { useSelector } from "react-redux";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface UserData {
  premium: boolean;
}

const TournamentIndex = () => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
  const userId = useSelector((state: AppState) => state.auth.userId);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [TournamentModel, settournamentModel] = useState(false);

  useEffect(() => {
    const fetchUserData = async () => {
      const response = await fetch(`${API_BASE_URL}/user/getuserdata?uid=${userId}`);
      setUserData(await response.json());
    };
    fetchUserData();
  }, [API_BASE_URL, userId]);

  const handleSubmit = (e: any) => {
    e.preventDefault();
    settournamentModel(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const tournaments = [
    {
      id: 1,
      name: "Coming Soon",
      teamsParticipated: 0,
      startTime: "Few Days",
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
    if (!userData?.premium) {
      toast.error("You need to be a premium user to create a tournament");
      return;
    }
    settournamentModel(true);
  };

  const closeAuthModel = () => {
    settournamentModel(false);
  };

  const router = useRouter();

  const handleCardClick = () => {
    router.push("/dashboard/TournamentComp");
  };

  const handleNotify = async () => {
    const response = await fetch(
      `${API_BASE_URL}/user/notifyme?uid=${userId}`,
      { method: "PUT" }
    );
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    toast.success("We will notify you when the tournament starts");
  }
  return (
    <>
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
      />      <div className="">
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
        // onClick={handleCardClick}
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
                  <div className="flex justify-end items-center">
                    <button className="dashBoardHeroBtn text-white h-10" onClick={handleNotify}>
                      Notify Me
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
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
                          value={name}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            setName(e.target.value)
                          }
                        />
                      </div>
                      <br />
                      <div className="flex justify-center items-start w-[full]">
                        <p className="  text-base tracking-[0.17em]">MobNo</p>
                        <input
                          type="text"
                          className="md:w-[full] w-[full] bg-transparent border-1 mx-2 outline-none placeholder-[#4E4E4E]  border-b-2 "
                          placeholder="+91 9898989898"
                          value={phone}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            setPhone(e.target.value)
                          }
                        />
                      </div>
                      <br />
                      <div className="flex justify-center w-[full]">
                        <p className="  text-lg tracking-[0.17em]">Email</p>
                        <input
                          type="text"
                          className="md:w-[full] w-[full] bg-transparent border-1 mx-2 placeholder-[#4E4E4E]  border-b-2 pb-2"
                          placeholder="abcdefgh@gmail.com"
                          value={email}
                          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                            setEmail(e.target.value)
                          }
                        />
                      </div>
                    </div>

                    <br />
                    <br />
                    <div className="flex justify-center">
                      <button
                        className="dashBoardHeroBtn text-white h-10"
                        onClick={handleSubmit}
                      >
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
      </div>
    </>
  );
};

export default TournamentIndex;
