import React from 'react'


const Header = () => {
  return (
    <div className='flex items-end justify-between'>
      <h1 className='text-2xl font-bold'>Hello <br /><span className='text-3xl font-semibold'>Suraj 👌 </span> </h1><br />
      <button className='bg-red-500 text-white px-5 py-2 text-lg font-medium rounded-2xl'>Log out</button>

    </div>
  )
}

export default Header
