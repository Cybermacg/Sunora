import {motion} from "framer-motion"
import banknote from '../assets/banknote.svg'
import sprout from '../assets/sprout.svg'
import warranty from '../assets/shield-check.svg'
const Advantages = () => {


    const container ={
        hidden: {},
        show:{
            transition: {
                staggerChildren:0.7
            },
        },
    };


    const item ={
        hidden: {opacity: 0, y: 40},
        show: {opacity: 1, y: 0},
    };


  return(
    <section className="py-26 ">
        <div className="max-w-350 mx-auto items-center px-6 lg;px-12 flex flex-col">
            <div className='text-center'>
                <h1 className='text-[#895100] font-rope text-sm mb-5'>ADVANTAGES</h1>
                <h1 className='text-[#0F172A] font-space font-semibold text-3xl mb-10'>Experience the future of solar Power</h1>
            </div>

            <motion.div
             variants={container}
             initial ='hidden'
             whileInView="show"
             viewport={{once:false}}
             transition={{
                type:"spring",
                stiffness: 50,
                damping: 20,
                mass:1,
             }}
             className="grid grid-cols-1 md:grid-cols-3 gap-8" >

                <motion.div variants={item} className="bg-white p-8 rounded-2xl shadow-sm">

                    <div className='bg-[#FFF7ED] mb-10 w-12 h-12 flex items-center justify-center rounded-xl'>
                        <img src={sprout} alt='eco-frienly'/>
                    </div>

                    <h1 className='font-space mb-4 font-semibold'>Eco-Friendly</h1>

                    <p className='font-rope'>
                        Reduce your carbon footprint with
                        zero-emission energy produced
                        directly on your property.
                    </p>

                </motion.div>

                <motion.div variants={item} className="bg-white p-8 rounded-2xl shadow-sm">
                    <div className='bg-[#FFF7ED] w-12 h-12 flex items-center justify-center mb-10 rounded-xl'>
                        <img src={banknote} alt='cost-effective'/>
                    </div>

                    <h1 className='font-space font-semibold mb-4'>Cost Effective</h1>

                    <p className='font-rope'>
                        Lock in your energy rates and save
                        thousands on utility bills over the
                        lifetime of your system.
                    </p>

                </motion.div>

                <motion.div variants={item} className="bg-white p-8 rounded-2xl shadow-sm">
                    <div className='bg-[#FFF7ED] w-12 h-12 flex items-center justify-center mb-10 rounded-xl'>
                        <img src={warranty} alt='25 years warranty'/>
                    </div>

                    <h1 className='font-space font-semibold mb-4'>25-Year Warranty</h1>

                    <p className='font-rope'>
                        Enjoy peace of mind with our
                        industry-leading performance and
                        equipment guarantees.
                    </p>

                </motion.div>
            </motion.div>

        </div>
    </section>
  )   
}

export default Advantages