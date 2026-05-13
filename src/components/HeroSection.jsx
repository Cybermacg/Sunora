import {ArrowRight} from "lucide-react"
import zap from '../assets/zap.svg'
import image1 from '../assets/image1.png'
const HeroSection = () =>{

    return(

        <section className="w-full h-screen">

            <div className=" max-w-350 mx-auto p-6 mt-10 gap-5 grid grid-cols-1 lg:grid-cols-2 lg:p-12">

                <div className=" flex flex-col gap-5 z-10">

                    <span className="text-[#895100] font-rope">
                        SUSTAINABILITY FIRST
                    </span>

                    <div className="text-[#0F172A] leading-tight font-space font-extrabold text-6xl lg:text-6xl ">
                        <h1>Power your Future</h1>
                        <h1>with Clean Solar</h1>
                        <h1>Energy</h1>
                    </div>

                    <div className="text-[#544434] text-[20px]">
                        <p>Experience the next generation of energy independence with high</p>
                        <p>efficiency solar solutions tailored for modern living and commercial excellence</p>
                    </div>

                    <div className=" flex gap-5">
                        <button className="flex w-50 px-10 py-5 text-white font-rope rounded-4xl gap-2 bg-[#895100]">Free Quote<ArrowRight/></button>
                        <button className="w-50 px-10 py-5 text-[#221A12] border rounded-4xl font-rope border-[#877462] hover:bg-[#895100] hover:text-white">How it Works</button>
                    </div>
                </div>


                <div className=" relative ">
                    <div className="aspect-[4/5] lg:aspect-square relative overflow-hidden ">

                        <div className=" absolute bg-white/20 top-0 left-5 backdrop-blur-md w-[200px] py-5 shadow-lg rounded-2xl px-5 lg:block">
                            <div className="flex gap-2">
                                <div className="bg-[#FFEDD5] flex p-2 rounded-xl">
                                    <img src={zap} alt="zap-icon"/>
                                </div>

                                <div>
                                    <p className="text-[#ffffff] font-rope">Efficiency Rate</p>
                                    <h1 className="text-[#ffffff] font-space">98.4%</h1>
                                </div>
                            </div>
                        </div>

                        <img src={image1} className=" w-full h-full block " alt="hero-image" />
                    </div>
                </div>
            </div>


        </section>

    )
    
}

export default HeroSection;