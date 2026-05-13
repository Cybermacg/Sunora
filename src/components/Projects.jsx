import commercialSolar from '../assets/commercialSolarStation.webp'
import residentialSolar from '../assets/residentialSolarStation.webp'
import solarCleaning from '../assets/solarCleaning.webp'
import energyStorage from '../assets/solarPowerStation.png'
import moveUpRight from '../assets/move-up-right.svg'

const Projects = () => {
    return(
        <section className=" py-10 w-full   px-6 lg:px-12 flex flex-col items-center bg-[#020617]">
            <div className="mx-auto w-full lg:max-w-320 lg:px-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
                    <div>
                        <p className="font-rope text-[12px]  text-[#FB923C]">EXPERTISE</p>
                        <h1 className="font-space font-semibold text-[38px] text-white">Our Solutions</h1>
                    </div>
                    <div>
                        <h1 className=" max-w-sm font-rope text-[16px] text-[#94A3B8]"> 
                            From residential rooftops to massive industrial
                            arrays, we provide end-to-end solar infrastructure.
                        </h1>
                    </div>
                </div>
                <div className="grid gap-6 grid-cols-1 grid-rows-4 md:grid-rows-2 md:grid-cols-2 lg:grid-cols-2 ">
                    <div className="bg-white relative overflow-hidden rounded-3xl   h-80">
                        <img className='w-full h-full object-cover  rounded-3xl' loading='lazy' src={commercialSolar} alt='a commercial solar station project' />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-800 via-slate-900/20 to-transparent"></div>
                        <div className='absolute flex flex-col gap-3 p-5 bottom-0 left-0 p-8'>
                            <h1 className='font-space  text-white'>Commercial</h1>
                            <p className='font-rope text-[#CBD5E1] '>Scalable energy systems for offices and warehouses.</p>
                            <div className='flex items-center text-white gap-2'>
                                <h1 className='font-rope text-[#FB923C]'><a href='#'>View Project</a></h1>
                                <img className='h-4' src={moveUpRight}/>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white relative overflow-hidden rounded-3xl  h-80">
                        <img className='w-full h-full object-cover rounded-xl ' loading='lazy' src={residentialSolar} alt='a residential solar station'/>
                         <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent"></div>
                          <div className='absolute flex flex-col gap-3 p-5 bottom-0 left-0 p-8'>
                            <h1 className='font-space  text-white'>Residential</h1>
                            <p className='font-rope text-[#CBD5E1] '>Custom solar designs for modern family homes.</p>
                            <div className='flex items-center text-white gap-2'>
                                <h1 className='font-rope text-[#FB923C]'><a href='#'>View Project</a></h1>
                                <img className='h-4' src={moveUpRight}/>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white relative overflow-hidden rounded-3xl h-80">
                        <img className='w-full h-full object-cover'loading='lazy' src={solarCleaning} alt='solar station preventive maintenance'/>
                         <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent"></div>
                          <div className='absolute flex flex-col gap-3 p-5 bottom-0 left-0 p-8'>
                            <h1 className='font-space  text-white'>Maintenance</h1>
                            <p className='font-rope text-[#CBD5E1] '>Ongoing support and efficiency services</p>
                            <div className='flex items-center text-white gap-2'>
                                <h1 className='font-rope text-[#FB923C]'><a href='#'>View Project</a></h1>
                                <img className='h-4' src={moveUpRight}/>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white relative overflow-hidden rounded-3xl h-80">
                        <img className='w-full h-full object-cover'loading='lazy' src={energyStorage} alt='lithuim batteries'/>
                         <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent"></div>
                          <div className='absolute flex flex-col gap-3 bottom-0 left-0 p-8'>
                            <h1 className='font-space  text-white'>Energy Storage</h1>
                            <p className='font-rope text-[#CBD5E1] '>Smart battery solutions for 24/7 power independence</p>
                            <div className='flex items-center text-white gap-2'>
                                <h1 className='font-rope text-[#FB923C]'><a href='#'>View Project</a></h1>
                                <img className='h-4' src={moveUpRight}/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Projects;