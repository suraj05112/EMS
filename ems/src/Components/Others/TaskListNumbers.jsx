import React from 'react'

const TaskListNumbers = () => {
  return (
    <div className='flex mt-10 justify-between gap-10  screen'>
        <div className='   w-[45%] px-6 py-9  bg-red-400 rounded-2xl'>
            <h1 className='text-3xl font-semibold'>1</h1>
            <h3 className='text-2xl font-medium'>New Task</h3>
        </div>
         <div className='   w-[45%]   px-6 py-9 bg-blue-400 rounded-2xl'>
            <h1 className='text-3xl font-semibold'>3</h1>
            <h3 className='text-2xl font-medium'>Complete Task</h3>
        </div>
         <div className=' w-[45%]    px-6 py-9 bg-green-400 rounded-2xl'>
            <h1 className='text-3xl font-semibold'>0</h1>
            <h3 className='text-2xl font-medium'>Accept Task</h3>
        </div>
         <div className=' w-[45%]    px-6 py-9 bg-yellow-400 rounded-2xl'>
            <h1 className='text-3xl font-semibold'>0</h1>
            <h3 className='text-2xl font-medium'>Failed Task</h3>
        </div>
    </div>
  )
}

export default TaskListNumbers
