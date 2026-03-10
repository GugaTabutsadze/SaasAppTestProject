"use client"
import { useEffect, useState } from "react"
import axios from "axios"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts"

const GrowthChart = () => {
  const [data, setData] = useState<any[]>([])
  const [range, setRange] = useState(30) 

  useEffect(() => {
    axios.get(
      "https://api.coingecko.com/api/v3/coins/bitcoin/market_chart",
      { params: { vs_currency: "usd", days: range } }
    ).then(res => {
      const formatted = res.data.prices
       .filter((_: any, index: number) => index % 24 === 0) // every 24th point
       .map((item: any) => ({
        date: new Date(item[0]).toLocaleDateString(),
        price: item[1].toFixed(2),
     }))
      setData(formatted)
    })
  }, [range])

  return (
    <div className="bg-white p-4 rounded-lg h-64 w-full">
      <div className="flex gap-2 mb-2 text-sm">
        <button 
          suppressHydrationWarning
          className="cursor-pointer w-7 h-7 flex items-center
           bg-gray-200 rounded-md justify-center" 
          onClick={() => setRange(1)}
          >
          1D
        </button>
        <button 
          suppressHydrationWarning
          className="cursor-pointer w-7 h-7 flex items-center
           bg-gray-200 rounded-md  justify-center" 
          onClick={() => setRange(7)}
          >
          7D
        </button>
        <button 
          suppressHydrationWarning
          className="cursor-pointer w-7 h-7 flex items-center
           bg-gray-200 rounded-md  justify-center"
          onClick={() => setRange(30)}
          >
          1M
        </button>
        <button 
          suppressHydrationWarning
          className="cursor-pointer w-7 h-7 flex items-center
           bg-gray-200 rounded-md  justify-center" 
          onClick={() => setRange(365)}
          >
          1Y
        </button>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="price" stroke="#3b82f6" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default GrowthChart
