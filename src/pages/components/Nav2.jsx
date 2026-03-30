import React from 'react'
import { useNavigate } from 'react-router-dom'

const Nav2 = () => {
   const navgiate= useNavigate()
  return (
    <div className='flex justify-evenly bg-blue-700 text-white items-center'>
        <><button className='text-sm h-8 bg-red-400 border border-white font-bold p-2 rounded-xl my-2 flex items-center
         active:scale-95 transition duration-200' 
         onClick={()=>{
            navgiate('/')
         }}
         >Home</button></>
         {/* <Link button to={'/'}  className='text-sm h-8 bg-red-400 border border-white font-bold p-2 rounded-xl my-2 flex items-center active:scale-95 transition duration-200'> hOmepage</Link> */}
          <><button className='text-sm h-8 bg-red-400 border border-white font-bold p-2 rounded-xl my-2 flex items-center
           active:scale-95 transition duration-200'
           onClick={()=>{
            navgiate(-1)
           }}>back</button></>
  <><button className='text-sm h-8 bg-red-400 border border-white font-bold p-2 rounded-xl my-2 flex items-center 
  active:scale-95 transition duration-200'
   onClick={()=>{
    navgiate(+1)
   }}>Next</button></>

    </div>
  )
}

export default Nav2