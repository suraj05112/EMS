import React, { useState } from 'react'

const Login = ({handlelogin}) => {
    // console.log(handlelogin);

    
const [email, setEmail] = useState('')
const [Password, setPassword] = useState('')
    const submitHandler=(e)=>{
        e.preventDefault()
        handlelogin(email,Password)

        // console.log("email is ",email);
        // console.log("password is ",Password)
        setEmail('')
        setPassword('')
    }
  return (
    <>
    <div className='flex h-screen w-screen  items-center justify-center  '>
        <div className='bg-[#1c1c1c] h-60 w-70 rounded-2xl border border-amber-50'>
            <form   
            onSubmit={(e)=>{
                submitHandler(e)
            }}
             className= 'flex flex-col items-center justify-center gap-4'>
                <h1 className='text-3xl'>Login Page</h1>
                <input 
                value={email}
                onChange={(e)=>{
                setEmail(e.target.value)   
                }}
                 required className='text-black outline-none bg-transparent border-[3px] rounded-full 
                bg-gradient-to-r from-gray-500 to-gray-800  py-2 px-5   placeholder:text-white' type="email" placeholder=' Enter the email' />
                <input
                value={Password}
                onChange={(e)=>{
                setPassword(e.target.value)
                }}
                 required className=' text-black outline-none bg-transparent border-[3px] rounded-full 
                bg-gradient-to-r from-gray-500 to-gray-800 rounded-full py-2 px-5 placeholder:text-white' type="Password" placeholder='Enter the Password ' />
                 <button className="bg-emerald-500 text-white 
                rounded-full py-2 px-6 
                shadow-[0_0_10px_#10b981] 
                 hover:bg-emerald-600 transition">
                 Submit </button>

            </form>
        </div>
    </div>
    </>
  )
}

export default Login
