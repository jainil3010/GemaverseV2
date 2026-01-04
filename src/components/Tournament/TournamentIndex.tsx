import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Modal, ModalOverlay, ModalContent, ModalBody } from "@chakra-ui/react";
import { Trophy, Plus, Bell, Calendar, Users, Filter, X, Globe, Lock } from "lucide-react";
import closeBtn from "../../assets/tipsModalCross.svg";
import modalTop from "../../assets/modalTop.svg";
import marketPlace1 from "../../assets/TournamentCover.webp";
import { useRouter } from "next/router";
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
  const userId = useSelector((state: AppState) => state.auth.userId);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("");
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
        name: created?.name || "New Tournament",
        teamsParticipated: 0,
        startTime: created?.startDate || "TBA",
        imageUrl: created?.imageUrl || "/path/to/marketPlace1.jpg",
        status: "UpComing",
        visibility: created?.visibility || "Public",
      },
      ...prev,
    ]);
  };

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
  };

  return (
    <>
      <ToastContainer position="top-right" autoClose={5000} theme="dark" />

      <div className="relative min-h-screen text-white px-4 md:px-8 lg:px-12 py-6">
        {/* Background Effects */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="orb-purple top-20 left-10 opacity-30" />
          <div className="orb-cyan bottom-40 right-20 opacity-25" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold gradient-text mb-2">Tournaments</h1>
              <p className="text-gray-400">Compete with the best and win amazing prizes</p>
            </div>
            <button
              className="btn-modern-primary flex items-center gap-2"
              onClick={openAuthModel}
            >
              <Plus className="w-4 h-4" />
              Create Tournament
            </button>
          </div>

          {/* Filter Section */}
          <div className="glass-card p-4 mb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-purple-400" />
                <span className="text-gray-400 text-sm uppercase tracking-wider">Browse Tournaments</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-gray-400">
                  <Filter className="w-4 h-4" />
                  <span className="text-sm">Filter:</span>
                </div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="bg-white/5 border border-purple-500/30 rounded-lg px-4 py-2 text-white text-sm focus:border-cyan-400 focus:outline-none transition-colors cursor-pointer"
                >
                  <option value="" className="bg-gray-900">All Categories</option>
                  <option value="UpComing" className="bg-gray-900">Upcoming</option>
                  <option value="OnGoing" className="bg-gray-900">Ongoing</option>
                </select>
              </div>
            </div>
          </div>

          {/* Tournament Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTournaments.map((tournament) => (
              <div
                key={tournament.id}
                className="glass-card overflow-hidden group hover:border-purple-500/50 transition-all duration-300"
              >
                {/* Status Badges */}
                <div className="flex items-center justify-end gap-2 p-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    tournament.status === "OnGoing" 
                      ? "bg-green-500/20 text-green-400 border border-green-500/30" 
                      : "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                  }`}>
                    {tournament.status}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${
                    tournament.visibility === "Private" 
                      ? "bg-gray-500/20 text-gray-400 border border-gray-500/30" 
                      : "bg-purple-500/20 text-purple-400 border border-purple-500/30"
                  }`}>
                    {tournament.visibility === "Private" ? <Lock className="w-3 h-3" /> : <Globe className="w-3 h-3" />}
                    {tournament.visibility === "Private" ? "Private" : "Open"}
                  </span>
                </div>

                {/* Tournament Image */}
                <div className="relative w-full h-44 overflow-hidden">
                  <Image
                    src={marketPlace1}
                    alt={`Banner of ${tournament.name}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>

                {/* Tournament Info */}
                <div className="p-4">
                  <h3 className="text-xl font-bold text-white mb-2">{tournament.name}</h3>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{tournament.teamsParticipated} teams</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>Starts in: {tournament.startTime}</span>
                    </div>
                  </div>

                  <button
                    className="btn-modern-secondary w-full flex items-center justify-center gap-2"
                    onClick={handleNotify}
                  >
                    <Bell className="w-4 h-4" />
                    Notify Me
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredTournaments.length === 0 && (
            <div className="glass-card p-12 text-center">
              <Trophy className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No Tournaments Found</h3>
              <p className="text-gray-400">Check back later for upcoming tournaments</p>
            </div>
          )}
        </div>

        {/* Create Tournament Modal */}
        <Modal isOpen={TournamentModel} onClose={closeAuthModel}>
          <ModalOverlay className="!bg-black/70 backdrop-blur-sm" />
          <ModalContent className="!bg-transparent !shadow-none !max-w-2xl">
            <div className="glass-card p-6 mx-4">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold gradient-text">Create Tournament</h2>
                </div>
                <button
                  onClick={closeAuthModel}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <ModalBody className="!p-0">
                <TournamentCreateForm onClose={closeAuthModel} onCreated={handleCreated} />
              </ModalBody>
            </div>
          </ModalContent>
        </Modal>
      </div>
    </>
  );
};

export default TournamentIndex;
