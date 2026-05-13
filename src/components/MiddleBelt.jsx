import { text } from "motion/react-client"
import { useState } from "react"

const MiddleBelt = () =>{

    const [leaders, setLeaders] = useState(
        [
            {id:1, text:"TERRA"},
            {id:2, text:"LUMINA"},
            {id:3, text:"AETHER"},
            {id:4, text:"SOLSTICE"},
            {id:5, text:"ORION"},
        ]
    )


    return(

        <section className="mt-80 py-12 md:mt-150 lg:-mt-50 bg-white flex items-center justify-center">
            <div className=" flex flex-col items-center gap-10">
                <div className="">
                    <h1 className="text-[15px] text-[#94A3B8]">TRUSTED BY INDUSTRY LEADERS</h1>
                </div>

                <div className=" px-8">
                    <ul className=" flex flex-wrap font-extrabold text-[#0F172A] font-rope opacity-60 text-[24px] gap-12 justify-between lg:gap-20">
                        {leaders.map((item) =>{
                            return(
                                <li key={item.id}>{item.text}</li>
                            )
                        })}
                    </ul>
                </div>
            </div>
        </section>
    )
} 

export default MiddleBelt;