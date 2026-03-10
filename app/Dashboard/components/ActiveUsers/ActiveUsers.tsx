"use client"
import React, { useEffect, useState } from 'react'
import axios from 'axios'

const ActiveUsers = ({ setActiveUsers, activeUsers }:any) => {
  

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await axios.get("https://dummyjson.com/users")
      
      // simulate active users (not all users are active)
      const simulatedActive = Math.floor(res.data.total * 1471.86) // 35% active
      setActiveUsers(simulatedActive)
    }

    fetchUsers()
  }, [])

  return (
    <div className="space-y-3">
      <div className='flex items-center justify-between'>
       <img 
        src="/images/activeusers.png"
        alt="Active Users"
        className="w-8 h-8"
       />
       <p className="text-sm text-green-500">+12.4% today</p>
      </div>
      <div className='flex flex-col '>
       <h2 className="font-semibold text-gray-600">Active Users</h2>
       <p className="text-xl font-bold">{activeUsers.toLocaleString()}</p>
      </div>
    </div>
  )
}

export default ActiveUsers
