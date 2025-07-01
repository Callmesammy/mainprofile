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
      title1: "Jomor",
      title2: "Design",
      src: "jomor_design.jpeg"
    },
    {
      id: 2,
      title1: "La",
      title2: "Grange",
      src: "la_grange.jpeg"
    },
    {
      id: 3,
      title1: "Deux Huit",
      title2: "Huit",
      src: "deux_huit_huit.jpeg"
    },
    {
      id: 4,
      title1: "Nothing",
      title2: "Design Studio",
      src: "nothing_design_studio.png"
    },
    {
      id: 5,
      title1: "Mambo",
      title2: "Mambo",
      src: "mambo_mambo.jpeg"
    }
  ]

  return (
    <main className="flex pt-7   mb-3 flex-col">
              <div className="w-full items-center justify-center -z-5 p-2 px-8 bg-white text-black grid gap-2  md:hidden lg:hidden">
              <p className='bg-[#f4f0ea] text-black px-4'>Featured Work</p>
          {projects.map((docs, keys)=>(
            <Link href={"/"} key={keys} className='gap-3 md:hidden lg:hidden h-[250px] space-y-3  rounded-md px-3   '>
                {docs.title1}
                <img src={docs.src} alt="images" width={200} height={120} className='object-fill gap-3   flex rounded-md hover:scale-105 ' />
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