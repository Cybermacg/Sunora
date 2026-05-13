const Footer = () => {
    return(
        <section className="py-10 w-full flex flex-col items-center bg-[#0F172A] sticky p-6 lg:12">

            <div className="w-full max-w-350 flex flex-row justify-between items-center">
                <h1 className="font-space text-white">SUNORA</h1>
                <p className=" max-w-sm font-space text-sm text-white">ENERGY
                </p>
            </div>

            <div className="ring-[#64748B] w-[80%]"></div>

            <div className="p-6 w-full flex items-center justify-center">
                <h1 className="text-[#64748B] font-space">
                    © 2024 Sunora Energy. All rights reserved.
                </h1>
            </div>

        </section>
    )
}
export default Footer;