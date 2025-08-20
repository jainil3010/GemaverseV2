import dynamic from "next/dynamic";
import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect, useState, useCallback } from "react";
import { logEvent } from "firebase/analytics";
import { analytics } from "../utils/firebase";
import { getCurrentUser } from "@/lib/api";

const HomepageNavbar = dynamic(() => import("@/components/homePage/HomepageNavbar"));
const HomeIndex = dynamic(() => import("@/components/homePage/HomeIndex"));
const HomePageMiddle1 = dynamic(() => import("@/components/homePage/HomePageMiddle1"));
const HomePageMiddle2 = dynamic(() => import("@/components/homePage/HomePageMiddle2"));
const HomePageMiddle3 = dynamic(() => import("@/components/homePage/HomePageMiddle3"));
const HomePageMiddle4 = dynamic(() => import("@/components/homePage/HomePageMiddle4"));
const HomePageMiddle5 = dynamic(() => import("@/components/homePage/HomepageMiddle5"));
const HomeFooter = dynamic(() => import("@/components/homePage/HomeFooter"));

/*Diya */
export default function Home() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_IS_PRODUCTION === "true" && analytics) {
      logEvent(analytics, "page_view", { page_title: "Landing Page" });
    }
  }, []);

  const router = useRouter();
  const [user, setUser] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      const currentUser = await getCurrentUser();
      if (!isMounted) return;
      setUser(currentUser);
      setLoading(false);
    })();
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!loading && user) {
      router.replace("/dashboard");
    }
  }, [loading, user, router]);

  if (loading) {
    return <div aria-busy="true">Loading...</div>;
  }

  if (user) {
    return null;
  }

  return (
    <div>
      <Head>
        <title>Gemaverse - Enhance Your Gaming Skills & Earn Rewards</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="Gemaverse - Take on Gamer's Health Challenges, level up your gaming skills, and earn rewards for your victories on our innovative platform."
        />
        <meta
          name="keywords"
          content="gaming community, valorant, health challenges, gaming rewards, Gemaverse"
        />
        <meta name="author" content="jainil patel gemaverse gemaverse founder gemaverse ceo" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Gemaverse - Enhance Your Gaming Skills & Earn Rewards" />
        <meta
          property="og:description"
          content="Take on Gamer's Health Challenges, level up your gaming skills, and earn rewards for your victories on our platform."
        />
        <meta property="og:url" content="https://www.gemaverse.in/" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Gemaverse - Enhance Your Gaming Skills & Earn Rewards" />
        <meta
          name="twitter:description"
          content="Take on Gamer's Health Challenges, level up your gaming skills, and earn rewards for your victories on our platform."
        />
        <link rel="canonical" href="https://www.gemaverse.in/" />
      </Head>
      <HomepageNavbar />
      <div className="flex justify-center">
        <div className="flex flex-col">
          <HomeIndex />
          <HomePageMiddle1 />
          <HomePageMiddle2 />
          <HomePageMiddle3 />
          <HomePageMiddle4 />
          {/* <HomePageMiddle6 /> */}
          <HomePageMiddle5 />
          <HomeFooter />
        </div>
      </div>
    </div>
  );
}
