import React from 'react'

const NewTask = ({data}) => {
  
  return (
    <div className='flex-shrink-0 h-full w-[250px] bg-[#88247c] rounded-xl p-3'>
        <div className='flex justify-between items-center'>
          <h3 className='bg-red-500 px-3 py-1 rounded-xl text-sm'>{data.category}</h3>
          <h4 className='text-sm'>{data.taskDate}</h4>
        </div>
        <h2 className='mt-2 font-bold'>{data.taskTitle}</h2>
        <p className='text-sm mt-3'>
          {data.description}
        </p>
        <div className='flex justify-between justify-center '>
            <button className='bg-green-500 py-1 px-1 rounded-2xl  text-sm'> Accept</button>
           
        </div>
      </div>
  )
}

export default NewTask
