"use client"
import React, { useEffect, useState } from 'react'

const Rates = ({ activeUsers }:any) => {
    const [rate, setRate] = useState("0.00")

  useEffect(() => {
    const totalVisitors = 120000
    const conversions = activeUsers * 0.08
    const cr = ((conversions / totalVisitors) * 100).toFixed(2)
    setRate(cr)
  }, [activeUsers])
  return (
    <div className='space-y-3'>
      <div className="flex items-center justify-between">
        <img src="/images/rates.png" className="w-8 h-8" />
        <div className="flex items-center text-red-500 text-sm">
          <img src="/images/decrease.png" className="w-5 h-5 mr-1" />
          -0.6%
        </div>
      </div>

      <div>
        <h2 className="font-semibold text-gray-600">Conversion Rate</h2>
        <p className="text-xl font-bold">{rate}%</p>
      </div>
    </div>
  )
}

export default Rates
