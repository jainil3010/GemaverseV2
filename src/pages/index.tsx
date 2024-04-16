import Image from "next/image";
import HomeIndex from "../components/homePage/HomeIndex";
import HomepageNavbar from "@/components/homePage/HomepageNavbar";
import Line from "../assets/homePageLine.svg";
import HomePageMiddle1 from "@/components/homePage/HomePageMiddle1";
import HomePageMiddle2 from "@/components/homePage/HomePageMiddle2";
import HomePageMiddle3 from "@/components/homePage/HomePageMiddle3";
import HomeFooter from "@/components/homePage/HomeFooter";
import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import mixpanel from "mixpanel-browser";
import { logEvent } from "firebase/analytics";
import { analytics } from "../utils/firebase";

export default function Home() {
  mixpanel.init("037e447a24122ec727741a448f0a24a6", {
    debug: true,
    track_pageview: true,
    persistence: "localStorage",
  });

  // useEffect(() => {
  //   if (analytics) {
  //     logEvent(analytics, "page_view", { page_title: "Landing Page" });
  //   }
  // }, []);

  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  useEffect(() => {
    mixpanel.track("landing Page", {
      "landing Page": "View",
    });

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
        mixpanel.identify(data);
        setUser(data);
        setLoading(false);
      })
      .catch((error) => {
        setLoading(false);
        console.error("Error fetching user data:", error);
      });
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (user) {
    router.push("dashboard");
  } else {
    return (
      <div>
        <Head>
          <title>Gemaverse</title>
          <meta
            name="viewport"
            content="width=device-width, initial-scale=1"
          ></meta>
          <meta
            name="google-adsense-account"
            content="ca-pub-4461655815801545"
          ></meta>
          <meta
            name="description"
            content="Gemaverse - Level up your gaming skills and health. Take on our Gamer’s Health challenge revolution and earn rewards for your victories on our platform "
          />
          <meta
            name="keywords"
            content="gaming community, valorant, gaming rewards, gaming challenges jainil patel gemaverse gemaverse founder gemaverse ceo"
          />
          <meta
            name="author"
            content="jainil patel gemaverse gemaverse founder gemaverse ceo"
          />
          <meta name="robots" content="index, follow" />
          <link rel="canonical" href="https://www.gemaverse.in/" />
        </Head>
        <HomepageNavbar />

        <div className="flex justify-center heroNavbarHold">
          <div className="relative ">
            <Image
              src={Line}
              alt="line"
              quality={100}
              className="mx-auto lg:block hidden"
            />
          </div>

          <div className="flex flex-col">
            <HomeIndex />

            <HomePageMiddle1 />

            <HomePageMiddle2 />

            <HomePageMiddle3 />

            <HomeFooter />
          </div>
        </div>
      </div>
    );
  }
}
