import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { setUserId } from "../../utils/authSlice";
import { checkAuthClientSide } from "@/utils/auth";
import DashboardIndex from "@/components/dashboard/DashboardIndex";
import useAuth from "@/hooks/useAuth";
import Head from "next/head";
import { logEvent } from "firebase/analytics";
import { analytics } from "@/utils/firebase";

const IndexPage = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const isAuthenticated = useAuth();
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_IS_PRODUCTION === "true" && analytics) {
      logEvent(analytics, "page_view", { page_title: "Dashboard Page" });
    }
  }, []);

  useEffect(() => {
    const fetchAuth = async () => {
      const { authenticated, userId } = await checkAuthClientSide();
      if (!authenticated) {
        router.push("/");
      } else {
        dispatch(setUserId(userId));
        setUser(userId);
      }
    };

    fetchAuth();
  }, [dispatch, router]);

  if (!isAuthenticated) {
    return <>Loading...</>; // Or a loading spinner
  }

  return <DashboardIndex user={user} />;
};

export default IndexPage;
