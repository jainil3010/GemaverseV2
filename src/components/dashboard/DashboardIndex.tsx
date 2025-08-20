import React, { useState } from 'react'
import DashboardHome from './DashboardHome'

const DashboardIndex = () => {
    const [showBanner, setShowBanner] = useState(() => {
        const isAndroidApp = window.navigator.userAgent.includes('wv') ||
            window.navigator.userAgent.includes('Android') && document.referrer.includes('android-app://');
        return !isAndroidApp;
    });

    return (
        <div>
            <DashboardHome />
        </div>
    )
}

export default DashboardIndex