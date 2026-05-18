import React from 'react'
import LeftBottom from './LeftBottom'
import LeftTop from './leftTop'

const LeftContent = () => {
  return (
    <div className='h-full flex flex-col justify-between w-1/2'>
        <LeftTop/>
        <div className='flex gap-6 pt-6'>
            <LeftBottom color="bg-blue-500"/>
            <LeftBottom color="bg-green-400"/>
        </div>
    </div>
  )
}

export default LeftContent