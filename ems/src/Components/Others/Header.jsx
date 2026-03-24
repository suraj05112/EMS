import React, { useState, useEffect } from 'react'

const Header = (props) => {

  // const [username, setusername] = useState('')

  // useEffect(() => {
  //   if (!data) {
  //     setusername('admin')
  //   } else {
  //     setusername(data.firstName)
  //   }
  // }, [])
 const logoutuser = () => {
  localStorage.setItem('loggedInuser', '')
  props.changeuser('')
  // window.location.reload()
}

  return (
    <div className='flex items-end justify-between'>
      <h1 className='text-2xl font-medium'>
        Hello <br />
        <span className='text-3xl font-semibold'>username👌</span>
      </h1>

      <button onClick={logoutuser}  className='bg-red-500 text-white font-bold px-3 py-1 rounded-xl hover:bg-[#2563EB]'>
        Logout
      </button>
    </div>
  )
}

export default Header