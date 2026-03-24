import React, { useContext, useEffect, useState } from 'react'
import Login from './Components/Auth/Login'
import EmployeeDashboard from './Components/Dashboard/EmployeeDashboard'
import AdminDashboard from './Components/Dashboard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './Utils/LocalStorage'
import { AuthContext } from './Context/Authprovider'
import { data } from 'browserslist'

const App = () => {
  const [user, setUser] = useState(null)
  const [loggedInuserData, setloggedInuserData] = useState(null)
  const [userData,setuserData]=useContext(AuthContext)
  useEffect(()=>{
    const loggedInuser=localStorage.getItem('loggedInuser')
    if(loggedInuser){
    const userData=JSON.parse(loggedInuser)
    setUser(userData.role)
    setloggedInuserData(userData.data)
    }

  },[])
  
  
 const handlelogin = (email,password)=>{

 if(email=='admin@me.com' && password=='123'){
   setUser('admin')
   localStorage.setItem('loggedInuser',JSON.stringify({role:'admin'}))
 }

 else if(userData){

   const employees = userData.find(
     (e)=> email==e.email && e.password==password
   )

   if(employees){
     setUser('employees')
     setloggedInuserData(employees)

     localStorage.setItem(
       'loggedInuser',
       JSON.stringify({role:'employees',data:employees})
     )
   }
 }

 else{
   alert("Invalid credential")
 }
}
  
  return (
    <>
   {!user ?  <Login handlelogin= {handlelogin} />: ' '}
   {user=='admin'? <AdminDashboard changeuser={setUser}/>:(user== 'employees'? <EmployeeDashboard changeuser={setUser} data={loggedInuserData}/> :null)}

    </>
  )
}

export default App
