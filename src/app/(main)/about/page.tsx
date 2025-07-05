import Image from "next/image";
import About from "../_components/aboutme";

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
        image: "/cert.png", 
        link:  "https://www.coursera.org/account/accomplishments/verify/6VFKK53Q6DVB"
    },
    {
        id: 3,
        name: "Full-Stack cert", 
        image: "/cert.png", 
        link:  "coursera.org/account/accomplishments/verify/F83ATS4BEXXZ"
    },

]
const AboutPage = () => {
    return (  
        <div className="w-full flex flex-col relative -z-5">
        <About/>
       
       <div className="pt-3 flex px-3">
        <h1 className="text-2xl font-semibold"> Certifications</h1>
       </div>
        </div>
    );
}
 
export default AboutPage;