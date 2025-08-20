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
import { apiFetchVoid, apiFetch } from "@/lib/api";
import TournamentCreateForm from "@/components/Tournament/TournamentCreateForm";

interface UserData {
  premium: boolean;
}

const TournamentIndex = () => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
  const userId = useSelector((state: AppState) => state.auth.userId);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [TournamentModel, settournamentModel] = useState(false);
  const [tournamentList, setTournamentList] = useState<any[]>([
    {
      id: 1,
      name: "Coming Soon",
      teamsParticipated: 0,
      startTime: "Few Days",
      imageUrl: "/path/to/marketPlace1.jpg",
      status: "UpComing",
      visibility: "Public",
    },
  ]);

  useEffect(() => {
    const fetchUserData = async () => {
      const data = await apiFetch<UserData>(`/user/getuserdata?uid=${userId}`);
      setUserData(data);
    };
    fetchUserData();
  }, [userId]);

  const handleCreated = (created: any) => {
    setTournamentList((prev) => [
      {
        id: created?._id || Math.random(),
        name: created?.name || name || "New Tournament",
        teamsParticipated: 0,
        startTime: created?.startDate || "TBA",
        imageUrl: created?.imageUrl || "/path/to/marketPlace1.jpg",
        status: "UpComing",
        visibility: created?.visibility || "Public",
      },
      ...prev,
    ]);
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
  ];

  const filteredTournaments = tournamentList.filter((tournament) => {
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
    await apiFetchVoid(`/user/notifyme?uid=${userId}`, { method: "PUT" });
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
      />
      <div className="h-full">
        <div className="flex justify-end flex-wrap mx-auto w80percent  ">

          <button
            className="text-white w-22 h-7 montestratFont text-xs md:text-base lg:w-[15rem] lg:h-8 dashBoardHeroBtn mb-2"
            onClick={openAuthModel}
          >
            CREATE TOURNAMENT
          </button>
        </div>
        <div className="-left-[1.5rem] relative top-4">
          <div className="flex flex-wrap justify-between mx-auto w80percent ">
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
          </div >
          <div className="dashboardDividerLine w80percent mt-3 hidden md:block"></div>

          {/* Card section */}
          <div
            className="w-[100%] md:w-[80%] mx-auto md:mb-2 mt-4"
          // onClick={handleCardClick}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {filteredTournaments.map((tournament) => (
                <div
                  key={tournament.id}
                  className="soloTournamentIndivitualCard text-white montestratFont text-sm p-2 overflow-hidden"
                >
                  <div className="flex justify-end items-center">
                    <div className="flex items-center gap-2">
                      <p className="rounded-full h-6 text-black uppercase bg-sky-500 px-2 py-1 flex items-center text-xs mt-1 mb-1">
                        {tournament.status}
                      </p>
                      <p className="rounded-full h-6 text-white uppercase bg-gray-700 px-2 py-1 flex items-center text-xs mt-1 mb-1">
                        {tournament.visibility === "Private" ? "Private" : "Open"}
                      </p>
                    </div>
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
                <TournamentCreateForm onClose={closeAuthModel} onCreated={handleCreated} />
              </ModalBody>
            </ModalContent>
          </Modal>
        </div>
      </div >
    </>
  );
};

export default TournamentIndex;