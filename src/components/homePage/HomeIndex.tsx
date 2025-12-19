import React, { useCallback, useEffect } from "react";
import Image from "next/image";
import phoenix from "../../assets/Phoenix_artwork.png";
import FadeImageSwap from "../utils/FadeImageSwap";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { redirectToGoogleAuth, handlePostLogin } from "@/utils/auth";

const HomeIndex = () => {
  useEffect(() => {
    // Check if this is a redirect after login
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('from') === 'login') {
      handlePostLogin();
    }
  }, []);

  const setCookie = useCallback((name: string, value: string, days: number) => {
    try {
      const expires = new Date(Date.now() + days * 864e5).toUTCString();
      document.cookie = `${name}=${value}; expires=${expires}; path=/`;
    } catch (error) {
      console.error('Error setting cookie:', error);
    }
  }, []);

  const handleLogin = useCallback(() => {
    try {
      // Handle referral code if present
      const urlParams = new URLSearchParams(window.location.search);
      const ref = urlParams.get("ref");
      if (ref) {
        setCookie("referralCode", ref, 1);
      }
      // Start the Google OAuth flow
      redirectToGoogleAuth();
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Failed to start login process. Please try again.");
    }
  }, [setCookie]);

  const handleAndroid = useCallback(() => {
    window.location.href = "https://play.google.com/store/apps/details?id=in.gemaverse.twa&hl=en";
  }, []);

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      
      {/* Hero Section with Modern Design */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Animated Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-blue-900/20 to-cyan-900/30 animate-gradient"></div>
        
        {/* Grid Pattern Overlay - Removed as it's now global */}
        
        {/* Animated Orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        <div className="container mx-auto px-6 md:px-12 lg:px-24 xl:px-32 relative z-10 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            
            {/* Left Column - Content */}
            <div className="text-center lg:text-left space-y-5 animate-fade-in-up">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                <span className="proxonFont text-white/90 text-xs tracking-wider">
                  AI-POWERED GAMING PLATFORM
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="AmericanCaptain text-white text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-white via-cyan-200 to-purple-200 bg-clip-text text-transparent">
                  GET AI COACHING
                </span>
                <br />
                <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent">
                  DOMINATE EVERY MATCH
                </span>
              </h1>

              {/* Subtitle */}
              <p className="proxonFont text-white/80 text-base md:text-lg lg:text-xl max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Transform your Valorant gameplay with AI-powered match analysis. Get personalized coaching, 
                compete in challenges, and redeem your GG coins for Valorant Points, gift cards, and exclusive rewards.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3 lg:justify-start">
                <button
                  onClick={handleLogin}
                  className="group relative px-6 py-3 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 rounded-lg font-bold text-white text-sm uppercase tracking-wider overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    START FREE ANALYSIS
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </button>

                <button
                  onClick={() => window.open('https://play.google.com/store/apps/details?id=in.gemaverse.twa', '_blank')}
                  className="flex items-center gap-2 px-5 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white hover:bg-white/20 transition-all duration-300"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 96 96">
                    <path fill="#EA4335" d="M46.884 45.762 10.337 84.18a.745.745 0 0 0 .006.023c1.121 4.171 4.967 7.243 9.534 7.243a9.918 9.918 0 0 0 5.008-1.346l.116-.069 41.138-23.509-19.255-20.76z" />
                    <path fill="#FBBC04" d="m83.858 39.22-.035-.023-17.76-10.198-20.009 17.635 20.079 19.883L83.8 56.422c3.097-1.657 5.2-4.89 5.2-8.618 0-3.705-2.074-6.921-5.142-8.584z" />
                    <path fill="#4285F4" d="M10.335 11.264A9.54 9.54 0 0 0 10 13.78v67.886c.036.974.115 1.715.337 2.514l37.804-37.434-37.806-35.482z" />
                    <path fill="#34A853" d="m47.154 47.723 18.915-18.73L24.978 5.398A9.962 9.962 0 0 0 19.877 4c-4.567 0-8.419 3.078-9.54 7.255l-.002 .01 36.819 36.458z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-[10px] opacity-80">GET IT ON</div>
                    <div className="text-xs font-semibold">Google Play</div>
                  </div>
                </button>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-6 pt-4">
                <div className="text-center lg:text-left">
                  <div className="text-2xl md:text-3xl font-bold text-white">100K+</div>
                  <div className="text-xs text-white/60 proxonFont">Matches Analyzed</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-2xl md:text-3xl font-bold text-white">50K+</div>
                  <div className="text-xs text-white/60 proxonFont">Active Gamers</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-2xl md:text-3xl font-bold text-white">₹5L+</div>
                  <div className="text-xs text-white/60 proxonFont">Rewards Redeemed</div>
                </div>
              </div>
            </div>

            {/* Right Column - Visual */}
            <div className="relative hidden lg:block">
              <div className="relative">
                <FadeImageSwap />
                <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute -top-10 -right-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
              </div>
            </div>

            {/* Mobile Image */}
            <div className="lg:hidden flex justify-center">
              <Image
                src={phoenix}
                alt="Gaming Character"
                quality={100}
                width={400}
                height={400}
                className="w-full max-w-md"
              />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1.5 h-1.5 bg-white/50 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>
    </>
  );
};

export default React.memo(HomeIndex);
