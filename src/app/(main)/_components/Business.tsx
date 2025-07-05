"use client";

import { ScrollTrigger } from "gsap/all";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ShinyButton } from "@/components/magicui/shiny-button";

gsap.registerPlugin(ScrollTrigger);

export const dynamic = "force-dynamic";
const Business = () => {
  const reft = useRef<HTMLDivElement | null>(null);
  const left = useRef(null);
  const right = useRef(null);

  useEffect(() => {
    const tn = gsap.timeline({
      scrollTrigger: {
        trigger: reft.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
    tn.fromTo(right.current, { xPercent: 0 }, { xPercent: 40 }, 0);
    tn.fromTo(left.current, { xPercent: 0 }, { xPercent: -100 }, 0);
  }, []);
  return (
    <div
      ref={reft}
      className=" h-[510px] lg:h-[700px]  bg-[#f4f0ea] text-black w-full  justify-center pt-2 space-y-5   items-center overflow-hidden flex relative flex-col"
    >
      <a href="mailto:samsonimoh17@gmail.com?subject=Hello&body=I wanted to reach out about..."> 

      <ShinyButton className="border border-black font-bold p-4 w-42 md:w-62 rounded-full">
    Contact
      </ShinyButton>
      </a>

      <div className=" w-[100%] flex flex-col overflow-x-visible">
        <h1
          ref={right}
          className="  text-center text-[8vw] whitespace-nowrap flex font-bold"
        >
          Lets Talk / Lets Talk / Lets Talk / Lets Talk / Lets Talk / Lets Talk
        </h1>
      </div>

      <div className=" w-[100%] flex flex-col overflow-x-visible">
        <h1
          ref={left}
          className=" whitespace-nowrap text-center text-[15vw] flex font-bold text-gray-500 "
        >
          Lets Talk / Lets Talk / Lets Talk / Lets Talk / Lets Talk / Lets Talk
          / Lets Talk
        </h1>
      </div>
      <div className="text-xs grid grid-cols-3  text-center w-full bottom-10 absolute">
        <span className="flex w-full flex-col  ">
          <li>Full-stack</li>
          <li>DrzzleOrm</li>
          <li>GSap</li>
        </span>

        <span className=" flex w-full flex-col ">
          <li>SAY HELLO AT</li>
          <li>samsonimoh17</li>
          <li>[ @gmail.com... ]</li>
        </span>

        <span className="flex flex-col w-full ">
          <li>SAMSON MOSES </li>
          <li>2025</li>
          <li>Portfolio of work</li>
        </span>
      </div>
    </div>
  );
};

export default Business;
