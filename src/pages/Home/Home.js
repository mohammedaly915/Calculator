import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const navigate= useNavigate()
  return (
    <div className='grid grid-cols-3 gap-5 place-items-center w-full h-[100vh]'>
        <div className='bg-blue-500 p-[30px] rounded cursor-pointer' onClick={()=>navigate("/income")}>الدخل</div>
        <div className='bg-red-500 p-[30px] rounded cursor-pointer' onClick={()=>navigate("/expenses")}>الصرف</div>
        <div className='bg-green-500 p-[30px] rounded cursor-pointer'>المحفظة</div>
    </div>
  )
}

export default Home