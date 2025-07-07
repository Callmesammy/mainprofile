"use client"

import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { SplitText } from "gsap/SplitText";
import { Kaushan_Script } from "next/font/google";
import { useEffect } from "react";


const kaushan = Kaushan_Script({
  weight: "400",
  subsets: ['latin'],
});

gsap.registerPlugin(ScrollTrigger, SplitText)
const About = () => {
    useEffect(()=>{
    const timeln = new SplitText(".txt", {type: "lines"})
     
      const tmln = gsap.timeline({
        scrollTrigger: {
          trigger: timeln.lines, 
          start: "top 80%", 
          toggleActions: "play none none reverse"
        }
      })
      tmln.from(timeln.lines, {yPercent: 100, ease: "expo.out", duration: 1, opacity: 0, stagger: 0.09})
    },[])
  return (
    <div className={` relative lg:rounded-tl-[400px] lg:rounded-br-[600px]  shadow-md text-md md:text-xl pt-12 items-center  h-[500px] md:h-[700px] p-2 flex-col px-10 w-full grid grid-cols-2 pb-3 -z-5 bg-[#f4f0ea] text-black gap-2 ${kaushan.className}`}>
          <div className={`  border-4 border-dashed border-[#3E245A] absolute lg:rounded-tl-[400px] w-full lg:rounded-br-[600px]  shadow-md  h-full   -z-5 t `}/>

      <h1 className=" txt doc flex font-bold items-center justify-center md:text-7xl text-3xl"> About </h1>

      <p
        className="txt w-full justify-end lg:text-3xl items-end  "
      >
        Hey! I'm Samson, A passionate and versatile software engineer with strong skills in
        full-stack development, UI/UX, and modern web technologies. I enjoy
        building smooth, scalable applications using tools like Next.js,
        Tailwind CSS, Supabase, and Drizzle ORM. 
      </p>

      <p className="txt md:text-3xl">Whether it's crafting intuitive user interfaces or architecting scalable backend systems, 
    I love bringing ideas to life through code. I'm constantly learning and exploring new tools 
    to improve my workflow and deliver better digital products.
   </p> 


    </div>
  );
};

export default About;
