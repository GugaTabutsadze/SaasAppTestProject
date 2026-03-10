"use client"
import DashboardCard from './DashboardCardWrapper'
import RevenueChart from './Stats/RevenueChart'
import ActiveUsers from './ActiveUsers/ActiveUsers'
import Rates from './Rates/Rates'
import GrowthChart from './GrowthChart/GrowthChart'
import RecentUsers from './RecentUsers/RecentUsers'
import { useState } from 'react'

const DashboardContent = () => {
  const [activeUsers, setActiveUsers] = useState(0)
  return (
    <div className='grid md:grid-cols-3 mt-16 gap-4 p-4'>
     <DashboardCard>
       <RevenueChart />
     </DashboardCard>
     <DashboardCard>
       <ActiveUsers setActiveUsers={setActiveUsers} activeUsers={activeUsers} />
     </DashboardCard>
     <DashboardCard>
       <Rates activeUsers={activeUsers} />
     </DashboardCard>
     <DashboardCard  className='md:col-span-2'>
       <GrowthChart />
     </DashboardCard>
     <DashboardCard>
       <RecentUsers />
     </DashboardCard>
    </div>
  )
}

export default DashboardContent
