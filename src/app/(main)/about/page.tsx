import Image from "next/image";
import About from "../_components/aboutme";
import { Separator } from "@/components/ui/separator";
import { FaLinkedin } from "react-icons/fa6";
import { FaGithubAlt } from "react-icons/fa6";
import Business from "../_components/Business";

const certs=[
    {
        id: 1,
        name: "Full-Stack cert", 
        image: "/cert.png", 
        link:  "https://www.coursera.org/account/accomplishments/verify/A553QD97UEQX"
    },
    {
        id: 2,
        name: "Full-Stack cert", 
        image: "/cert1.png", 
        link:  "https://www.coursera.org/account/accomplishments/verify/6VFKK53Q6DVB"
    },
    {
        id: 3,
        name: "Full-Stack cert", 
        image: "/cert2.png", 
        link:  "https://www.coursera.org/account/accomplishments/verify/F83ATS4BEXXZ"
    },
]

const AboutPage = () => {
    return (  
        <div className="w-full flex flex-col relative ">
        <About/>
       
       <div className="pt-6 space-y-4 flex-col w-full h-full flex px-3">
        <h1 className="text-2xl font-semibold"> Certifications</h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-2 w-full">
        {certs.map((dt) => (
  <a
    key={dt.id}
    href={dt.link}
    target="_blank"
    rel="noopener noreferrer"
    className="z-10 transition-transform duration-300 overflow-hidden rounded-md border border-dashed h-[300px] hover:scale-105 flex cursor-pointer relative"
  >
    <Image
      src={dt.image}
      alt="images"
      fill
      className="object-cover pointer-events-none"
    />
    <div className="absolute top-2 left-2 p-2 rounded-full text-xs bg-black text-white">
      {dt.name}
    </div>
  </a>
))}

        </div>
        <Separator/>
        <div className="flex gap-3 ">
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
    rel="noopener noreferrer" className=" font-bold text-white flex gap-2 rounded-full p-3 w-32 items-center ">
       <FaGithubAlt className="size-7 hover:scale-105 transition-transfrom duration 500" />
        Github

    </a>
        </div>
       </div>
               <Business/>

        </div>
    );
}
 
export default AboutPage;