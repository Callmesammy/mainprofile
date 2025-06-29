"use client"

import { useEffect, useState } from 'react'
import MainBody from './_components/body'
import Play from '@/components/play'
import Smile from '@/components/smile'
import About from './_components/aboutme'
import styles from './page.module.css'
import dynamic from 'next/dynamic';
import SmoothScroll from '@/components/smoothScroll';
import Projects from '@/components/projects';

const Earth = dynamic(() => import('@/components/earth'), {
  ssr: false,
  loading: () => <img src="/assets/placeholder.png"></img>
})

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
     <main className={` ${styles.main} flex flex-col`}>
      <Earth/>
      <Projects/>     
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
