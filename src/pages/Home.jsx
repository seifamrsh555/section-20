
import { useState } from 'react'
import { FaPlusCircle } from 'react-icons/fa'
import { TbHomeSignal } from 'react-icons/tb'

export default function Home() {
    const[num ,setNum] = useState(0);

  return (
    <div className='min-h-screen flex flex-col gap-20 items-center justify-center bg-[#eee] '>
        <TbHomeSignal className='text-8xl font-bold ' />
        <div className='flex flex-col gap-4 justify-center items-center  bg-cyan-200 p-12 border rounded-2xl'>
            <span className='text-3xl font-bold'>
                {num}
            </span>
            <button onClick={() =>{
                setNum((prev) => prev +99);
                setNum((prev) => prev +102323121212);
                setNum((prev) => prev +11121233373737373);
                setNum((prev) => prev +1900);
            }} className='flex items-center justify-center text-4xl cursor-pointer '><FaPlusCircle/></button>
        </div>
    </div>
  )
}
