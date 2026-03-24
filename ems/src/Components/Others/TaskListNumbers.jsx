import React from 'react'

const TaskListNumbers = ({data}) => {
  return (
    <div className='flex mt-5 justify-between gap-5 screen'>
        <div className=' w-[45%] bg-[#6367FF] rounded-xl'>
            <h2 className='text-2xl font-bold ml-2'>{data.taskNumbers.newTask}</h2>
            <h3 className='text-2xl font-semibold ml-2'>New Task</h3>
        </div>
         <div className=' w-[45%] bg-[#8100D1] rounded-xl'>
            <h2 className='text-2xl font-bold ml-2'>{data.taskNumbers.completed}</h2>
            <h3 className='text-2xl font-semibold ml-2'>Complete</h3>
        </div>
         <div className=' w-[45%] bg-[#963184] rounded-xl'>
            <h2 className='text-2xl font-bold ml-2'>{data.taskNumbers.active}</h2>
            <h3 className='text-2xl font-semibold ml-2'>Accepted</h3>
        </div>
         <div className=' w-[45%] bg-[#2a8824] rounded-xl'>
            <h2 className='text-2xl font-bold ml-2'>{data.taskNumbers.failed}</h2>
            <h3 className='text-2xl font-semibold ml-2'>Failed</h3>
        </div>
        
    </div>
  )
}

export default TaskListNumbers
