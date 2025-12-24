import React, { useCallback, useState, useEffect } from "react";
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
    Youtube

} from "lucide-react";
import Image from "next/image";
import { toast } from "react-toastify";
import { redirectToGoogleAuth } from "@/utils/auth";
import phoenix from "../../assets/Phoenix_artwork.png";

// Reusing logic from HomeIndex
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

const RefinedLandingPage = () => {
    const { scrollYProgress } = useScroll();
    const [isHovered, setIsHovered] = useState(false);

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

            {/* Dynamic Background */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-900/20 rounded-full blur-[120px] animate-pulse delay-1000" />
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
            </div>

            {/* Hero Section */}
            <section className="relative z-10 min-h-[90vh] flex flex-col justify-center px-4 md:px-12 pt-20">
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

                        <motion.p variants={itemVariants} className="proxonFont text-gray-400 text-lg md:text-xl max-w-2xl mx-auto lg:mx-0 leading-relaxed tracking-wide">
                            The world's first AI-powered gaming companion. Get real-time caching,
                            join health challenges, and earn real rewards for every victory.
                        </motion.p>

                        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <button
                                onClick={handleLogin}
                                className="group relative px-8 py-4 bg-white text-black font-bold font-bg-blackbox text-lg skew-x-[-12deg] hover:bg-cyan-400 transition-colors duration-300"
                            >
                                <div className="skew-x-[12deg] flex items-center gap-2">
                                    <span>START FREE</span>
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </button>

                            <button
                                onClick={handleAndroid}
                                className="group px-8 py-4 bg-transparent border border-white/20 text-white font-bold font-bg-blackbox text-lg skew-x-[-12deg] hover:border-cyan-400 hover:text-cyan-400 transition-colors duration-300 backdrop-blur-sm"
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
                <div className="flex whitespace-nowrap py-4 animate-marquee">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="flex items-center mx-8 gap-4 opacity-50">
                            <span className="text-2xl font-bold AmericanCaptain tracking-widest text-[#00f2ea]">VALORANT</span>
                            <span className="w-2 h-2 rounded-full bg-white/20" />
                            <span className="text-2xl font-bold AmericanCaptain tracking-widest text-[#ff0050]">LEAGUE OF LEGENDS</span>
                            <span className="w-2 h-2 rounded-full bg-white/20" />
                            <span className="text-2xl font-bold AmericanCaptain tracking-widest text-white">CS:GO</span>
                            <span className="w-2 h-2 rounded-full bg-white/20" />
                        </div>
                    ))}
                </div>
            </div>

            {/* Bento Grid Features */}
            <section className="relative z-10 py-32 px-4 md:px-12">
                <div className="container mx-auto">
                    <div className="text-center mb-20">
                        <h2 className="AmericanCaptain text-5xl md:text-6xl mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
                            DOMINATE THE LOBBY
                        </h2>
                        <p className="proxonFont text-gray-400 max-w-xl mx-auto">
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
                                <p className="text-gray-400 mb-8 proxonFont">Get personalized tips, line-up guides, and aim analysis directly from our advanced AI engine. Better than a human coach, available 24/7.</p>

                                <div className="mt-auto relative rounded-xl overflow-hidden border border-white/10 bg-black/50 aspect-video">
                                    {/* Mock UI Overlay */}
                                    <div className="absolute top-4 left-4 flex gap-2">
                                        <div className="h-2 w-16 bg-red-500/50 rounded-full animate-pulse" />
                                        <div className="h-2 w-8 bg-gray-500/50 rounded-full" />
                                    </div>
                                    <div className="absolute inset-0 flex items-center justify-center text-gray-600 font-mono text-xs">
                                        [AI ANALYSIS OVERLAY DEMO]
                                    </div>
                                    {/* Grid/Chart lines fake */}
                                    <div className="absolute bottom-0 left-0 right-0 h-1/2 flex items-end justify-between px-4 pb-4 gap-1">
                                        {[40, 60, 30, 80, 50, 90, 70].map((h, i) => (
                                            <div key={i} className="w-full bg-cyan-500/20 rounded-t-sm relative group-hover:bg-cyan-500/40 transition-colors">
                                                <motion.div
                                                    initial={{ height: 0 }}
                                                    whileInView={{ height: `${h}%` }}
                                                    transition={{ duration: 1, delay: i * 0.1 }}
                                                    className="w-full bg-gradient-to-t from-cyan-600 to-cyan-300 absolute bottom-0"
                                                />
                                            </div>
                                        ))}
                                    </div>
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
                            <h3 className="text-2xl font-bold mb-2 AmericanCaptain tracking-wide">Real-time Analytics</h3>
                            <p className="text-gray-400 text-sm proxonFont">Track your headshot percentage, ADR, and win-rates over time with detailed graphs.</p>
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
                            <p className="text-gray-400 text-sm proxonFont">Convert your improving skills into real rewards. Earn GG coins for every challenge completed.</p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Video Section */}
            <section className="py-20 bg-black/40">
                <div className="container mx-auto px-4 text-center">
                    <div className="relative max-w-4xl mx-auto rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_100px_rgba(168,85,247,0.1)]">
                        <iframe
                            className="w-full aspect-video"
                            src="https://www.youtube.com/embed/YAqS4MTqDMs?si=cb-7f5WUopISQpei"
                            title="Gemaverse Trailer"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                        />
                    </div>
                </div>
            </section>

            {/* CTA Footer */}
            <section className="relative py-32 px-4 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-purple-900/20" />
                <div className="container mx-auto relative z-10 text-center">
                    <h2 className="AmericanCaptain text-5xl md:text-7xl mb-8">
                        READY TO BECOME A <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">LEGEND?</span>
                    </h2>
                    <button
                        onClick={handleLogin}
                        className="group relative px-12 py-5 bg-white text-black font-bold font-bg-blackbox text-xl skew-x-[-12deg] hover:scale-105 transition-transform duration-300"
                    >
                        <span className="skew-x-[12deg] block">JOIN GEMAVERSE NOW</span>
                    </button>
                    <p className="mt-8 text-gray-500 font-mono text-sm">
                        Join 50,000+ gamers refining their skills today.
                    </p>
                </div>
            </section>

            {/* Footer Section */}
            <footer className="relative z-10 py-12 px-4 border-t border-white/10 bg-black/60 backdrop-blur-md">
                <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex flex-col items-center md:items-start gap-4">
                        <span className="text-2xl font-bold AmericanCaptain tracking-widest text-white">GEMAVERSE</span>
                        <p className="text-xs text-gray-500 font-mono">
                            &copy; {new Date().getFullYear()} Respawnhub Pvt Ltd. All rights reserved.
                        </p>
                    </div>

                    <div className="flex gap-6 text-sm text-gray-400 font-medium">
                        <a href="/Contactus" className="hover:text-white transition-colors">Contact Us</a>
                        <a href="/terms-conditions" className="hover:text-white transition-colors">Terms</a>
                        <a href="/privacy-policy" className="hover:text-white transition-colors">Privacy</a>
                        <a href="/Cancellation-Refund" className="hover:text-white transition-colors">Refunds</a>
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
