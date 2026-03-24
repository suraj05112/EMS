import React from 'react'

const AcceptTask = ({data}) => {
  console.log(data);
  return (
      <div className='flex-shrink-0  w-[250px] bg-[#883124] rounded-xl p-2  '>
        <div className='flex justify-between items-center'>
          <h3 className='bg-red-600 px-3 py-1 rounded-xl text-sm'>{data.category}</h3>
          <h4 className='text-sm'>{data.taskDate}</h4>
        </div>
        <h2 className='mt-2 font-bold'>{data.taskTitle}</h2>
        <p className='text-sm mt-3'>
          {data.description}
        </p>
        <div className='flex justify-between '>
            <button className='bg-green-500 py-1 px-1  text-sm rounded-2xl mt-4 '> completed</button>
            <button className='bg-red-500 py-1 px-1 text-sm rounded-2xl mt-4'> Failed</button>
        </div>
        
      </div>
      
  )
}

export default AcceptTask
