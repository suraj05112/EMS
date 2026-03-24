import React, { useState } from 'react'
import { AuthContext } from '../../Context/Authprovider'
import { useContext } from 'react'

const CreateTask = () => {
  const [userData,setuserData] = useContext(AuthContext)




  const [taskTitle, setTaskTitle] = useState('')
  const [taskDescription, setTaskDescription] = useState('')
  const [taskDate, setTaskDate] = useState('')
  const [taskassignto, setTaskAssignto] = useState('')
  const [taskcategory, setTaskCategory] = useState('')
   const [newtask, setNewTask] = useState({})
  const submitHandler=(e)=>{
    e.preventDefault()
    setNewTask({taskTitle,taskDescription,taskDate,taskcategory,active:false,newTask:true,failed:false,completed:false})
   const data=userData
   data.forEach(function(elem){
    if(taskassignto==elem.firstName){
      elem.tasks.push(newtask)
      elem.taskNumbers.newTask=elem.taskNumbers.newTask+1
    }
   })
  setuserData(data)
  console.log(data)
   
   setTaskTitle('')
   setTaskAssignto('')
   setTaskDescription('')
   setTaskCategory('')
   setTaskDate('')
   
   
  }
  return (
     <div className='p-3 bg-[#1c1c1c]  mt-1   '>
        <form onSubmit={(e)=>{
          submitHandler(e)
        }} 
        className='flex flex-wrap w-full  items-start justify-between'
        >
        <div className='w-1/2'>
           <div>
          <h3 className='text-sm text-gray-300 mb-0.5'>Task Title</h3>
          <input
          value={taskTitle}
          onChange={(e)=>{
            setTaskTitle(e.target.value)
          }}
           className='text-sm py-1 px-2 w-4/5  rounded border border-white' type="text" placeholder='Make a UI Design' />
        </div>
         <div>
           <h3 className='text-sm text-gray-300 mb-0.5'>date</h3>
          <input
          value={taskDate}
          onChange={(e)=>{
            setTaskDate(e.target.value)
          }}
            className='text-sm py-1 px-2 w-4/5  rounded border border-white' type="date" />
         </div>
         
         <div>
           <h3 className='text-sm text-gray-300 mb-0.5'>Assign to</h3>
          <input
          value={taskassignto}
          onChange={(e)=>{
            setTaskAssignto(e.target.value)
          }}
            className='text-sm py-1 px-2 w-4/5  rounded border border-white' type="text" placeholder='employees name ' />
         </div>
         <div>
           <h3 className='text-sm text-gray-300 mt-0.5'>Category</h3>
          <input
           value={taskcategory}
          onChange={(e)=>{
            setTaskCategory(e.target.value)
          }} 
           className='text-sm py-1 px-2 w-4/5  rounded border border-white' type="text"  placeholder='Design,dev,exc'/>
         </div>
        </div>
          <div className='w-1/2'>
            <h3>Description</h3>
          <textarea
           value={taskDescription}
          onChange={(e)=>{
            setTaskDescription(e.target.value)
          }}
            className='text-sm  w-[95%]  rounded border border-white' name="" id="" cols="30" rows="7"  ></textarea>
          <button className='bg-emerald-500 py-2 hover:bg-blue-600 px-1 rounded text-sm  w-[95%]'>Create Task</button>
          </div>
        
        </form>
      </div>
  )
}

export default CreateTask
