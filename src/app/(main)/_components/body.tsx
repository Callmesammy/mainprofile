"use client"
import  Cursor  from '@/components/Cursor';
import { useState } from 'react';


const MainBody = () => {
    const [isActive, setIsActive] = useState(false);


    return (
        <div className="w-full pb-2 flex px-2 overflow-hidden flex-col relative z-5">
          
            <div className="w-full h-3 bg-black hidden md:flex pt-5 absolute bottom px-4 -z-5"/>

            <h1  onMouseOver={() => {setIsActive(true)}} onMouseLeave={() => {setIsActive(false)}} style={{fontFamily: 'Pilowlava', fontSize: "clamp(3rem, 26vw, 400px)"}} className="font-bold cursor-none text-center flex pilowlava shrink z-10"> SAMO</h1>
            <Cursor isActive={isActive}/>
            <div className='text-xs grid grid-cols-3  z-15 text-center w-full items-center'>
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
            <div className="hidden md:block w-full h-full lg:-bottom-[130px] -bottom-[100px] absolute z-10">
 
 <iframe
src='https://my.spline.design/robotfollowcursorforlandingpage-5K7F3c47E3yx5sDu1U8EEMw7/' 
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