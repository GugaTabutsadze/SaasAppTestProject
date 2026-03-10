import React from 'react'

const RevenueChart = () => {
  
  return (
    <div className='flex flex-col space-y-6'>
      <div className='flex items-center justify-between'>
       <img 
        src="/images/dollar.png"
        alt="Revenue Chart"
        className='w-6 h-6  object-cover'
       />
       <div className='flex items-center space-x-1.5'>
        <img 
         src="/images/increase.png" 
         alt="Increase" 
         className='w-6 h-6 object-cover ml-2'
        />
        <span className='text-sm text-green-400 font-bold italic'>
          +14.8%
        </span>
       </div>
      </div>
      <div className='flex flex-col space-y-2'>
         <h2>Total Revenue</h2>
         <span>
           128,430.00$
         </span>
         <div className="w-full h-2 bg-gray-300 rounded-full overflow-hidden">
            <div className="h-full bg-green-500 rounded-full" 
                 style={{ width: "70%" }}>
            </div>
         </div>
      </div>
    </div>
  )
}

export default RevenueChart
