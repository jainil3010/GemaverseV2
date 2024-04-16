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
      <Head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4461655815801545"
          crossOrigin="anonymous"
        ></script>
        <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
      </Head>
      <div>
        <ins
          className="adsbygoogle"
          style={{ display: "block" }}
          data-ad-client="ca-pub-4461655815801545"
          data-ad-slot="8286677728"
          data-ad-format="auto"
          data-full-width-responsive="true"
        ></ins>
        <DashboardIndex />
      </div>
    </>
  );
};

export default IndexPage;
