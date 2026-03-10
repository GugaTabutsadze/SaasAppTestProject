import React from 'react'


const features = [
    {id: 1, 
     img: "/images/team-work.png", 
     title: "Real-time Colaboration", 
     description: "Work togather with your team in real-time without conflicts. See changes as they happen."
    },
    {
     id: 2,
     img: "/images/analytic.png",
     title: "Smart Analytics",
     description: "Gain insights into your performance with detailed charts and automated reporting tools."
    },
    {
     id: 3,
     img: "/images/process.png",
     title: "Automated Workflows",
     description: "Save time by automating repetitive tasks with our drag-and-drop workflow engine."
    },
    {
     id: 4,
     img: "/images/cyber-security.png", 
     title: "Enterprise Security",
     description: "Bank-grade encryption and SSO integration to keep your company data safe."
    },
    {
     id: 5,
     img: "/images/rocket.png",
     title: "Fast Deployment",
     description: "Ship your code instantly with our global edge network and CI/CD pipelines."
    },
    {
     id: 6,
     img: "images/api.png",
     title: "Robust API",
     description: "Extend functionality with our coprehensive and well-documented API."
    }
]

const Features = () => {
  return (
    <div className='mt-14 flex flex-col items-center'>
      <div className='flex flex-col items-center justify-center space-y-4 max-w-150 w-full px-2'>
        <h3 className='text-[#137fec] font-bold text-sm uppercase tracking-wider'>
          Features
        </h3>
        <p className='text-3xl text-white font-bold text-center'>
          Everything you need to scale efficiently
        </p>
        <span className='text-sm text-gray-400 xl:w-125 text-center'>
            Our platform provides the building blocks for modern teams
            to execute there vision vithout technical debt.
        </span>
      </div>
      <div className='grid md:grid-cols-2 xl:grid-cols-3 gap-3 items-center justify-center 
         text-white mt-20 xl:w-315 p-4'>
        {features.map((feature) => (
          <div 
            className='bg-[#137fec]/10 p-5 rounded-md md:w-90 xl:w-100 flex flex-col space-y-3'
            key={feature.id}>
            <div className='flex items-center bg-[#1c2633] p-3 w-10 h-10 rounded-md'>
              <img
               src={feature.img}
               alt='feature image'
               className='h-6 w-6 object-contain'
              />
            </div>
            <h1 className='text-white font-bold text-2xl'>
                {feature.title}
            </h1>
            <p className='text-sm text-gray-400'>
                {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Features
//bg-[#1c2633]
//bg-[#137fec]/10