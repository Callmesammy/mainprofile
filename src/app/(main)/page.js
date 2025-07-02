"use client"

import { useEffect, useState } from 'react'
import MainBody from './_components/body'
import Play from '@/components/play'
import Smile from '@/components/smile'
import About from './_components/aboutme'
import SmoothScroll from '@/components/smoothScroll';
import Projecting from './_components/project/projects'
import Business from './_components/Business'





export default function Home() {
 
  const [loading, setLoading] = useState(false)
  useEffect(()=>{
    const timer = setTimeout(() => {
      setLoading(true)
    }, 3000);
    return ()=> clearTimeout(timer)
},[])
  return (
    <main className='flex w-full flex-col '>

{loading ? (
    <SmoothScroll>
      <div className=" overflow-hidden flex flex-col">

             <MainBody/>
 
       <section className="pt-5 flex ">
      <About/>      
     </section>
    <section className=" md:block w-full">
  <Projecting/>
      </section>
    </div>
    <section className="w-full h-[500px] lg:h-[700px] flex bg-[#f4f0ea] text-black">
      <Business/>
      </section>
    </SmoothScroll>
  ): (
  <div className='flex gap-2 w-full items-center h-screen  justify-center  '>
    <Play/>
    <Smile/>
  </div>
)}
    
    </main>
  )
}
