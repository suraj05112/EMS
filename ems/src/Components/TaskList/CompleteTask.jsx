import React from 'react'

const CompleteTask = ({data}) => {
  console.log(data)
  return (
    <div className='flex-shrink-0 h-full w-[250px] bg-[#2b2488] rounded-xl p-3'>
        <div className='flex justify-between items-center'>
          <h3 className='bg-red-500 px-3 py-1 rounded-xl text-sm'>{data.category}</h3>
          <h4 className='text-sm'>{data.taskDate}</h4>
        </div>
        <h2 className='mt-2 font-bold'>{data.taskDate}</h2>
        <p className='text-sm mt-3'>
         {data.taskTitle}
        </p>
         <div className=''>
            <button className='w-full'>completed</button>

         </div>
      </div>
  )
}

export default CompleteTask
