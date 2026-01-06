import { useState } from "react";
import Link from "next/link";
import HomepageNavbar from "@/components/homePage/HomepageNavbar";
import React from "react";
import { motion } from "framer-motion";
import { Gamepad2, Code, Users, Trophy, Brain, Zap, Target, Sparkles, User } from "lucide-react";

const About: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 50 }
    }
  };

  return (
    <>
      <HomepageNavbar />
      <div className="relative min-h-screen bg-[#0F1419] text-white overflow-hidden selection:bg-[#1E40AF]/30">
        {/* Dynamic Background */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#1E40AF]/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#FF4655]/20 rounded-full blur-[120px] animate-pulse delay-1000" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>

        {/* Main Content */}
        <div className="relative z-10 px-4 py-12 md:px-16 lg:px-32 xl:px-48">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-5xl mx-auto"
          >
            {/* Header */}
            <motion.div variants={itemVariants} className="text-center mb-16">
              <h1 className="font-bold text-5xl md:text-7xl mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-red-100 to-white">
                ABOUT CLUTCHPASS
              </h1>
              <div className="w-24 h-1 bg-gradient-to-r from-[#1E40AF] to-[#FF4655] mx-auto mb-6" />
              <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-sans">
                Built by gamers, for gamers. A platform born from passion and frustration.
              </p>
            </motion.div>

            {/* Solo Founder Section */}
            <motion.section variants={itemVariants} className="mb-20">
              <div className="bg-gradient-to-br from-[#1E40AF]/30 to-[#FF4655]/30 border-2 border-[#1E40AF]/30 rounded-3xl p-8 md:p-12 backdrop-blur-sm">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="flex-shrink-0">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#1E40AF]/30 to-[#FF4655]/30 flex items-center justify-center border-2 border-[#1E40AF]/50">
                      <User className="w-16 h-16 text-[#1E40AF]" />
                    </div>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <div className="inline-block px-4 py-2 rounded-full border border-[#1E40AF]/30 bg-[#1E40AF]/10 text-[#1E40AF] text-sm font-semibold mb-4">
                      BUILT BY GLOBAL ESPORTS
                    </div>
                    <h2 className="font-bold text-3xl md:text-4xl mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#1E40AF] to-[#FF4655]">
                      ClutchPass - The Battle Pass That Makes You Better
                    </h2>
                    <p className="text-gray-300 text-lg leading-relaxed mb-4 font-sans">
                      ClutchPass is built by Global Esports, VCT Pacific. This platform—every line of code, 
                      every feature, every design decision—comes from a team that understands competitive gaming 
                      at the highest level. We&apos;re not just developers; we&apos;re esports professionals, coaches, 
                      and gamers who know what it takes to improve.
                    </p>
                    <p className="text-gray-300 text-lg leading-relaxed font-sans">
                      Built by Global Esports means we bring professional-level insights and tools directly to you. 
                      Every update, every feature, every improvement is driven by one simple 
                      question: <span className="text-[#FF4655] font-semibold">&quot;Does this help gamers improve?&quot;</span> If the answer is yes, we build it.
                    </p>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Founder Story */}
            <motion.section variants={itemVariants} className="mb-20">
              <div className="bg-[#120b24] border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-sm">
                <div className="flex items-start gap-6 mb-6">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#1E40AF]/20 to-[#FF4655]/20 flex items-center justify-center flex-shrink-0">
                    <Gamepad2 className="w-8 h-8 text-[#1E40AF]" />
                  </div>
                  <div>
                    <h2 className="font-bold text-3xl md:text-4xl mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#1E40AF] to-[#FF4655]">
                      The Story Behind ClutchPass
                    </h2>
                    <p className="text-gray-300 text-lg leading-relaxed mb-4 font-sans">
                      Like many of you, we&apos;re passionate gamers who understand the grind. Countless hours in ranked matches, 
                      watching tutorials, analyzing pro gameplay. But no matter how hard you try, breaking through to higher 
                      ranks feels impossible. The frustration is real—you know you have the dedication, but something is missing.
                    </p>
                    <p className="text-gray-300 text-lg leading-relaxed mb-4 font-sans">
                      As Global Esports, VCT Pacific, we realized that the tools available to improve weren&apos;t cutting it. Most 
                      platforms were either too complex, too expensive, or simply didn&apos;t understand what competitive gamers 
                      actually needed. That&apos;s when the idea hit us: <span className="text-[#FF4655] font-semibold">what if we built something 
                      by pros, for gamers?</span>
                    </p>
                    <p className="text-gray-300 text-lg leading-relaxed font-sans">
                      ClutchPass was born from that understanding and passion. Built by Global Esports, we&apos;ve created this 
                      platform with professional-level insights—every feature, every insight, every tool is designed with 
                      one goal: helping gamers like you finally break through those barriers and reach their potential. 
                      It&apos;s not just another analytics platform—it&apos;s a battle pass that makes you better, built by people who 
                      understand competitive gaming at the highest level.
                    </p>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Mission Section */}
            <motion.section variants={itemVariants} className="mb-20">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-[#0F1419] border border-white/10 rounded-3xl p-8 backdrop-blur-sm hover:border-[#1E40AF] hover:bg-[#1E40AF]/5 hover:shadow-[0_0_20px_rgba(30,64,175,0.3)] transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-[#1E40AF]/20 flex items-center justify-center mb-6">
                    <Target className="w-6 h-6 text-[#1E40AF]" />
                  </div>
                  <h3 className="font-bold text-2xl mb-4 text-white">Our Mission</h3>
                  <p className="text-gray-400 leading-relaxed font-sans">
                    To democratize competitive gaming insights and make professional-level analytics accessible 
                    to every gamer, regardless of skill level or budget. We believe everyone deserves the tools 
                    to improve and compete at their best.
                  </p>
                </div>

                <div className="bg-[#0F1419] border border-white/10 rounded-3xl p-8 backdrop-blur-sm hover:border-[#FF4655] hover:bg-[#FF4655]/5 hover:shadow-[0_0_20px_rgba(255,70,85,0.3)] transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-[#FF4655]/20 flex items-center justify-center mb-6">
                    <Sparkles className="w-6 h-6 text-[#FF4655]" />
                  </div>
                  <h3 className="font-bold text-2xl mb-4 text-white">Our Vision</h3>
                  <p className="text-gray-400 leading-relaxed font-sans">
                    To become the go-to platform where gamers find not just data, but actionable insights that 
                    transform their gameplay. A place where the community drives innovation and every player 
                    can find their path to improvement.
                  </p>
                </div>
              </div>
            </motion.section>

            {/* What We Offer */}
            <motion.section variants={itemVariants} className="mb-20">
              <h2 className="font-bold text-4xl md:text-5xl mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-[#1E40AF] to-[#FF4655]">
                What ClutchPass Offers
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-[#0F1419] border border-white/10 rounded-3xl p-6 backdrop-blur-sm hover:border-[#1E40AF] hover:bg-[#1E40AF]/5 hover:shadow-[0_0_20px_rgba(30,64,175,0.3)] transition-all duration-300 cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-[#1E40AF]/20 flex items-center justify-center mb-4">
                    <Brain className="w-6 h-6 text-[#1E40AF]" />
                  </div>
                  <h3 className="font-bold text-xl mb-3 text-white">AI-Powered Insights</h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-sans">
                    Get real-time analysis of your gameplay with AI that understands your game better than you think. 
                    Receive personalized tips, line-up guides, and strategy recommendations.
                  </p>
                </div>

                <div className="bg-[#0F1419] border border-white/10 rounded-3xl p-6 backdrop-blur-sm hover:border-[#FF4655] hover:bg-[#FF4655]/5 hover:shadow-[0_0_20px_rgba(255,70,85,0.3)] transition-all duration-300 cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-[#FF4655]/20 flex items-center justify-center mb-4">
                    <Trophy className="w-6 h-6 text-[#FF4655]" />
                  </div>
                  <h3 className="font-bold text-xl mb-3 text-white">Daily Challenges</h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-sans">
                    Engage with fresh challenges every 24 hours designed to push your skills and keep you motivated. 
                    Track your progress and compete with the community.
                  </p>
                </div>

                <div className="bg-[#0F1419] border border-white/10 rounded-3xl p-6 backdrop-blur-sm hover:border-[#1E40AF] hover:bg-[#1E40AF]/5 hover:shadow-[0_0_20px_rgba(30,64,175,0.3)] transition-all duration-300 cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-[#1E40AF]/20 flex items-center justify-center mb-4">
                    <Users className="w-6 h-6 text-[#1E40AF]" />
                  </div>
                  <h3 className="font-bold text-xl mb-3 text-white">Community Challenges</h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-sans">
                    Connect with friends and gamers worldwide in thrilling competitions. Build your team, 
                    compete in tournaments, and climb the leaderboards together.
                  </p>
                </div>

                <div className="bg-[#0F1419] border border-white/10 rounded-3xl p-6 backdrop-blur-sm hover:border-[#FF4655] hover:bg-[#FF4655]/5 hover:shadow-[0_0_20px_rgba(255,70,85,0.3)] transition-all duration-300 cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-[#FF4655]/20 flex items-center justify-center mb-4">
                    <Zap className="w-6 h-6 text-[#FF4655]" />
                  </div>
                  <h3 className="font-bold text-xl mb-3 text-white">Advanced Analytics</h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-sans">
                    Dive deep into comprehensive stats tracking. Monitor your headshot percentage, ADR, win rates, 
                    and performance trends over time with detailed visualizations.
                  </p>
                </div>

                <div className="bg-[#0F1419] border border-white/10 rounded-3xl p-6 backdrop-blur-sm hover:border-[#1E40AF] hover:bg-[#1E40AF]/5 hover:shadow-[0_0_20px_rgba(30,64,175,0.3)] transition-all duration-300 cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-[#1E40AF]/20 flex items-center justify-center mb-4">
                    <Code className="w-6 h-6 text-[#1E40AF]" />
                  </div>
                  <h3 className="font-bold text-xl mb-3 text-white">Tournament Management</h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-sans">
                    For organizations and communities: Our AI-powered tournament management system helps you 
                    organize, manage, and run team tournaments seamlessly for your fans and community.
                  </p>
                </div>

                <div className="bg-[#0F1419] border border-white/10 rounded-3xl p-6 backdrop-blur-sm hover:border-[#FFD700] hover:bg-[#FFD700]/5 hover:shadow-[0_0_20px_rgba(255,215,0,0.3)] transition-all duration-300 cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-[#FFD700]/20 flex items-center justify-center mb-4">
                    <Trophy className="w-6 h-6 text-[#FFD700]" />
                  </div>
                  <h3 className="font-bold text-xl mb-3 text-white">Rewards & Marketplace</h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-sans">
                    Earn tokens from challenges and redeem them for gaming accessories, in-game items, 
                    and exclusive rewards. Your dedication pays off.
                  </p>
                </div>
              </div>
            </motion.section>

            {/* AI Tournament Management Section */}
            <motion.section variants={itemVariants} className="mb-20">
              <div className="bg-gradient-to-br from-[#1E40AF]/20 to-[#FF4655]/20 border border-[#1E40AF]/30 rounded-3xl p-8 md:p-12 backdrop-blur-sm">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#1E40AF]/30 to-[#FF4655]/30 flex items-center justify-center flex-shrink-0">
                    <Brain className="w-8 h-8 text-[#1E40AF]" />
                  </div>
                  <div>
                    <h2 className="font-bold text-3xl md:text-4xl mb-6 bg-clip-text text-transparent bg-gradient-to-r from-[#1E40AF] to-[#FF4655]">
                      AI-Powered Tournament Management for Organizations
                    </h2>
                    <p className="text-gray-300 text-lg leading-relaxed mb-6 font-sans">
                      Running tournaments shouldn&apos;t be complicated. Whether you&apos;re a gaming organization just 
                      starting out or an established community looking to scale, ClutchPass&apos;s AI-powered tournament 
                      management system makes it effortless to organize and run team tournaments for your fans.
                    </p>
                    <div className="space-y-4">
                      <div className="flex items-start gap-4">
                        <div className="w-2 h-2 rounded-full bg-[#FF4655] mt-2 flex-shrink-0" />
                        <div>
                          <h4 className="text-white font-semibold mb-1">Automated Bracket Generation</h4>
                          <p className="text-gray-400 leading-relaxed font-sans">
                            Our AI analyzes team compositions, skill levels, and historical performance to create 
                            balanced brackets automatically. No more manual seeding or unfair matchups.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-2 h-2 rounded-full bg-[#1E40AF] mt-2 flex-shrink-0" />
                        <div>
                          <h4 className="text-white font-semibold mb-1">Real-Time Scheduling & Notifications</h4>
                          <p className="text-gray-400 leading-relaxed font-sans">
                            Keep participants informed with automated scheduling, reminders, and updates. 
                            The system handles timezone conversions and sends notifications across multiple channels.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-2 h-2 rounded-full bg-[#FF4655] mt-2 flex-shrink-0" />
                        <div>
                          <h4 className="text-white font-semibold mb-1">Performance Analytics & Insights</h4>
                          <p className="text-gray-400 leading-relaxed font-sans">
                            Get detailed analytics on tournament performance, team statistics, and player insights. 
                            Understand what makes teams successful and share these insights with your community.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-2 h-2 rounded-full bg-[#1E40AF] mt-2 flex-shrink-0" />
                        <div>
                          <h4 className="text-white font-semibold mb-1">Scalable for Any Size</h4>
                          <p className="text-gray-400 leading-relaxed font-sans">
                            Whether you&apos;re organizing a small community tournament with 8 teams or a large-scale 
                            event with hundreds of participants, our system scales seamlessly. Perfect for organizations 
                            just getting started who want to grow their competitive scene.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Closing CTA */}
            <motion.section variants={itemVariants} className="text-center mb-12">
              <div className="bg-[#0F1419] border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-sm">
                <h2 className="font-bold text-4xl md:text-5xl mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-red-100 to-white">
                  JOIN CLUTCHPASS
                </h2>
                <p className="text-gray-300 text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed font-sans">
                  ClutchPass isn&apos;t just a platform—it&apos;s the battle pass that makes you better. A community of gamers 
                  who refuse to accept that improvement is out of reach. Whether you&apos;re grinding solo, competing with your team, 
                  or organizing tournaments for your community, we&apos;re here to help you level up.
                </p>
                <p className="text-[#FF4655] text-xl font-semibold">
                  Built by Global Esports, VCT Pacific. Built for gamers. Built for you.
                </p>
              </div>
            </motion.section>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default About;
