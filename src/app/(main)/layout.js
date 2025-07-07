import Header from "@/components/header/header";


const mainDC = ({children}) => {
    return ( 
        <div className='flex flex-col w-full '>
            <Header/>
        <main className="pt-[40px] md:pt-[60px] ">
                        {children}

        </main>
        </div>
     );
}
 
export default mainDC;