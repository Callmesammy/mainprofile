"use client"
import Project from '@/components/project'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

export default function Projecting() {
 const [isMobile, setisMobile] = useState(false)
   const projects = [
    {
      id: 1,
      title1: "Roadgum",
      title2: "website",
      src: "road.png", 
      link: "https://roadgum-au35.vercel.app/"
    },
    {
      id: 2,
      title1: "StudyLMS",
      title2: "Ai",
      src: "study.png",
      link: "https://studylms-5h6q.vercel.app/"
    },
    {
      id: 3,
      title1: "Bar Tipsy",
      title2: "GSap",
      src: "tipsy.png",
      link: "https://bartipsy.vercel.app/"
    },
    {
      id: 4,
      title1: "Portfolio",
      title2: "port",
      src: "port.png",
      link: "https://antilazig.netlify.app/"
    },
    {
      id: 5,
      title1: "Landing page",
      title2: "Hover",
      src: "biz.png", 
      link: "https://landing127.netlify.app/"
    }
  ]

  return (
    <main className="flex pt-7   mb-3 flex-col ">
              <div className="w-full items-center justify-center -z-5 p-2 px-8 bg-white text-black grid gap-2  md:hidden lg:hidden">
              <p className='bg-[#f4f0ea] text-black px-4'>Featured Work</p>
          {projects.map((docs, keys)=>(
            <Link href={docs.link} target="_blank" key={keys} className='gap-3 md:hidden lg:hidden h-[270px] space-y-3  rounded-md px-3   '>
                {docs.title1}
                <img src={docs.src} alt="images" fill className='object-fill gap-3   flex rounded-md hover:scale-105 ' />
            </Link>
          ))}
        </div>
        <div className='w-full  hidden md:block'>
          <h1 className="text-lg px-3"> Featured works</h1>
          {projects.map(project =>{
            return <Project project={project} key={project.id}/>
            
          })}
          </div>


    </main>
  )}