import dynamic from "next/dynamic";
import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { logEvent } from "firebase/analytics";
import { analytics } from "../utils/firebase";
import { getCurrentUser } from "@/lib/api";

const HomepageNavbar = dynamic(() => import("@/components/homePage/HomepageNavbar"));
const RefinedLandingPage = dynamic(() => import("@/components/homePage/RefinedLandingPage"));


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
    if (!loading && user && user.authenticated) {
      router.replace("/dashboard");
    }
  }, [loading, user, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0F1419] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#FF4655]"></div>
          <div className="text-[#FF4655] font-mono text-sm animate-pulse">Loading ClutchPass...</div>
        </div>
      </div>
    );
  }

  if (user && user.authenticated) {
    return null;
  }

  return (
    <div className="relative min-h-screen bg-[#0F1419] overflow-x-hidden">
      <Head>
        <title>ClutchPass - The Battle Pass That Makes You Better</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="ClutchPass - Built by Global Esports, VCT Pacific. The ultimate AI-powered gaming companion. Get real-time coaching, comprehensive analytics, and earn real rewards for your victories in Valorant and more."
        />
        <meta
          name="keywords"
          content="gaming coaching, ai coaching, valorant analytics, gaming rewards, ClutchPass, esports training, Global Esports, VCT Pacific"
        />
        <meta name="author" content="ClutchPass Team" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.clutchpass.in/" />
        <meta property="og:title" content="ClutchPass - The Battle Pass That Makes You Better" />
        <meta property="og:description" content="Built by Global Esports, VCT Pacific. The ultimate AI-powered gaming companion. Get real-time coaching and earn real rewards." />
        <meta property="og:image" content="https://www.clutchpass.in/og-image.jpg" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://www.clutchpass.in/" />
        <meta property="twitter:title" content="ClutchPass - The Battle Pass That Makes You Better" />
        <meta property="twitter:description" content="Built by Global Esports, VCT Pacific. The ultimate AI-powered gaming companion. Get real-time coaching and earn real rewards." />
        <meta property="twitter:image" content="https://www.clutchpass.in/twitter-image.jpg" />

        <link rel="canonical" href="https://www.clutchpass.in/" />
      </Head>

      <div className="relative z-50 absolute top-0 left-0 w-full">
        <HomepageNavbar />
      </div>

      <main className="relative z-0">
        <RefinedLandingPage />
      </main>


    </div>
  );
}
