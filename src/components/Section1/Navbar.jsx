import React from 'react'

const Navbar = () => {
  return (
    <div className='fixed top-0 left-0 z-50 w-full px-1.5 pt-1.5'>

        <div className='backdrop-blur-1xl bg-white/10 border border-white/20 rounded-2xl flex items-center justify-between py-3 px-16 shadow-xl'>
            
            <h4 className='bg-black text-white uppercase px-6 py-2 rounded-full'>
                Target Audience
            </h4>

            <button className='bg-gray-200 px-6 py-2 uppercase rounded-full tracking-widest text-sm'>
                Digital Banking Platform
            </button>

        </div>

    </div>
  )
}

export default Navbar