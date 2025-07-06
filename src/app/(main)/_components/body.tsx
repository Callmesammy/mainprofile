"use client"
import { useState } from 'react';


const MainBody = () => {
    const [isActive, setIsActive] = useState(false);


    return (
        <div className="w-full relative pb-3  flex bg-black overflow-hidden flex-col z-5 h-full">
           
          
            <div className="w-full h-3 bg-black hidden md:flex pt-5 absolute bottom px-4"/>

            <h1   style={{fontFamily: 'Pilowlava', fontSize: "clamp(3rem, 26vw, 400px)"}} className="font-bold cursor-none text-center flex pilowlava shrink"> SAMO</h1>
            <div className='text-xs grid grid-cols-3  text-center w-full items-center z-15'>
            <span className="flex w-full flex-col -z-5 ">
                    <li>Full-stack</li>
                    <li>DrzzleOrm</li>
                    <li>Gsap</li>
                </span>

                    <span className=' flex w-full flex-col -z-5'>
                    <li>SAY HELLO AT</li>
                    <li>samsonimoh17</li>
                    <li>[ @gmail.com... ]</li>
                    </span> 

                <span className="flex  flex-col w-full -z-5">
                    <li>SAMSON MOSES </li>
                    <li>2025</li>
                    <li>Portfolio of work</li>
                    </span>
            </div>

            <div className="hidden md:block w-full h-[500px]  -bottom-[150px] absolute z-10">
 
 <iframe
src='https://my.spline.design/robotfollowcursorforlandingpage-PBFHNkeWiwHzCLfVMiGXcHZy/' 
width="100%"
height="100%"
allow="autoplay; fullscreen"
style={{ borderRadius: '16px' }}
/>
</div>

        </div>
      );
}
 
export default MainBody;