import React from 'react'

const CreateTask = () => {
  return (
          <div className='p-2 mt-3 '>
        <form className=' flex flex-wrap w-full bg-[#333] h-110   items-start justify-between  rounded'  >
          <div className='w-1/2'>
              <div>
             <h3 className='text-xl text-gray-300 mb-0.5 ' >Task Title</h3>
          <input className='text-xl py-1 px-2 w-4/5  border-2 border-white-600 rounded bg-transparent mb-4' type="text " placeholder='Make ui design' />
          </div>
          <div>
            <h3 className='text-xl text-gray-300 mb-0.5'>date</h3>
          <input className='text-xl py-1 px-2 w-4/5  border-2 border-white-600 rounded bg-transparent mb-4' type="date"  />
            <h3 className='text-xl text-gray-300 mb-0.5' >Time</h3> 
            <input className='text-xl py-1 px-2 w-4/5  border-2 border-white-600 rounded bg-transparent mb-4'  type="time"  />
          </div>
            <div>
             <h3 className='text-xl text-gray-300 mb-0.5'>Assign to</h3>
          <input className='text-xl py-1 px-2 w-4/5  border-2 border-white-600 rounded bg-transparent mb-4' type="text" placeholder='Employee name' />
          </div>
         <div>
           <h3 className='text-xl text-gray-300 mb-0.5'>Categary</h3>
          <input className=' text-2xl py-1 px-2 w-4/5  border-2 border-white-600 rounded bg-transparent mb-4' type="text" placeholder='desin,dev, etc' />
         </div>
          </div>
  
          <div className='w-1/2'>
             <h3 className='text-2xl text-gray-300 mb-0.5'>Description</h3>
          <textarea  className='text-2xl   w-4/5  border-2 border-white-600  bg-transparent mb-4'  name="" id="" cols= '30' rows='10'></textarea><br />
          <button className= ' text-2xl bg-emerald-500 py-1.5 px-50 hover:bg-emerald-600 rounded-2xl'>Create Task</button>
          </div>
          
          
        </form>
      </div>
  )
}

export default CreateTask
