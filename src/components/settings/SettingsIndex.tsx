import React, { useState, useEffect, useRef, useCallback } from "react";
import { User, Mail, Phone, Globe, Edit3, Save, X, Crown, Gamepad2, Link2, MessageSquare } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { apiFetch } from "@/lib/api";

// Assets
import flag from "../../assets/flagSettings.png";
import discord from "../../assets/discorLoginDashboard.svg";
import riotId from "../../assets/riotDashboardLogin.svg";

// Types
import { AppState } from "@/utils/store";

interface UserData {
  userId: string;
  name: string;
  email: string;
  phone: string;
  valorant_name?: string;
  clash_of_royal_name?: string;
  brawl_stars_name?: string;
  premium: boolean;
  bio?: string;
}

interface SettingsIndexProps {
  user: UserData | null;
  setUser: React.Dispatch<React.SetStateAction<UserData | null>>;
}

const SettingsIndex: React.FC<SettingsIndexProps> = ({ user, setUser }) => {
  const userId = useSelector((state: AppState) => state.auth.userId);

  // State
  const [userName, setUserName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isEditingUserName, setIsEditingUserName] = useState(false);
  const [isEditingPhoneNumber, setIsEditingPhoneNumber] = useState(false);
  const [userBio, setUserBio] = useState("");
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Refs
  const userNameInputRef = useRef<HTMLInputElement>(null);
  const phoneNumberInputRef = useRef<HTMLInputElement>(null);
  const bioInputRef = useRef<HTMLTextAreaElement>(null);

  // API Calls
  const fetchUserData = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await apiFetch<UserData>(`/user/getuserdata?uid=${userId}`);
      setUser(data);
      setUserName(data.name);
      setPhoneNumber(data.phone);
      setUserBio(data.bio || "");
    } catch (error) {
      toast.error("Failed to load user data");
      console.error("Error fetching user data:", error);
    } finally {
      setIsLoading(false);
    }
  }, [userId, setUser]);

  const handleSave = useCallback(async () => {
    try {
      setIsLoading(true);
      const updatedUser = await apiFetch<UserData>(
        `/user/updateuser?uid=${userId}&name=${encodeURIComponent(userName)}&phone=${encodeURIComponent(phoneNumber)}&bio=${encodeURIComponent(userBio)}`,
        { method: "PUT" }
      );
      setUser(updatedUser);
      toast.success("Profile updated successfully");
      setIsEditingUserName(false);
      setIsEditingPhoneNumber(false);
      setIsEditingBio(false);
    } catch (error) {
      toast.error("Failed to update profile");
      console.error("Error updating user data:", error);
    } finally {
      setIsLoading(false);
    }
  }, [userId, userName, phoneNumber, userBio, setUser]);

  const handleManageSubscription = useCallback(async () => {
    if (!user?.premium) {
      toast.error("This feature is only available for premium users");
      return;
    }

    try {
      setIsLoading(true);
      await apiFetch(`/payment/cancel-subscription?uid=${userId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      toast.success("Your subscription has been successfully canceled");
    } catch (error) {
      toast.error("Failed to cancel subscription");
      console.error("Error canceling subscription:", error);
    } finally {
      setIsLoading(false);
    }
  }, [user?.premium, userId]);

  useEffect(() => {
    fetchUserData();
  }, [fetchUserData]);

  // Event Handlers
  const handleEditUserNameClick = () => {
    setIsEditingUserName(true);
    setTimeout(() => userNameInputRef.current?.focus(), 0);
  };

  const handleEditPhoneNumberClick = () => {
    setIsEditingPhoneNumber(true);
    setTimeout(() => phoneNumberInputRef.current?.focus(), 0);
  };

  const handleEditBioClick = () => {
    setIsEditingBio(true);
    setTimeout(() => bioInputRef.current?.focus(), 0);
  };

  if (isLoading && !user) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen text-white px-4 md:px-8 lg:px-12 py-6">
      <ToastContainer position="top-right" autoClose={5000} theme="dark" />

      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="orb-purple top-20 left-10 opacity-30" />
        <div className="orb-cyan bottom-40 right-20 opacity-25" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold gradient-text mb-2">Settings</h1>
          <p className="text-gray-400">Manage your account and preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column - Personal Details */}
          <div className="space-y-6">
            {/* My Details Section */}
            <div className="glass-card p-6">
              <div className="flex items-center gap-2 mb-6">
                <User className="w-5 h-5 text-cyan-400" />
                <h2 className="text-gray-400 text-sm font-medium uppercase tracking-wider">My Details</h2>
              </div>

              <div className="space-y-6">
                {/* Display Name */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-gray-400 text-sm uppercase tracking-wider">Display Name</label>
                    <button onClick={handleEditUserNameClick} className="text-cyan-400 hover:text-cyan-300 transition-colors">
                      <Edit3 className="w-4 h-4" />
                    </button>
                  </div>
                  {isEditingUserName ? (
                    <input
                      type="text"
                      ref={userNameInputRef}
                      className="w-full bg-white/5 border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                    />
                  ) : (
                    <div className="w-full glass-card-subtle px-4 py-3 text-white">{userName}</div>
                  )}
                </div>

                {/* Email */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Mail className="w-4 h-4 text-gray-500" />
                    <label className="text-gray-400 text-sm uppercase tracking-wider">Email</label>
                  </div>
                  <div className="w-full glass-card-subtle px-4 py-3 text-gray-400">{user?.email}</div>
                </div>

                {/* Country */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Globe className="w-4 h-4 text-gray-500" />
                    <label className="text-gray-400 text-sm uppercase tracking-wider">Country</label>
                  </div>
                  <Image src={flag} alt="Country flag" quality={100} className="w-20" />
                </div>

                {/* Phone */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-500" />
                      <label className="text-gray-400 text-sm uppercase tracking-wider">Phone</label>
                    </div>
                    <button onClick={handleEditPhoneNumberClick} className="text-cyan-400 hover:text-cyan-300 transition-colors">
                      <Edit3 className="w-4 h-4" />
                    </button>
                  </div>
                  {isEditingPhoneNumber ? (
                    <input
                      type="tel"
                      ref={phoneNumberInputRef}
                      className="w-full bg-white/5 border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:border-cyan-400 focus:outline-none transition-colors"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="+91 8989898989"
                    />
                  ) : (
                    <div className="w-full glass-card-subtle px-4 py-3 text-white">{phoneNumber || "Not set"}</div>
                  )}
                </div>

                {/* Bio */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-gray-500" />
                      <label className="text-gray-400 text-sm uppercase tracking-wider">Bio</label>
                    </div>
                    <button onClick={handleEditBioClick} className="text-cyan-400 hover:text-cyan-300 transition-colors">
                      <Edit3 className="w-4 h-4" />
                    </button>
                  </div>
                  {isEditingBio ? (
                    <textarea
                      ref={bioInputRef}
                      rows={4}
                      maxLength={280}
                      className="w-full bg-white/5 border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:border-cyan-400 focus:outline-none transition-colors resize-none"
                      value={userBio}
                      onChange={(e) => setUserBio(e.target.value)}
                      placeholder="Tell others about your playstyle, favorite games, and goals..."
                    />
                  ) : (
                    <div className="w-full glass-card-subtle px-4 py-3 text-gray-300 min-h-[80px]">
                      {userBio || "No bio yet"}
                    </div>
                  )}
                </div>
              </div>

              {/* Save Button */}
              <div className="flex justify-center mt-6">
                <button
                  className="btn-modern-primary flex items-center gap-2"
                  onClick={handleSave}
                  disabled={isLoading}
                >
                  <Save className="w-4 h-4" />
                  {isLoading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </div>

            {/* Subscription Section */}
            <div className="glass-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <Crown className="w-5 h-5 text-yellow-400" />
                <h2 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Subscription</h2>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white text-lg font-semibold flex items-center gap-2">
                    {user?.premium ? (
                      <>
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        Premium Active
                      </>
                    ) : (
                      <>
                        <span className="w-2 h-2 rounded-full bg-gray-500"></span>
                        Free Plan
                      </>
                    )}
                  </p>
                  <p className="text-gray-400 text-sm mt-1">
                    {user?.premium
                      ? "Enjoy +50 monthly tokens, premium challenges, and more."
                      : "Unlock badges, AI analysis, monthly tokens, and priority support."}
                  </p>
                </div>
                {!user?.premium ? (
                  <Link href="/dashboard/Premium" className="btn-modern-primary">
                    Upgrade
                  </Link>
                ) : (
                  <button
                    className="btn-modern-secondary text-red-400 border-red-500/30 hover:bg-red-500/10"
                    onClick={handleManageSubscription}
                    disabled={isLoading}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Connections */}
          <div className="space-y-6">
            {/* Social Links */}
            <div className="glass-card p-6">
              <div className="flex items-center gap-2 mb-6">
                <Link2 className="w-5 h-5 text-purple-400" />
                <h2 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Social Links</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-gray-400 text-sm uppercase tracking-wider mb-3">Discord</p>
                  <Link
                    href="https://discord.gg/Jzed6pEmYz"
                    target="_blank"
                    className="glass-card-subtle flex items-center justify-between p-4 hover:border-purple-500/50 transition-colors group"
                  >
                    <span className="text-white group-hover:text-purple-300 transition-colors">Connect to Discord</span>
                    <Image src={discord} alt="Discord" quality={100} className="w-8 h-8" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Game Accounts */}
            <div className="glass-card p-6">
              <div className="flex items-center gap-2 mb-6">
                <Gamepad2 className="w-5 h-5 text-cyan-400" />
                <h2 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Game Accounts</h2>
              </div>

              <div className="space-y-4">
                {/* Riot */}
                <div>
                  <p className="text-gray-400 text-sm uppercase tracking-wider mb-3">Riot Games</p>
                  <div className={`glass-card-subtle flex items-center justify-between p-4 ${user?.valorant_name ? "border-green-500/30" : ""}`}>
                    <span className="text-white">
                      {user?.valorant_name ? (
                        <span className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-green-500"></span>
                          Connected: {user.valorant_name}
                        </span>
                      ) : (
                        "Connect with Riot"
                      )}
                    </span>
                    <Image src={riotId} alt="Riot" quality={100} className="w-8 h-8" />
                  </div>
                </div>

                {/* Clash of Royale */}
                <div>
                  <p className="text-gray-400 text-sm uppercase tracking-wider mb-3">Clash Royale</p>
                  <div className={`glass-card-subtle flex items-center justify-between p-4 ${user?.clash_of_royal_name ? "border-green-500/30" : ""}`}>
                    <span className="text-white">
                      {user?.clash_of_royal_name ? (
                        <span className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-green-500"></span>
                          Connected: {user.clash_of_royal_name}
                        </span>
                      ) : (
                        "Connect with Clash Royale"
                      )}
                    </span>
                    <div className="w-8 h-8 rounded bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center text-white font-bold text-xs">CR</div>
                  </div>
                </div>

                {/* Brawl Stars */}
                <div>
                  <p className="text-gray-400 text-sm uppercase tracking-wider mb-3">Brawl Stars</p>
                  <div className={`glass-card-subtle flex items-center justify-between p-4 ${user?.brawl_stars_name ? "border-green-500/30" : ""}`}>
                    <span className="text-white">
                      {user?.brawl_stars_name ? (
                        <span className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-green-500"></span>
                          Connected: {user.brawl_stars_name}
                        </span>
                      ) : (
                        "Connect with Brawl Stars"
                      )}
                    </span>
                    <div className="w-8 h-8 rounded bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center text-white font-bold text-xs">BS</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsIndex;
