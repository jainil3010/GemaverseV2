import React from 'react'
import Link from 'next/link'
//test
const LostPagge = () => {
    return (
        <div className='relative min-h-screen bg-[#080312] text-white overflow-hidden selection:bg-purple-500/30'>
            {/* Dynamic Background */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-900/20 rounded-full blur-[120px] animate-pulse delay-1000" />
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
            </div>
            <div className="relative z-10">

            <>
                <div className="container404 container-star">
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-1" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                    <div className="star-2" />
                </div>
                <div className="container404 container-bird">
                    <div className="bird bird-anim">
                        <div className="bird-container">
                            <div className="wing wing-left">
                                <div className="wing-left-top" />
                            </div>
                            <div className="wing wing-right">
                                <div className="wing-right-top" />
                            </div>
                        </div>
                    </div>
                    <div className="bird bird-anim">
                        <div className="bird-container">
                            <div className="wing wing-left">
                                <div className="wing-left-top" />
                            </div>
                            <div className="wing wing-right">
                                <div className="wing-right-top" />
                            </div>
                        </div>
                    </div>
                    <div className="bird bird-anim">
                        <div className="bird-container">
                            <div className="wing wing-left">
                                <div className="wing-left-top" />
                            </div>
                            <div className="wing wing-right">
                                <div className="wing-right-top" />
                            </div>
                        </div>
                    </div>
                    <div className="bird bird-anim">
                        <div className="bird-container">
                            <div className="wing wing-left">
                                <div className="wing-left-top" />
                            </div>
                            <div className="wing wing-right">
                                <div className="wing-right-top" />
                            </div>
                        </div>
                    </div>
                    <div className="bird bird-anim">
                        <div className="bird-container">
                            <div className="wing wing-left">
                                <div className="wing-left-top" />
                            </div>
                            <div className="wing wing-right">
                                <div className="wing-right-top" />
                            </div>
                        </div>
                    </div>
                    <div className="bird bird-anim">
                        <div className="bird-container">
                            <div className="wing wing-left">
                                <div className="wing-left-top" />
                            </div>
                            <div className="wing wing-right">
                                <div className="wing-right-top" />
                            </div>
                        </div>
                    </div>
                    <div className="container-title">
                        <div className="flex items-center gap-3">
                            <div className="number">4</div>
                            <div className="moon">
                                <div className="face">
                                    <div className="mouth" />
                                    <div className="eyes">
                                        <div className="eye-left" />
                                        <div className="eye-right" />
                                    </div>
                                </div>
                            </div>
                            <div className="number">4</div>
                        </div>
                        <div className="subtitle">Oops! Page Not Found.</div>
                        <br />
                        <Link href={"/dashboard"}>
                            <p className='underline hover:text-purple-400 transition-colors'>GO BACK.</p>
                        </Link>
                    </div>
                </div>
            </>
            </div>
        </div>
    )
}

export default LostPagge
