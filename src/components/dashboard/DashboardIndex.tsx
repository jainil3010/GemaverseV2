import React, { useState } from 'react'
import DashboardSidebar from './DashboardSidebar'
import DashboardHome from './DashboardHome'
import DashboardNavbar from './DashboardNavbar'

const DashboardIndex = ({ user }: { user: any }) => {
    const [showBanner, setShowBanner] = useState(() => {
        // Check if user is on Android app
        const isAndroidApp = window.navigator.userAgent.includes('wv') || // WebView
                            window.navigator.userAgent.includes('Android') && document.referrer.includes('android-app://');
        return !isAndroidApp; // Only show banner if not on Android app
    });

    return (
        <div>
            {showBanner && (
                <div className="bg-[#01273C] text-white px-4 py-3">
                    <div className="container mx-auto flex items-center justify-between">
                        <div className="flex items-center">
                            <span className="font-medium">🎉 Beta Access Available!</span>
                            <span className="ml-2 hidden md:inline">As a beta tester, you can now download and try our mobile app.</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => window.open('https://play.google.com/store/apps/details?id=in.gemaverse.twa', '_blank')}
                                className="flex items-center bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition-colors"
                            >
                                <svg 
                                    xmlns="http://www.w3.org/2000/svg" 
                                    xmlSpace="preserve" 
                                    className='w-8 h-8 mr-2'
                                    viewBox="0 0 96 96"
                                >
                                    <path fill="none" d="M0 0h96v96H0z" />
                                    <path fill="#EA4335" d="M46.884 45.762 10.337 84.18a.745.745 0 0 0 .006.023c1.121 4.171 4.967 7.243 9.534 7.243a9.918 9.918 0 0 0 5.008-1.346l.116-.069 41.138-23.509-19.255-20.76z" />
                                    <path fill="#FBBC04" d="m83.858 39.22-.035-.023-17.76-10.198-20.009 17.635 20.079 19.883L83.8 56.422c3.097-1.657 5.2-4.89 5.2-8.618 0-3.705-2.074-6.921-5.142-8.584z" />
                                    <path fill="#4285F4" d="M10.335 11.264A9.54 9.54 0 0 0 10 13.78v67.886c.036.974.115 1.715.337 2.514l37.804-37.434-37.806-35.482z" />
                                    <path fill="#34A853" d="m47.154 47.723 18.915-18.73L24.978 5.398A9.962 9.962 0 0 0 19.877 4c-4.567 0-8.419 3.078-9.54 7.255l-.002.01 36.819 36.458z" />
                                </svg>
                                <div className="flex flex-col items-start text-left">
                                    <span className="text-xs">GET IT ON</span>
                                    <span className="text-sm font-semibold">Google Play</span>
                                </div>
                            </button>
                            <button
                                onClick={() => setShowBanner(false)}
                                className="text-white hover:text-blue-100 transition-colors"
                                aria-label="Close banner"
                            >
                                ✕
                            </button>
                        </div>
                    </div>
                </div>
            )}
            <div className="flex bgImage">
                <div className="w-24 relative min-h-full">
                    <div className="md:sticky top-0">
                        <div className="flex items-center">
                            <DashboardSidebar />
                        </div>
                    </div>
                </div>
                <div className="w-full relative top-0 bgOverlay -left-[2.5rem] md:top-0 md:-left-0">
                    <div className="mb-8 md:mb-1">
                        <DashboardNavbar user={user} />
                    </div>
                    <DashboardHome />
                </div>
            </div>

        </div>
    )
}

export default DashboardIndex