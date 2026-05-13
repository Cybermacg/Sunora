import solarEnergy from '../assets/solar-energy.jpg'
import blackEngineers from '../assets/blackengineers.jpg'
import  History from '../assets/history.svg'
import rightArrow from '../assets/chevron-right.svg'
const WhoWeAre =() =>{

    return(
        <section className="py-26 flex items-center justify-center">
            <div className="max-w-350  grid grid-cols-1 px-6 lg:px-12 lg:grid-cols-2 gap-20">
                <div className="grid grid-cols-2 gap-4 items-start">
                    
                    <div className="space-y-4 pt-10">
                        <div className="aspect-square rounded-3xl overflow-hidden">
                            <img className='w-full h-full object-cover' src={solarEnergy} alt='solar energy captured by solar panels'/>
                        </div>
                        <div className="bg-[#8B5E00] p-8 rounded-3xl h-48 "></div>
                    </div>

                    <div className="space-y-4">
                        <div className="bg-[#0F172A] P-8 rounded-3xl h-48"></div>
                        <div className="aspect-[4/5] rounded-3xl overflow-hidden">
                            <img className='h-full w-full object-cover' src={blackEngineers} alt='solar engineers inspecting solar panels'/>
                        </div>
                    </div>
                </div>
                
                <div className=" px-6 flex flex-col gap-4 py-5 lg:px-12">

                    <p className='font-rope text-[#895100]'>WHO WE ARE</p>

                    <div className='font-space'>
                        <h1 className='text-[40px] font-semibold'>Pioneering Energy</h1>
                        <h1 className='text-[40px] font-semibold'>Independence Since 2015</h1>
                    </div>

                    <div>
                        <p className='font-rope text-[#475569] text-[18px]'>
                            Sunora Energy was founded with a single mission: to make clean
                            energy accessible to everyone. We combine engineering excellence
                            with a customer-first approach to deliver solar solutions that actually
                            work.             
                        </p>
                    </div>

                    <div className='py-5 flex flex-row gap-4'>
                        <div className='h-10 w-10 rounded-[50%] flex items-center justify-center bg-[#FCEBDD] '>
                            <img src={History} alt='history'/>
                        </div>

                        <div>
                            <h1 className='font-space font-semibold'>12Y+ Experience</h1>
                            <p className='text-[#64748B] text-[14px]'>Decades of combined engineering expertise</p>
                        </div>
                    </div>

                    <div>
                        <button className='bg-[#0F172A] text-white text-[14px] font-rope flex px-8 py-4 rounded-4xl'>
                            Learn More About Us
                            <img src={rightArrow} alt='arrow right'/>
                        </button>
                    </div>
                </div>
            </div>
            

        </section>
    )
}

export default WhoWeAre;