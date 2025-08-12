import React, { useEffect, useState } from "react";
import SettingsIndex from "@/components/settings/SettingsIndex";
import useAuth from "../../hooks/useAuth";
import { logEvent } from "firebase/analytics";
import { analytics } from "@/utils/firebase";

interface UserData {
  userId: string;
  name: string;
  phone: string;
  email: string;
  premium: boolean;
}

const Settings = () => {
  const [user, setUser] = useState<UserData | null>(null)
  const isAuthenticated = useAuth();
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_IS_PRODUCTION === "true" && analytics) {
      logEvent(analytics, "page_view", { page_title: "Setting Page" });
    }
  }, []);
  if (!isAuthenticated) {
    return <>Loading...</>;
  }
  return <SettingsIndex user={user} setUser={setUser} />;
};

export default Settings;
