import React, { useState, useEffect, useRef, useCallback } from "react";
import { HiPencil } from "react-icons/hi";
import Image from "next/image";
import Link from "next/link";
import { useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { apiFetch } from "@/lib/api";
import { MdWorkspacePremium } from "react-icons/md";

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

interface SubscriptionData {
  status: string;
}

interface SettingsIndexProps {
  user: UserData | null;
  setUser: React.Dispatch<React.SetStateAction<UserData | null>>;
}

const SettingsIndex: React.FC<SettingsIndexProps> = ({ user, setUser }) => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
  const userId = useSelector((state: AppState) => state.auth.userId);

  // State
  const [userName, setUserName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isEditingUserName, setIsEditingUserName] = useState(false);
  const [isEditingPhoneNumber, setIsEditingPhoneNumber] = useState(false);
  const [userBio, setUserBio] = useState("");
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [subscriptionData, setSubscriptionData] = useState<SubscriptionData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [themePreference, setThemePreference] = useState<"system" | "dark" | "light">("system");
  const [privacyShowStats, setPrivacyShowStats] = useState<boolean>(true);
  const [notificationsEmail, setNotificationsEmail] = useState<boolean>(true);
  const [profileBanner, setProfileBanner] = useState<string>("default");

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
      // Load saved prefs from API if available (fallback to localStorage)
      try {
        const prefs = (await apiFetch<any>(`/user/get-preferences?uid=${userId}`)) || {};
        if (prefs.theme) setThemePreference(prefs.theme);
        if (typeof prefs.showStats === "boolean") setPrivacyShowStats(prefs.showStats);
        if (typeof prefs.notificationsEmail === "boolean") setNotificationsEmail(prefs.notificationsEmail);
        if (typeof prefs.profileBanner === "string") setProfileBanner(prefs.profileBanner);
      } catch (_) {
        const ls = typeof window !== "undefined" ? window.localStorage : undefined;
        if (ls) {
          setThemePreference((ls.getItem("pref_theme") as any) || "system");
          setPrivacyShowStats(ls.getItem("pref_show_stats") !== "false");
          setNotificationsEmail(ls.getItem("pref_email_notif") !== "false");
          setProfileBanner(ls.getItem("pref_profile_banner") || "default");
        }
      }
    } catch (error) {
      toast.error("Failed to load user data");
      // eslint-disable-next-line no-console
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
      // eslint-disable-next-line no-console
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
      // eslint-disable-next-line no-console
      console.error("Error canceling subscription:", error);
    } finally {
      setIsLoading(false);
    }
  }, [user?.premium, userId]);

  const savePreferences = useCallback(async () => {
    try {
      setIsLoading(true);
      await apiFetch(`/user/set-preferences?uid=${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          theme: themePreference,
          showStats: privacyShowStats,
          notificationsEmail,
          profileBanner,
        }),
      });
      if (typeof window !== "undefined") {
        localStorage.setItem("pref_theme", themePreference);
        localStorage.setItem("pref_show_stats", String(privacyShowStats));
        localStorage.setItem("pref_email_notif", String(notificationsEmail));
        localStorage.setItem("pref_profile_banner", profileBanner);
      }
      toast.success("Preferences saved");
    } catch (error) {
      toast.error("Failed to save preferences");
      // eslint-disable-next-line no-console
      console.error("Error saving preferences:", error);
    } finally {
      setIsLoading(false);
    }
  }, [userId, themePreference, privacyShowStats, notificationsEmail, profileBanner]);

  // Effects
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

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-white"></div>
      </div>
    );
  }

  return (
    <div className="text-white relative -left-[1rem]">
      <ToastContainer position="top-right" autoClose={5000} />

      {/* Modal */}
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

      {/* Main Content */}
      <div className="flex items-start md:ml-4 lg:ml-0 relative top-24 gap-20 md:gap-0 md:top-0 flex-wrap justify-evenly">
        {/* Left Column - User Details */}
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
            <p className=" text-lg tracking-[0.17em]">{user?.email}</p>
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
          <div className="flex flex-col gap-4">
            <div className="flex justify-between w-[60%]">
              <p className=" uppercase text-lg tracking-[0.17em]">Bio</p>
              <HiPencil
                className="text-2xl text-white cursor-pointer"
                onClick={handleEditBioClick}
              />
            </div>
            {isEditingBio ? (
              <textarea
                ref={bioInputRef}
                rows={4}
                maxLength={280}
                className="md:w-[60%] w-[85%] bg-transparent border border-gray-700 rounded p-2 outline-none placeholder-[#4E4E4E]"
                value={userBio}
                onChange={(e) => setUserBio(e.target.value)}
                placeholder="Tell others about your playstyle, favorite games, and goals..."
              />
            ) : (
              <p className="md:w-[60%] w-[85%] pb-2 border-b-2 min-h-[2rem] text-gray-300">
                {userBio || "No bio yet"}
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
          <br />
          <div className=". md:gap-16 gap-4 w-full ">
            <button
              className={`blueButton w-50 ${!user?.premium ? 'opacity-50 cursor-not-allowed' : ''}`}
              onClick={handleManageSubscription}
              disabled={!user?.premium}
              title={!user?.premium ? "Available only for premium users" : "Cancel Subscription"}
            >
              Cancel Subscription
            </button>
          </div>
          {/* Premium Overview */}
          <div className="mt-6 bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
            <div className="flex items-center justify-between">
              <div>
                <p className="uppercase text-sm text-gray-400">Subscription</p>
                <p className="text-white text-lg font-semibold flex items-center gap-2">
                  {user?.premium ? (
                    <>
                      <MdWorkspacePremium className="text-yellow-400" /> Premium Active
                    </>
                  ) : (
                    "Free Plan"
                  )}
                </p>
              </div>
              {!user?.premium ? (
                <Link href="/dashboard/Premium" className="dashBoardRedBtn text-white px-3 py-2 uppercase">Upgrade</Link>
              ) : null}
            </div>
            {user?.premium ? (
              <p className="text-xs text-gray-400 mt-2">Enjoy +50 monthly tokens, premium challenges, marketplace discounts, and more.</p>
            ) : (
              <p className="text-xs text-gray-400 mt-2">Unlock badges, AI analysis, monthly tokens, and priority support.</p>
            )}
          </div>
        </div>

        {/* Right Column - Social Links */}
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
            {user?.valorant_name === undefined ? (
              <p>Connect with Riot</p>
            ) : (
              <p>Connected with {user?.valorant_name} </p>
            )}
            <Image src={riotId} alt="" quality={100} />
          </div>
          <br />

          <div className="settingsHorizontalDivider mb-5"></div>
          <p className="text-xl text-white mb-3 uppercase tracking-[0.17em]">
            Clash of Royal
          </p>
          <div className="flex cursor-pointer w-[90%] items-center settingsSocialsButton mb-2 mr-2 md:mr-0">
            {user?.clash_of_royal_name === undefined ? (
              <p>Connect with Clash of Royal</p>
            ) : (
              <p>Connected with {user?.clash_of_royal_name} </p>
            )}

            {/* <Image src={riotId} alt="" quality={100} /> */}
          </div>
          <br />
          <div className="settingsHorizontalDivider mb-5"></div>
          <p className="text-xl text-white mb-3 uppercase tracking-[0.17em]">
            Brawl Star
          </p>
          <div className="flex cursor-pointer w-[90%] items-center settingsSocialsButton mb-2 mr-2 md:mr-0">
            {user?.brawl_stars_name === undefined ? (
              <p>Connect with Brawl Star</p>
            ) : (
              <p>Connected with {user?.brawl_stars_name} </p>
            )}
            {/* <Image src={riotId} alt="" quality={100} /> */}
          </div>
          <br />
          {/* Preferences */}
          <div className="settingsHorizontalDivider mb-5"></div>
          <p className=" uppercase text-xl mb-2 text-gray-400 tracking-[0.17em] font-bold">
            preferences
          </p>
          <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-800">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-400 mb-1">Theme</p>
                <select
                  className="bg-transparent border border-gray-700 rounded px-3 py-2 w-full"
                  value={themePreference}
                  onChange={(e) => setThemePreference(e.target.value as any)}
                >
                  <option className="bg-[#1A1A27]" value="system">System</option>
                  <option className="bg-[#1A1A27]" value="dark">Dark</option>
                  <option className="bg-[#1A1A27]" value="light">Light</option>
                </select>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Show my stats publicly</p>
                <label className="inline-flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={privacyShowStats} onChange={(e) => setPrivacyShowStats(e.target.checked)} />
                  <span>Allow others to view my profile stats</span>
                </label>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Email notifications</p>
                <label className="inline-flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={notificationsEmail} onChange={(e) => setNotificationsEmail(e.target.checked)} />
                  <span>Receive product updates and challenge alerts</span>
                </label>
              </div>
              {user?.premium && (
                <div>
                  <p className="text-sm text-gray-400 mb-1">Profile banner (Premium)</p>
                  <select
                    className="bg-transparent border border-yellow-600 rounded px-3 py-2 w-full"
                    value={profileBanner}
                    onChange={(e) => setProfileBanner(e.target.value)}
                  >
                    <option className="bg-[#1A1A27]" value="default">Default</option>
                    <option className="bg-[#1A1A27]" value="gold">Gold</option>
                    <option className="bg-[#1A1A27]" value="neon">Neon</option>
                    <option className="bg-[#1A1A27]" value="valorant">Valorant</option>
                  </select>
                </div>
              )}
            </div>
            <div className="mt-4">
              <button className="blueButton w-36" onClick={savePreferences}>Save prefs</button>
            </div>
          </div>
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
