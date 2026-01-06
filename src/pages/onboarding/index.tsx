import React, { useEffect } from "react";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { setUserId } from "../../utils/authSlice";
import { checkAuthClientSide } from "../../utils/auth";
import OnboardingFlow from "@/components/onboarding/OnboardingFlow";
import Head from "next/head";

const OnboardingPage = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchAuth = async () => {
      const { authenticated, userId } = await checkAuthClientSide();
      if (!authenticated) {
        router.push("/");
      } else {
        if (userId) {
          dispatch(setUserId(userId));
        }
      }
    };

    fetchAuth();
  }, [dispatch, router]);

  return (
    <>
      <Head>
        <title>Welcome to ClutchPass - Onboarding</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <OnboardingFlow />
    </>
  );
};

export default OnboardingPage;
