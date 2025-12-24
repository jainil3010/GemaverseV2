import HomepageNavbar from "@/components/homePage/HomepageNavbar";
import React from "react";

const Contact: React.FC = () => {
  return (
    <>
      <HomepageNavbar />
      <div className="relative min-h-screen bg-[#080312] text-white overflow-hidden selection:bg-purple-500/30">
        {/* Dynamic Background */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-900/20 rounded-full blur-[120px] animate-pulse delay-1000" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>
        <div className="relative z-10 px-4 py-12 md:px-16 lg:px-32 xl:px-48">
          <div className="max-w-5xl mx-auto">
        <header className="flex items-center space-x-2">
          <h1 className="text-4xl md:text-5xl font-bold pb-2 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">Contact us</h1>
        </header>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mb-6" />
        <h3 className="text-gray-400 mt-2 font-semibold">
          Last updated on Apr 3rd 2024
        </h3>
        <main className="flex-grow">
          <section className="py-6">
            <div className="bg-[#120b24] border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
              <h2 className="text-2xl font-bold mb-6 text-white">
                You may contact us using the information below:
              </h2>
              <div className="space-y-4 text-gray-300 font-sans">
                <p className="mb-2">
                  <span className="text-purple-400 font-semibold">Merchant Legal entity name:</span> RESPAWNHUB PRIVATE LIMITED
                </p>
                <p className="mb-2">
                  <span className="text-purple-400 font-semibold">Registered Address:</span> SHIVNAGAR SOCIETY, Chikhli Navsari GUJARAT
                  396521
                </p>
                <p className="mb-2">
                  <span className="text-purple-400 font-semibold">Operational Address:</span> SHIVNAGAR SOCIETY, Chikhli Navsari GUJARAT
                  396521
                </p>
                <p className="mb-2">
                  <span className="text-purple-400 font-semibold">Phone No:</span> 9409631357
                </p>
                <p className="mb-2">
                  <span className="text-purple-400 font-semibold">E-Mail ID:</span> hello@gemaverse.in
                </p>
              </div>
            </div>
          </section>
        </main>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
