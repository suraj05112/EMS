import React, { useContext } from 'react'
import { AuthContext } from '../../Context/Authprovider'

const AllTask = () => {

  const [userData,setuserData] = useContext(AuthContext)

  return (
    <div className='bg-[#1c1c1c] p-5 mt-5 h-48 rounded'>
      
      {/* Header */}
      <div className='bg-green-800 py-2 px-2 w-[98%] mb-2 flex rounded justify-between'>
        <h2 className='w-1/5 text-white font-semibold'>Employee Name</h2>
        <h3 className='w-1/5 text-white font-semibold'>New Task</h3>
        <h5 className='w-1/5 text-white font-semibold'>Active Task</h5>
        <h5 className='w-1/5 text-white font-semibold'>Completed</h5>
        <h5 className='w-1/5 text-white font-semibold'>Failed</h5>
      </div>

      {/* Employee Data */}
      <div className='h-[80%] overflow-auto'>
        {userData?.map((elem, idx) => {
          return (
            <div
              key={idx}
              className='bg-black-500 py-2 px-2 w-[98%] mb-2 flex rounded justify-between border'
            >
              <h2 className='w-1/5 text-white'>{elem.firstName}</h2>

              <h3 className='w-1/5 text-blue-400 b'>
                {elem.taskNumbers.newTask}
              </h3>

              <h5 className='w-1/5 text-yellow-400'>
                {elem.taskNumbers?.active}
              </h5>

              <h5 className='w-1/5 text-green-400'>
                {elem.taskNumbers?.completed}
              </h5>

              <h5 className='w-1/5 text-red-400'>
                {elem.taskNumbers?.failed}
              </h5>
            </div>
          )
        })}
      </div>

    </div>
  )
}

export default AllTask