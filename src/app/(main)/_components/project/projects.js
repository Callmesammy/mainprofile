"use client"
import Project from '@/components/project'
import Link from 'next/link'
import { useState } from 'react'

export default function Projecting() {
 const [isMobile, setisMobile] = useState(false)
   const projects = [
    {
      title1: "Jomor",
      title2: "Design",
      src: "jomor_design.jpeg"
    },
    {
      title1: "La",
      title2: "Grange",
      src: "la_grange.jpeg"
    },
    {
      title1: "Deux Huit",
      title2: "Huit",
      src: "deux_huit_huit.jpeg"
    },
    {
      title1: "Nothing",
      title2: "Design Studio",
      src: "nothing_design_studio.png"
    },
    {
      title1: "Mambo",
      title2: "Mambo",
      src: "mambo_mambo.jpeg"
    }
  ]

  return (
    <main className="flex pt-7 px-3  mb-3 flex-col">

              <div className="w-full items-center justify-center -z-5 p-2 px-8 bg-white text-black grid gap-2  md:hidden lg:hidden">
              <p className='bg-white text-black px-4'>Featured Work</p>
          {projects.map((docs, keys)=>(
            <Link href={"/"} key={keys} className='gap-3 md:hidden lg:hidden h-[250px] space-y-3  rounded-md px-3   '>
                {docs.title1}
                <img src={docs.src} alt="images" fill className='object-fill w-72 gap-3   flex rounded-md hover:scale-105 cursor-pointer' />
            </Link>
          ))}
        </div>

      <div className="h-[10%] hidden md:block w-full space-y-8 bg-white text-black items-center justify-center">
        <p>Featured Work</p>
          {
            projects.map((project)=> {
            return    < Project project={project}/>


            }
            
            ) 
          }
      </div>
    </main>
  )
}