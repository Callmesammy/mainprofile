"use client"
import  Cursor  from '@/components/Cursor';
import { useState } from 'react';
const MainBody = () => {
    const [isActive, setIsActive] = useState(false);


    return (
        <div className="w-full flex px-2 overflo flex-col justify-between">
            <h1  onMouseOver={() => {setIsActive(true)}} onMouseLeave={() => {setIsActive(false)}} style={{fontFamily: 'Pilowlava', fontSize: "clamp(3rem, 26vw, 400px)"}} className="font-bold cursor-none  flex pilowlava shrink"> SAMO</h1>
            <Cursor isActive={isActive}/>

            <div className='px-4 lg:w-full flex w-3xl justify-between text-xs font-semibold'>
                <span>
                    <li>Front-end</li>
                    <li>Backend</li>
                    <li>DrzzleOrm</li>
                    <li>Shadcn</li>
                    <li>Postgress</li>
                    <li>Tailwindcss</li>
                    



                </span>
                <span className='gap-3 space-x-6 grid md:grid-cols-2 '>
                    <span className=''>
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