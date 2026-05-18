import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div id="right" className='h-full flex flex-nowrap gap-10 rounded-2xl overflow-x-auto p-6 w-2/3 '>
        {props.users.map(function(elem, index){
            return <RightCard key={index} id={index} img={elem.img} tag={elem.tag} />
        })}
    </div>
  )
}

export default RightContent