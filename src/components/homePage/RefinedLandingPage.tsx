import React, { useCallback, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
    Gamepad2,
    Trophy,
    Brain,
    Zap,
    Users,
    TrendingUp,
    ArrowRight,
    Play,
    Instagram,
    Twitter,
    Facebook,
    Youtube,
    Music,
    X,
    Target,
    Activity,
    AlertCircle,
    CheckCircle2,
    TrendingDown,
    MessageSquare,
    ExternalLink

} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "react-toastify";
import { redirectToGoogleAuth } from "@/utils/auth";
import phoenix from "../../assets/Phoenix_artwork.png";

// Reusing logic from HomeIndex
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

const RefinedLandingPage = () => {
    const { scrollYProgress } = useScroll();
    const [isHovered, setIsHovered] = useState(false);
    const [showNotification, setShowNotification] = useState(true);

    // Background parallax
    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

    const handleLogin = useCallback(() => {
        try {
            const urlParams = new URLSearchParams(window.location.search);
            const ref = urlParams.get("ref");
            if (ref) {
                document.cookie = `referralCode=${ref}; max-age=86400; path=/`;
            }
            redirectToGoogleAuth();
        } catch (error) {
            console.error("Login error:", error);
            toast.error("Failed to start login process. Please try again.");
        }
    }, []);

    const handleAndroid = useCallback(() => {
        window.open("https://play.google.com/store/apps/details?id=in.gemaverse.twa", "_blank");
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3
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
        <div className="relative min-h-screen bg-[#080312] text-white overflow-hidden selection:bg-purple-500/30">

            {/* Platform Song Notification */}
            {showNotification && (
                <motion.div
                    initial={{ opacity: 0, y: 50, x: 50 }}
                    animate={{ opacity: 1, y: 0, x: 0 }}
                    exit={{ opacity: 0, y: 50, x: 50 }}
                    className="fixed bottom-4 right-4 z-50 max-w-xs"
                >
                    <div className="bg-gradient-to-r from-purple-900/95 to-cyan-900/95 border border-purple-400/50 rounded-lg p-3 shadow-[0_0_20px_rgba(168,85,247,0.4)] backdrop-blur-md">
                        <div className="flex items-center gap-2">
                            <div className="flex-shrink-0">
                                <Music className="w-4 h-4 text-purple-300 animate-pulse" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-white font-medium text-xs">
                                    🎵 Check out our platform song!
                                </p>
                            </div>
                            <a
                                href="https://www.youtube.com/watch?v=YAqS4MTqDMs"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-purple-500 to-cyan-500 text-white text-xs font-semibold rounded hover:shadow-[0_0_15px_rgba(168,85,247,0.6)] transition-all duration-300 flex-shrink-0"
                            >
                                <Play className="w-3 h-3 fill-current" />
                            </a>
                            <button
                                onClick={() => setShowNotification(false)}
                                className="flex-shrink-0 p-0.5 hover:bg-white/10 rounded transition-colors"
                                aria-label="Close notification"
                            >
                                <X className="w-4 h-4 text-gray-300" />
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* Dynamic Background */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-900/20 rounded-full blur-[120px] animate-pulse delay-1000" />
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
            </div>

            {/* Hero Section */}
            <section className="relative z-10 min-h-[90vh] flex flex-col justify-center px-4 md:px-16 lg:px-32 xl:px-48 pt-20">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
                >
                    <div className="space-y-8 text-center lg:text-left">
                        <motion.div variants={itemVariants} className="inline-block">
                            <span className="px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm font-medium tracking-wider backdrop-blur-sm">
                                Next Gen Gaming Platform
                            </span>
                        </motion.div>

                        <motion.h1 variants={itemVariants} className="AmericanCaptain text-6xl md:text-8xl lg:text-9xl leading-none tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-white drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                            ELEVATE YOUR <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f2ea] to-[#ff0050]">GAMEPLAY</span>
                        </motion.h1>

                        <motion.p variants={itemVariants} className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto lg:mx-0 leading-relaxed tracking-wide font-sans">
                            The world&apos;s first AI-powered gaming companion. Get real-time analysis,
                            join daily challenges, and earn real rewards for every victory.
                        </motion.p>

                        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <button
                                onClick={handleLogin}
                                className="group relative px-8 py-4 bg-white text-black font-bold font-bg-blackbox text-lg skew-x-[-12deg] hover:bg-gradient-to-r hover:from-cyan-400 hover:to-purple-500 hover:text-white hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all duration-300"
                            >
                                <div className="skew-x-[12deg] flex items-center gap-2">
                                    <span>START FREE</span>
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </button>

                            <button
                                onClick={handleAndroid}
                                className="group px-8 py-4 bg-transparent border-2 border-white/20 text-white font-bold font-bg-blackbox text-lg skew-x-[-12deg] hover:border-purple-400 hover:text-purple-300 hover:bg-purple-500/10 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all duration-300 backdrop-blur-sm"
                            >
                                <div className="skew-x-[12deg] flex items-center gap-2">
                                    <Play className="w-5 h-5 fill-current" />
                                    <span>GET APP</span>
                                </div>
                            </button>
                        </motion.div>

                        <motion.div variants={itemVariants} className="pt-8 flex items-center justify-center lg:justify-start gap-8 text-sm text-gray-500 font-mono">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                <span>100K+ Matches Analyzed</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                                <span>50K+ Active Players</span>
                            </div>
                        </motion.div>
                    </div>

                    <motion.div
                        variants={itemVariants}
                        className="relative hidden lg:block"
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                    >
                        <div className="relative w-full aspect-square max-w-[600px] mx-auto">
                            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-cyan-500/20 rounded-full blur-[80px] animate-pulse" />
                            <motion.div
                                animate={{ y: [0, -20, 0] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                className="relative z-10"
                            >
                                {/* Placeholder for Hero Image - replacing specific image import with a generic composition if image not available, 
                        but effectively we want to use the imported Phoenix image or similar */}
                                {phoenix && (
                                    <Image
                                        src={phoenix}
                                        alt="Phoenix Valorant"
                                        className="w-full h-full object-contain drop-shadow-[0_0_50px_rgba(0,242,234,0.2)]"
                                    />
                                )}
                            </motion.div>
                        </div>
                    </motion.div>
                </motion.div>
            </section>

            {/* Feature Bands */}
            <div className="w-full bg-[#0a0518] border-y border-white/5 overflow-hidden">
                <div className="flex whitespace-nowrap py-4">
                    <div className="flex items-center gap-8 animate-marquee" style={{ width: 'fit-content' }}>
                        {[...Array(10)].map((_, i) => (
                            <div key={i} className="flex items-center gap-8 flex-shrink-0 px-8">
                                <span className="text-2xl font-bold tracking-widest text-[#00f2ea]">VALORANT</span>
                                <span className="w-2 h-2 rounded-full bg-white/20" />
                                <span className="text-2xl font-bold tracking-widest text-[#ff0050]">CLASH ROYALE</span>
                                <span className="w-2 h-2 rounded-full bg-white/20" />
                                <span className="text-2xl font-bold tracking-widest text-[#ffd700]">BRAWL STARS</span>
                                <span className="w-2 h-2 rounded-full bg-white/20" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bento Grid Features */}
            <section className="relative z-10 py-32 px-4 md:px-16 lg:px-32 xl:px-48">
                <div className="container mx-auto">
                    <div className="text-center mb-20">
                        <h2 className="AmericanCaptain text-5xl md:text-6xl mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
                            DOMINATE THE LOBBY
                        </h2>
                        <p className="text-gray-400 max-w-xl mx-auto font-sans">
                            Our advanced AI algorithms analyze every frame of your gameplay to provide pro-level coaching instantly.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
                        {/* Large Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="md:col-span-2 row-span-2 relative group overflow-hidden rounded-3xl bg-[#120b24] border border-white/10"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="p-8 h-full flex flex-col">
                                <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-6 text-purple-400">
                                    <Brain className="w-6 h-6" />
                                </div>
                                <h3 className="text-2xl font-bold mb-2 AmericanCaptain tracking-wide">AI-Powered Coaching</h3>
                                <p className="text-gray-400 mb-8 font-sans">Get personalized tips, line-up guides, and aim analysis directly from our advanced AI engine. Better than a human coach, available 24/7.</p>

                                <div className="mt-auto relative rounded-xl overflow-hidden border border-white/10 bg-black/50 aspect-video">
                                    <video
                                        className="w-full h-full object-cover"
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                    >
                                        <source src="https://rl1fjmwcnypubjyc.public.blob.vercel-storage.com/landing%20page%20video/AI_STATS" type="video/webm" />
                                        Your browser does not support the video tag.
                                    </video>
                                   
                                </div>
                            </div>
                        </motion.div>

                        {/* Small Card 1 */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative group overflow-hidden rounded-3xl bg-[#120b24] border border-white/10 p-8"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center mb-6 text-pink-400">
                                <TrendingUp className="w-6 h-6" />
                            </div>
                            <h3 className="text-2xl font-bold mb-2 AmericanCaptain tracking-wide">Deep Analytics</h3>
                            <p className="text-gray-400 text-sm font-sans">Dive deep into comprehensive performance analysis. Track your headshot percentage, ADR, win-rates, and uncover hidden patterns with detailed insights.</p>
                        </motion.div>

                        {/* Small Card 2 */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="relative group overflow-hidden rounded-3xl bg-[#120b24] border border-white/10 p-8"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-6 text-cyan-400">
                                <Trophy className="w-6 h-6" />
                            </div>
                            <h3 className="text-2xl font-bold mb-2 AmericanCaptain tracking-wide">Earn Rewards</h3>
                            <p className="text-gray-400 text-sm font-sans">Convert your improving skills into real rewards. Earn GG coins for every challenge completed.</p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* CTA Footer */}
            <section className="relative py-32 px-4 md:px-16 lg:px-32 xl:px-48 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-purple-900/20" />
                <div className="container mx-auto relative z-10 text-center">
                    <h2 className="AmericanCaptain text-5xl md:text-7xl mb-8">
                        READY TO BECOME A <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">LEGEND?</span>
                    </h2>
                    <button
                        onClick={handleLogin}
                        className="group relative px-12 py-5 bg-white text-black font-bold font-bg-blackbox text-xl skew-x-[-12deg] hover:bg-gradient-to-r hover:from-purple-500 hover:to-cyan-400 hover:text-white hover:scale-105 hover:shadow-[0_0_40px_rgba(168,85,247,0.6)] transition-all duration-300"
                    >
                        <span className="skew-x-[12deg] block">JOIN GEMAVERSE NOW</span>
                    </button>
                    <p className="mt-8 text-gray-500 font-mono text-sm">
                        Join 50,000+ gamers refining their skills today.
                    </p>
                </div>
            </section>

            {/* Footer Section */}
            <footer className="relative z-10 py-12 px-4 md:px-16 lg:px-32 xl:px-48 border-t border-white/10 bg-black/60 backdrop-blur-md">
                <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex flex-col items-center md:items-start gap-4">
                        <span className="text-2xl font-bold AmericanCaptain tracking-widest text-white">GEMAVERSE</span>
                        <p className="text-xs text-gray-500 font-mono">
                            &copy; {new Date().getFullYear()} Respawnhub Pvt Ltd. All rights reserved.
                        </p>
                    </div>

                    <div className="flex flex-col md:flex-row gap-4 md:gap-6 text-sm">
                        <div className="flex flex-wrap gap-4 md:gap-6 text-gray-400 font-medium">
                            <Link href="/Contactus" className="hover:text-white transition-colors">Contact Us</Link>
                            <Link href="/terms-conditions" className="hover:text-white transition-colors">Terms</Link>
                            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy</Link>
                            <Link href="/Cancellation-Refund" className="hover:text-white transition-colors">Refunds</Link>
                        </div>
                        <button
                            onClick={() => window.open('https://gemaverse.userjot.com/', '_blank', 'noopener,noreferrer')}
                            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500/80 to-cyan-500/80 hover:from-purple-500 hover:to-cyan-500 text-white rounded-lg transition-all text-sm font-medium"
                        >
                            <MessageSquare className="w-4 h-4" />
                            <span>Give Feedback</span>
                            <ExternalLink className="w-3 h-3" />
                        </button>
                    </div>

                    <div className="flex gap-4">
                        <a href="https://discord.gg/Jzed6pEmYz" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#5865F2] hover:text-white transition-all">
                            <div className="w-5 h-5 flex items-center justify-center font-bold">D</div>
                        </a>
                        <a href="https://www.instagram.com/gemaverse.in/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#E1306C] hover:text-white transition-all">
                            <Instagram className="w-5 h-5" />
                        </a>
                        <a href="https://twitter.com/GemaverseX" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#1DA1F2] hover:text-white transition-all">
                            <Twitter className="w-5 h-5" />
                        </a>
                        <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#1877F2] hover:text-white transition-all">
                            <Facebook className="w-5 h-5" />
                        </a>
                    </div>
                </div>
            </footer>

        </div>
    );
};

export default RefinedLandingPage;
