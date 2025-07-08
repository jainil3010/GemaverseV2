import HomeIndex from "../components/homePage/HomeIndex";
import HomepageNavbar from "@/components/homePage/HomepageNavbar";
import HomePageMiddle1 from "@/components/homePage/HomePageMiddle1";
import HomePageMiddle2 from "@/components/homePage/HomePageMiddle2";
import HomePageMiddle3 from "@/components/homePage/HomePageMiddle3";
import HomePageMiddle4 from "@/components/homePage/HomePageMiddle4";
import HomePageMiddle6 from "@/components/homePage/HomePageMiddle6";
import HomePageMiddle5 from "@/components/homePage/HomepageMiddle5";
import HomeFooter from "@/components/homePage/HomeFooter";
import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { logEvent } from "firebase/analytics";
import { analytics } from "../utils/firebase";
/*Diya */
export default function Home() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_IS_PRODUCTION === "true" && analytics) {
      logEvent(analytics, "page_view", { page_title: "Landing Page" });
    }
  }, []);

  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  useEffect(() => {
    fetch(`${API_BASE_URL}/auth/get-user`, {
      method: "GET",
      credentials: "include",
    })
      .then((response) => {
        if (response.ok) {
          return response.json();
        }
        throw new Error("Not authenticated");
      })
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch((error) => {
        setLoading(false);
        console.error("Error fetching user data:", error);
      });
  }, [API_BASE_URL]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (user) {
    router.push("dashboard");
  } else {
    return (
      <div>
        <Head>
          <title>Gemaverse - Enhance Your Gaming Skills & Earn Rewards</title>
          <meta
            name="viewport"
            content="width=device-width, initial-scale=1"
          ></meta>
          <meta
            name="description"
            content="Gemaverse - Take on Gamer's Health Challenges, level up your gaming skills, and earn rewards for your victories on our innovative platform."
          />
          <meta
            name="keywords"
            content="gaming community, valorant, health challenges, gaming rewards, Gemaverse"
          />
          <meta
            name="author"
            content="jainil patel gemaverse gemaverse founder gemaverse ceo"
          />
          <meta name="robots" content="index, follow" />
          <meta
            property="og:title"
            content="Gemaverse - Enhance Your Gaming Skills & Earn Rewards"
          />
          <meta
            property="og:description"
            content="Take on Gamer's Health Challenges, level up your gaming skills, and earn rewards for your victories on our platform."
          />
          <meta property="og:url" content="https://www.gemaverse.in/" />
          <meta property="og:type" content="website" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta
            name="twitter:title"
            content="Gemaverse - Enhance Your Gaming Skills & Earn Rewards"
          />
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
}
