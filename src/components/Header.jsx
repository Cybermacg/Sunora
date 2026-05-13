import { useState } from "react"
import { motion, AnimatePresence } from 'framer-motion'
const Header = () => {


    const [isOpen, setIsOpen] = useState(false);

  

     const navLinks = [
        { id: 1, text: "Solutions"},
        { id: 2, text: "Technology"},
        { id: 3, text: "About"},
        { id: 4, text: "Sustainability"},
    ];

    const mobileNavLink = [
        {id:5, text: "solutions"},
        {id:6, text: "Technology"},
        {id:7, text: "About"},
        {id:8, text: "Sustainability"},
        {id:9, text: "Get started"}
    ]

    const toggleMenu = () => {
        setIsOpen((!isOpen));
    }


    const listVariants = {
       hidden: {},
       visible: {
       transition: {
       staggerChildren: 0.2,  // each li waits 0.12s after the previous
        }
    },
    exit: {
      transition: {
      staggerChildren: 0.06,
      staggerDirection: -1,   // exit in reverse order (optional, looks clean)
    }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
    exit:    { opacity: 0, y: 10, transition: { duration: 0.2 } }
 }



    return(

    

        <div className="w-[100%] z-50 sticky bg-white/20 backdrop-blur-3xl top-0 flex justify-center shadow-sm">
            <nav className=" w-full sticky top-0 align-middle text-[#0F172A] font-space py-5 px-6 lg:px-12 flex flex-row items-center justify-between lg:max-w-350 ">
                <div>
                    <h1 className="font-bold tracking-tighter text-xl">SUNORA</h1>
                </div>

                <div>
                    <ul className="flex flex-row gap-5">
                        {navLinks.map((item) =>{

                            return <li className="cursor-pointer hidden md:flex hover:text-[#F97316] hover:underline " key={item.id}>{item.text}</li>
                        })}
                    </ul>
                </div>

                <div>
                    <button className="bg-[#FF9E1B] hidden md:block text-[#673C00] px-5 py-1 rounded-4xl ">Get Started</button>
                </div>

                <button onClick={toggleMenu} className="md:hidden block">
    

                    {isOpen ? 'Close Menu' : 'Open Menu'}

                </button>

                <AnimatePresence>
                {
                    isOpen &&(
                        <motion.ul 
                        className="absolute right-0 z-10 bg-white/20 p-5  mt-57 backdrop-blur-3xl"
                        variants={listVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        >
                            {
                                mobileNavLink?.map((item) => {
                                    return <motion.li className="md:hidden" key={item.id}
                                      initial={{ opacity: 0, y: 20 }}
                                         animate={{ opacity: 1, y: 0 }}
                                         variants={itemVariants}
                                         >
                                        {item.text}</motion.li>
                                })
                            }
                        </motion.ul>
                    )
                }
                </AnimatePresence>


            </nav>
    
        </div>

        
    )


}

export default Header;