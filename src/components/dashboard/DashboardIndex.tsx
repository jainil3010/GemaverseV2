import React from 'react'
import DashboardSidebar from './DashboardSidebar'
import DashboardHome from './DashboardHome'
import DashboardNavbar from './DashboardNavbar'
const DashboardIndex = ({user}:{user:any}) => {
    return (
        <div>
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