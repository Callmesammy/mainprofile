"use client"
import  Cursor  from '@/components/Cursor';
import { useState } from 'react';
const MainBody = () => {
    const [isActive, setIsActive] = useState(false);


    return (
        <div className="w-full flex px-2 overflow-hidden flex-col">
            <h1 onMouseOver={() => {setIsActive(true)}} onMouseLeave={() => {setIsActive(false)}} style={{fontFamily: 'Pilowlava'}} className=" cursor-none  flex pilowlava text-9xl lg:text-[400px] md:text-[240px]"> SAMO</h1>
            <Cursor isActive={isActive}/>

            <div className='px-4 flex w-3xl justify-between text-xs font-semibold'>
                <span>
                    <li>Front-end</li>
                    <li>Backend</li>
                    <li>DrzzleOrm</li>
                    <li>Shadcn</li>
                    <li>Postgress</li>
                    <li>Tailwindcss</li>
                    



                </span>
                <span className='gap-3 grid grid-cols-2 '>
                    <span>
                         <li>SAY HELLO AT</li>
                    <li>samsonimoh17@gmail.com</li>
                    <li>[ ....... ]</li>
                    </span>
                    

                    <span>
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