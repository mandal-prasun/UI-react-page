import React from 'react'
import 'remixicon/fonts/remixicon.css'

const LeftContent = () => {
  return (
    <div className='h-full flex flex-col justify-between w-1/3'>
        <div className='p-6'>
            <h3 className=' mb-7 leading-[1.2] text-5xl font-bold'>Customer <br/> <span className='text-gray-500 '> Intelligence </span> <br/> Dashboard</h3>
            <p className='text-lg font-medium text-gray-600'> Analyze customer behavior patterns and identify high-value banking segments using real-time engagement data, financial activity, and digital adoption trends.
            </p>
        </div>
        <div className='text-8xl'>
            <i className="ri-arrow-right-up-line"></i>
        </div>
    </div>
  )
}

export default LeftContent