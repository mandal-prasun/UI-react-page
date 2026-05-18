import React from 'react'

const LeftBottom = ({ color }) => {
  return (
    <div className={`relative w-64 h-64 ${color} rounded-4xl p-6 text-white`}>
      <div className='absolute top-0 right-0 w-16 h-16 bg-white rounded-bl-4xl'>
        <div className='text-black text-6xl flex items-center justify-center h-full'>
          <i className="ri-arrow-right-up-line"></i>
        </div>
      </div>
      <h1 className='font-bold text-4xl pt-17'>26.7%</h1>
      <p className='text-lg font-medium'>Increase in customer engagement and i dont know what to write here</p>
    </div>
  )
}

export default LeftBottom