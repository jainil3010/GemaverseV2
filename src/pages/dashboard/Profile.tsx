import React, { useEffect } from "react";
import ProfileIndex from "@/components/profile/ProfileIndex";
import useAuth from "../../hooks/useAuth";
import { logEvent } from "firebase/analytics";
import { analytics } from "@/utils/firebase";

const Profile = () => {
  const isAuthenticated = useAuth();
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_IS_PRODUCTION === "true" && analytics) {
      logEvent(analytics, "page_view", { page_title: "Profile page" });
    }
  }, []);
  if (!isAuthenticated) {
    return <>Loading...</>;
  }

  return (
    <div className="text-white">
      <ProfileIndex />
    </div>
  );
};

export default Profile;
