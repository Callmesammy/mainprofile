"use client"

import { useEffect, useState } from 'react'
import MainBody from './_components/body'
import Play from '@/components/play'
import Smile from '@/components/smile'
import About from './_components/aboutme'
import SmoothScroll from '@/components/smoothScroll';


export default function Home() {
  const [loading, setLoading] = useState(false)
  useEffect(()=>{
    const timer = setTimeout(() => {
      setLoading(true)
    }, 3000);
    return ()=> clearTimeout(timer)
},[])
  return (
    <main className='flex w-full flex-col mb-3'>

{loading ? (
    <SmoothScroll>
      <div className="w-full flex flex-col">
  
       <section>
      <MainBody/>
      
     </section>
     <section>
      <About/>      
     </section>
     <main >
        
     </main>
    </div>
    </SmoothScroll>
  ): (
  <div className='flex gap-2 w-full items-center h-screen justify-center'>
    <Play/>
    <Smile/>
  </div>
)}
    
    </main>
  )
}
