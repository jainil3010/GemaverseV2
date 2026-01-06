import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import RiotConnection from "./RiotConnection";
import WelcomeFlow from "./WelcomeFlow";
import BattlePassIntro from "./BattlePassIntro";
import FirstQuest from "./FirstQuest";
import { useSelector } from "react-redux";
import { AppState } from "@/utils/store";

type OnboardingStep = "riot" | "welcome" | "battlepass" | "quest";

const OnboardingFlow: React.FC = () => {
  const router = useRouter();
  const userId = useSelector((state: AppState) => state.auth.userId);
  const [currentStep, setCurrentStep] = useState<OnboardingStep>("riot");
  const [hasRiotAccount, setHasRiotAccount] = useState(false);

  useEffect(() => {
    // Check if user has completed onboarding
    const onboardingCompleted = localStorage.getItem("onboardingCompleted");
    if (onboardingCompleted === "true") {
      router.push("/dashboard");
      return;
    }

    // Check if this is a redirect from Riot OAuth callback
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("riot_connected") === "true") {
      setHasRiotAccount(true);
      setCurrentStep("welcome");
      return;
    }

    // Check if user has Riot account connected
    const checkRiotConnection = async () => {
      if (!userId) return;
      
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/riot/status?uid=${userId}`, {
          credentials: "include",
        });
        const data = await response.json();
        if (data.connected) {
          setHasRiotAccount(true);
          // Skip Riot connection step if already connected
          setCurrentStep("welcome");
        }
      } catch (error) {
        console.error("Error checking Riot connection:", error);
      }
    };
    checkRiotConnection();
  }, [router, userId]);

  const handleRiotConnect = () => {
    // TODO: Implement actual Riot OAuth flow
    setHasRiotAccount(true);
    setCurrentStep("welcome");
  };

  const handleRiotSkip = () => {
    // User skipped Riot connection
    setCurrentStep("welcome");
  };

  const handleWelcomeContinue = () => {
    setCurrentStep("battlepass");
  };

  const handleBattlePassContinue = () => {
    setCurrentStep("quest");
  };

  const handleQuestComplete = () => {
    localStorage.setItem("onboardingCompleted", "true");
    router.push("/dashboard");
  };

  if (!userId) {
    // Redirect to login if not authenticated
    router.push("/");
    return null;
  }

  return (
    <div className="min-h-screen bg-[#0F1419]">
      {currentStep === "riot" && (
        <RiotConnection onConnect={handleRiotConnect} onSkip={handleRiotSkip} />
      )}
      {currentStep === "welcome" && (
        <WelcomeFlow onContinue={handleWelcomeContinue} />
      )}
      {currentStep === "battlepass" && (
        <BattlePassIntro onContinue={handleBattlePassContinue} />
      )}
      {currentStep === "quest" && (
        <FirstQuest onComplete={handleQuestComplete} />
      )}
    </div>
  );
};

export default OnboardingFlow;
