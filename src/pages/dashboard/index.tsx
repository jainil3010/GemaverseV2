import React, { useEffect } from "react";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { setUserId } from "../../utils/authSlice";
import { checkAuthClientSide } from "@/utils/auth";
import DashboardIndex from "@/components/dashboard/DashboardIndex";
import useAuth from "@/hooks/useAuth";
import Head from "next/head";

const IndexPage = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const isAuthenticated = useAuth();

  useEffect(() => {
    const fetchAuth = async () => {
      const { authenticated, userId } = await checkAuthClientSide();
      if (!authenticated) {
        router.push("/");
      } else {
        dispatch(setUserId(userId));
      }
    };

    fetchAuth();
  }, [dispatch, router]);

  if (!isAuthenticated) {
    return <>Loading...</>; // Or a loading spinner
  }

  return (
    <>
      <DashboardIndex />
    </>
  );
};

export default IndexPage;
