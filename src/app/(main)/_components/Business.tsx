"use client"

import  { ScrollTrigger } from "gsap/all";
import { useEffect, useRef } from "react";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger)
const Business = () => {
    const reft = useRef<HTMLDivElement | null> (null)
    const left = useRef(null)
    const right = useRef(null)


    useEffect(()=>{
    const tn = gsap.timeline({
        scrollTrigger: {
            trigger: reft.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    })
    tn.fromTo(right.current, {xPercent: 0}, {xPercent: 40}, 0)
    tn.fromTo(left.current, {xPercent: 0 }, {xPercent: -100}, 0)
    return () => tn.kill(); // clean up if component unmounts

    },[])
    return (
        <div ref={reft} className="w-full  justify-center pt-5 flex h-full items-center overflow-hidden flex-col">
            <div className=" w-[100%] flex flex-col overflow-x-visible">
        <h1 ref={right} className="  text-center text-[8vw] whitespace-nowrap flex font-bold">Lets Talk / Lets Talk / Lets Talk / Lets Talk</h1>    
        </div>

        <div className=" w-[100%] flex flex-col overflow-x-visible">

        <h1 ref={left} className=" whitespace-nowrap text-center text-[15vw] flex font-bold text-gray-500 ">Lets Talk / Lets Talk / Lets Talk / Lets Talk / Lets Talk / Lets Talk / Lets Talk</h1>    

                </div>
       
        </div>
      );
}
 
export default Business;