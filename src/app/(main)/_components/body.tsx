"use client"
import  Cursor  from '@/components/Cursor';
import { useState } from 'react';


const MainBody = () => {
    const [isActive, setIsActive] = useState(false);


    return (
        <div className="w-full flex px-2 overflow-hidden flex-col">
            <div className="w-full h-3 bg-black hidden md:flex pt-5 absolute bottom px-4 -z-5"/>

            <h1  onMouseOver={() => {setIsActive(true)}} onMouseLeave={() => {setIsActive(false)}} style={{fontFamily: 'Pilowlava', fontSize: "clamp(3rem, 26vw, 400px)"}} className="font-bold cursor-none text-center flex pilowlava shrink"> SAMO</h1>
            <Cursor isActive={isActive}/>
            <div className='text-xs grid grid-cols-3  text-center w-full items-center'>
            <span className="flex w-full flex-col -z-5 ">
                    <li>Full-stack</li>
                    <li>DrzzleOrm</li>
                    <li>TailwindCss</li>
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
        </div>
      );
}
 
export default MainBody;