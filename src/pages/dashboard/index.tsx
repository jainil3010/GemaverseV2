import DashboardIndex from '@/components/dashboard/DashboardIndex'
import React from 'react'
import RequireAuth from "../RequireAuth";

const index = () => {
  const session = RequireAuth();

  if (!session) {
    return <div>Redirecting...</div>;
  }

  return (
    <div>
      <DashboardIndex />
    </div>
  )
}

export default index