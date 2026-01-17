import React,{useState} from 'react'

const Login = ({handleLogin}) => {
   const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
  const submitHander=(e)=>{
    e.preventDefault()
     handleLogin(email,password)
        setEmail("")
        setPassword("")

  }
  return (
    <div className=' flex h-screen  w-screen  h-100 items-center justify-center'>
      <div className='border-2 border-emerald-600  h-70 w-100 flex items-center justify-center rounded-2xl'>
        <form  
         onSubmit={(e)=>{
                submitHander(e)
            }}
        className=' flex flex-col items-center justify-center'>
          <input
           value={email}
                onChange={(e)=>{
                    setEmail(e.target.value)
                }}
           required className=' outline-none  bg-transparent border-2 border-emerald-600 px-3 py-3 rounded-full text-xl placeholder:text-gray-400 ' type="email" placeholder='Enter email' /><br />
          <input
           value={password}
                onChange={(e)=>{
                    setPassword(e.target.value)
                }}
           required className= 'outline-none  bg-transparent border-2 border-emerald-600 px-3 py-3 rounded-full text-xl  placeholder:text-gray-400' type="Password" placeholder='Enter Password' /><br />
          <button  className=' text-white outline-none  border-none bg-emerald-600 px-3  rounded-full text-2xl h-10   w-40 placeholder:text-gray-400' > Login</button>
        </form>

      </div>
    </div>
  )
}

export default Login
