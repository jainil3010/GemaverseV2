import DashboardIndex from '@/components/dashboard/DashboardIndex'
import React from 'react'
import useRequireAuth from "../useRequireAuth";

const Index = () => {
  const session = useRequireAuth();

  if (!session) {
    return <div>Redirecting...</div>;
  }

  return (
    <div>
      <DashboardIndex />
    </div>
  )
}

export default Index