import Image from "next/image";
import { BsFillSendArrowUpFill } from "react-icons/bs";
import { FaGithubAlt, FaLinkedin } from "react-icons/fa6";
import Business from "../_components/Business";

const Contact = () => {
    return (
        <div className="w-full h-full flex flex-col">
              <div className="block z-10 md:block w-full h-screen md:h-[650px] relative  ">
<div className="w-full h-full absolute flex items-center justify-center z-10">
    <Image src="/about.jpeg" alt="image" width={200} height={130} className="object-cover animate-pulse rotate-9 absolute rounded-full"/>
    </div>
 
 <iframe
src='https://my.spline.design/chips-BeNBvHJQQ17FgBsH3a5RedEw/' 
width="100%"
height="100%"
allow="autoplay; fullscreen"
style={{ borderRadius: '16px' }}
/>

</div>
<div className="z-15 flex h-[400px] w-full absolute">
<h1 className="lg:text-9xl text-6xl text-black ">Contact </h1>
<div className="z-15 flex  flex-col h-[100px] md:-bottom-[250px] -bottom-[220px]   w-full absolute bg-[#F4F0EA]">
    <a href="mailto:samsonimoh17@gmail.com" target="_blank" className="text-black justify-center flex w-full pt-2 text-2xl items-center gap-2"> <BsFillSendArrowUpFill />
    samsonimoh17@gmail.com</a>
    
<div className="flex gap-3 justify-center w-full ">
        <a
    href={"https://www.linkedin.com/in/samson-moses-0a8025145/"}
    target="_blank"
    rel="noopener noreferrer" className="rounded-full p-3 flex gap-2 font-bold text-blue-400 items-center ">
        <FaLinkedin className="size-7 hover:scale-105 transition-transfrom duration 500"/>
    Linkedin
    </a>
    <a
    href={"https://github.com/Callmesammy"}
    target="_blank"
    rel="noopener noreferrer" className=" font-bold text-black flex gap-2 rounded-full p-3 w-32 items-center ">
       <FaGithubAlt className="size-7 hover:scale-105 transition-transfrom duration 500" />
        Github

    </a>
        </div>
    </div>
 
</div>
               <Business/>

        </div>
      );
}
 
export default Contact;