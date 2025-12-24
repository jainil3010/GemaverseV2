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
      <div className="relative min-h-screen bg-[#080312] text-white overflow-hidden selection:bg-purple-500/30">
        {/* Dynamic Background */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-900/20 rounded-full blur-[120px] animate-pulse delay-1000" />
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
              <h1 className="font-bold text-5xl md:text-7xl mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-100 to-white">
                ABOUT GEMAVERSE
              </h1>
              <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto mb-6" />
              <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-sans">
                Built by gamers, for gamers. A platform born from passion and frustration.
              </p>
            </motion.div>

            {/* Solo Founder Section */}
            <motion.section variants={itemVariants} className="mb-20">
              <div className="bg-gradient-to-br from-purple-900/30 to-cyan-900/30 border-2 border-purple-500/30 rounded-3xl p-8 md:p-12 backdrop-blur-sm">
                <div className="flex flex-col md:flex-row items-center gap-8">
                  <div className="flex-shrink-0">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-500/30 to-cyan-500/30 flex items-center justify-center border-2 border-purple-400/50">
                      <User className="w-16 h-16 text-purple-300" />
                    </div>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <div className="inline-block px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm font-semibold mb-4">
                      SOLO FOUNDER
                    </div>
                    <h2 className="font-bold text-3xl md:text-4xl mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
                      I&apos;m the Solo Founder of Gemaverse
                    </h2>
                    <p className="text-gray-300 text-lg leading-relaxed mb-4 font-sans">
                      Hi, I&apos;m the solo founder behind Gemaverse. This entire platform—every line of code, 
                      every feature, every design decision—comes from one person&apos;s vision and determination. 
                      As a solo founder, I wear many hats: developer, designer, product manager, and most 
                      importantly, a gamer who understands your struggles firsthand.
                    </p>
                    <p className="text-gray-300 text-lg leading-relaxed font-sans">
                      Building Gemaverse solo means I can move fast, listen directly to the community, and 
                      make decisions that truly serve gamers—without the bureaucracy or compromises that come 
                      with larger teams. Every update, every feature, every improvement is driven by one simple 
                      question: <span className="text-cyan-400 font-semibold">&quot;Does this help gamers improve?&quot;</span> If the answer is yes, I build it.
                    </p>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Founder Story */}
            <motion.section variants={itemVariants} className="mb-20">
              <div className="bg-[#120b24] border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-sm">
                <div className="flex items-start gap-6 mb-6">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center flex-shrink-0">
                    <Gamepad2 className="w-8 h-8 text-purple-400" />
                  </div>
                  <div>
                    <h2 className="font-bold text-3xl md:text-4xl mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
                      The Story Behind Gemaverse
                    </h2>
                    <p className="text-gray-300 text-lg leading-relaxed mb-4 font-sans">
                      Like many of you, I&apos;m a passionate gamer who spent countless hours grinding ranked matches, 
                      watching tutorials, and analyzing pro gameplay. But no matter how hard I tried, I couldn&apos;t 
                      break through to the higher ranks. The frustration was real—I knew I had the dedication, 
                      but something was missing.
                    </p>
                    <p className="text-gray-300 text-lg leading-relaxed mb-4 font-sans">
                      As a developer, I realized that the tools available to improve weren&apos;t cutting it. Most 
                      platforms were either too complex, too expensive, or simply didn&apos;t understand what gamers 
                      actually needed. That&apos;s when the idea hit me: <span className="text-cyan-400 font-semibold">what if I built something 
                      by a gamer, for gamers?</span>
                    </p>
                    <p className="text-gray-300 text-lg leading-relaxed font-sans">
                      Gemaverse was born from that frustration and passion. As the solo founder, I&apos;ve built this 
                      entire platform from the ground up—every feature, every insight, every tool is designed with 
                      one goal: helping gamers like you and me finally break through those barriers and reach our potential. 
                      It&apos;s not just another analytics platform—it&apos;s a community-driven solution that understands the 
                      struggle because I&apos;ve lived it, and I&apos;m building it for us.
                    </p>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Mission Section */}
            <motion.section variants={itemVariants} className="mb-20">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-[#120b24] border border-white/10 rounded-3xl p-8 backdrop-blur-sm hover:border-purple-400 hover:bg-purple-500/5 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-6">
                    <Target className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="font-bold text-2xl mb-4 text-white">Our Mission</h3>
                  <p className="text-gray-400 leading-relaxed font-sans">
                    To democratize competitive gaming insights and make professional-level analytics accessible 
                    to every gamer, regardless of skill level or budget. We believe everyone deserves the tools 
                    to improve and compete at their best.
                  </p>
                </div>

                <div className="bg-[#120b24] border border-white/10 rounded-3xl p-8 backdrop-blur-sm hover:border-cyan-400 hover:bg-cyan-500/5 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-6">
                    <Sparkles className="w-6 h-6 text-cyan-400" />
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
              <h2 className="font-bold text-4xl md:text-5xl mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
                What Gemaverse Offers
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-[#120b24] border border-white/10 rounded-3xl p-6 backdrop-blur-sm hover:border-purple-400 hover:bg-purple-500/5 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all duration-300 cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-4">
                    <Brain className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="font-bold text-xl mb-3 text-white">AI-Powered Insights</h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-sans">
                    Get real-time analysis of your gameplay with AI that understands your game better than you think. 
                    Receive personalized tips, line-up guides, and strategy recommendations.
                  </p>
                </div>

                <div className="bg-[#120b24] border border-white/10 rounded-3xl p-6 backdrop-blur-sm hover:border-cyan-400 hover:bg-cyan-500/5 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all duration-300 cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-4">
                    <Trophy className="w-6 h-6 text-cyan-400" />
                  </div>
                  <h3 className="font-bold text-xl mb-3 text-white">Daily Challenges</h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-sans">
                    Engage with fresh challenges every 24 hours designed to push your skills and keep you motivated. 
                    Track your progress and compete with the community.
                  </p>
                </div>

                <div className="bg-[#120b24] border border-white/10 rounded-3xl p-6 backdrop-blur-sm hover:border-purple-400 hover:bg-purple-500/5 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all duration-300 cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-4">
                    <Users className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="font-bold text-xl mb-3 text-white">Community Challenges</h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-sans">
                    Connect with friends and gamers worldwide in thrilling competitions. Build your team, 
                    compete in tournaments, and climb the leaderboards together.
                  </p>
                </div>

                <div className="bg-[#120b24] border border-white/10 rounded-3xl p-6 backdrop-blur-sm hover:border-cyan-400 hover:bg-cyan-500/5 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all duration-300 cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-4">
                    <Zap className="w-6 h-6 text-cyan-400" />
                  </div>
                  <h3 className="font-bold text-xl mb-3 text-white">Advanced Analytics</h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-sans">
                    Dive deep into comprehensive stats tracking. Monitor your headshot percentage, ADR, win rates, 
                    and performance trends over time with detailed visualizations.
                  </p>
                </div>

                <div className="bg-[#120b24] border border-white/10 rounded-3xl p-6 backdrop-blur-sm hover:border-purple-400 hover:bg-purple-500/5 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all duration-300 cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-4">
                    <Code className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="font-bold text-xl mb-3 text-white">Tournament Management</h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-sans">
                    For organizations and communities: Our AI-powered tournament management system helps you 
                    organize, manage, and run team tournaments seamlessly for your fans and community.
                  </p>
                </div>

                <div className="bg-[#120b24] border border-white/10 rounded-3xl p-6 backdrop-blur-sm hover:border-cyan-400 hover:bg-cyan-500/5 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all duration-300 cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-4">
                    <Trophy className="w-6 h-6 text-cyan-400" />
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
              <div className="bg-gradient-to-br from-purple-900/20 to-cyan-900/20 border border-purple-500/30 rounded-3xl p-8 md:p-12 backdrop-blur-sm">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500/30 to-cyan-500/30 flex items-center justify-center flex-shrink-0">
                    <Brain className="w-8 h-8 text-purple-300" />
                  </div>
                  <div>
                    <h2 className="font-bold text-3xl md:text-4xl mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
                      AI-Powered Tournament Management for Organizations
                    </h2>
                    <p className="text-gray-300 text-lg leading-relaxed mb-6 font-sans">
                      Running tournaments shouldn&apos;t be complicated. Whether you&apos;re a gaming organization just 
                      starting out or an established community looking to scale, Gemaverse&apos;s AI-powered tournament 
                      management system makes it effortless to organize and run team tournaments for your fans.
                    </p>
                    <div className="space-y-4">
                      <div className="flex items-start gap-4">
                        <div className="w-2 h-2 rounded-full bg-cyan-400 mt-2 flex-shrink-0" />
                        <div>
                          <h4 className="text-white font-semibold mb-1">Automated Bracket Generation</h4>
                          <p className="text-gray-400 leading-relaxed font-sans">
                            Our AI analyzes team compositions, skill levels, and historical performance to create 
                            balanced brackets automatically. No more manual seeding or unfair matchups.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-2 h-2 rounded-full bg-purple-400 mt-2 flex-shrink-0" />
                        <div>
                          <h4 className="text-white font-semibold mb-1">Real-Time Scheduling & Notifications</h4>
                          <p className="text-gray-400 leading-relaxed font-sans">
                            Keep participants informed with automated scheduling, reminders, and updates. 
                            The system handles timezone conversions and sends notifications across multiple channels.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-2 h-2 rounded-full bg-cyan-400 mt-2 flex-shrink-0" />
                        <div>
                          <h4 className="text-white font-semibold mb-1">Performance Analytics & Insights</h4>
                          <p className="text-gray-400 leading-relaxed font-sans">
                            Get detailed analytics on tournament performance, team statistics, and player insights. 
                            Understand what makes teams successful and share these insights with your community.
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-2 h-2 rounded-full bg-purple-400 mt-2 flex-shrink-0" />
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
              <div className="bg-[#120b24] border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-sm">
                <h2 className="font-bold text-4xl md:text-5xl mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-100 to-white">
                  JOIN THE REVOLUTION
                </h2>
                <p className="text-gray-300 text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed font-sans">
                  Gemaverse isn&apos;t just a platform—it&apos;s a movement. A community of gamers who refuse to accept 
                  that improvement is out of reach. Whether you&apos;re grinding solo, competing with your team, 
                  or organizing tournaments for your community, we&apos;re here to help you level up.
                </p>
                <p className="text-cyan-400 text-xl font-semibold">
                  Built by a gamer. Built for gamers. Built for you.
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
