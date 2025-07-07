import Business from "../_components/Business";
import Projecting from "../_components/project/projects";

const Splin = () => {
    return (
        <div className="flex flex-col w-full z-5 h-full ">
                      <div className="block z-10 md:block w-full h-[600px] md:h-[650px] relative  ">
 
 <iframe
src='https://my.spline.design/tvatimedoor-DYmuxkKgB1BKmGhPoLe5E1EW/' 
width="100%"
height="100%"
allow="autoplay; fullscreen"
style={{ borderRadius: '16px' }}
/>
</div>
<div className="z-15 flex h-[400px] w-full absolute">
<h1 className="lg:text-9xl text-6xl ">Projects </h1>
<div className="z-15 flex h-[90px] -bottom-[200px]  md:-bottom-[280px] w-full absolute bg-black"/>

</div>
<div>
      <Projecting/>
    
    </div>
          <Business/>
    
        </div>
      );
}
 
export default Splin;