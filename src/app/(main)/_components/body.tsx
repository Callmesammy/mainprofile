"use client"
import  Cursor  from '@/components/Cursor';
import { useState } from 'react';
const MainBody = () => {
    const [isActive, setIsActive] = useState(false);


    return (
        <div className="w- flex px-2 overflo flex-col justify-between">
            <h1  onMouseOver={() => {setIsActive(true)}} onMouseLeave={() => {setIsActive(false)}} style={{fontFamily: 'Pilowlava', fontSize: "clamp(3rem, 26vw, 400px)"}} className="font-bold cursor-none  flex pilowlava shrink"> SAMO</h1>
            <Cursor isActive={isActive}/>
            <div className='px-4 w-full flex  text-xs font-semibold'>
                <span className=" w-sm flex flex-col">
                    <li>Front-end</li>
                    <li>Backend</li>
                    <li>DrzzleOrm</li>
                    <li>Shadcn</li>
                    <li>Postgress</li>
                    <li>TailwindCss</li>
                </span>
                <span className='gap- space-x-6 grid grid-cols-2 w-full '>
                    <span className='flex flex-col w-md'>
                    <li>SAY HELLO AT</li>
                    <li>samsonimoh17</li>
                    <li>[@gmail.com .. ]</li>
                    </span>
                    

                    <span className='flex flex-col w-md'>
                    <li>SAMSON MOSES </li>
                    <li>2025</li>
                    <li>Portfolio of work</li>
                    </span>
                </span>
            </div>
        </div>
      );
}
 
export default MainBody;