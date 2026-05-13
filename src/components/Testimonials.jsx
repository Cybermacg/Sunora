import { StarIcon } from '@heroicons/react/24/solid'
const Testimonials = () => {


    return(
        <section className="pt-10 flex flex-col items-center justify-center">

            <div className='max-w-sm flex flex-col items-center justify-center'>
                <h1 className='text-[#895100] mb-5 font-rope text-sm font-bold'>VOICES OF CHANGE</h1>
                <h1 className='text-[#0F172A] mb-5 font-space'>What our clients say</h1>
            </div>
            <div className="max-w-320 flex flex-col mb-10 md:flex-row px-6 lg:px-12 gap-5 lg:flex-row">
                <div className='p-8 ring flex bg-[#0F172A] flex-col rounded-2xl gap-5'>

                    <div className='flex '>
                        <StarIcon className='size-6 text-[#FB923C]'/>
                        <StarIcon className='size-6 text-[#FB923C]'/>
                        <StarIcon className='size-6 text-[#FB923C]'/>
                        <StarIcon className='size-6 text-[#FB923C]'/>
                        <StarIcon className='size-6 text-[#FB923C]'/>
                    </div>

                    <div className='max-w-sm text-[#E2E8F0] font-rope'>
                        <p>
                            Sunora transformed our hub.
                             We saw a 40%
                            reduction in energy costs within the
                            first quarter. Highly recommended!
                        </p>
                    </div>

                    <div>
                        <h1 className='text-white'>Mr Elvis</h1>
                        <p className='text-[#E2E8F0] text-[12px]'>CEO, VegisTechnologies</p>
                    </div>

                </div>

                <div className='p-8 ring bg-[#0F172A] flex flex-col rounded-2xl gap-5'>
                     <div className='flex '>
                        <StarIcon className='size-6 text-[#FB923C]'/>
                        <StarIcon className='size-6 text-[#FB923C]'/>
                        <StarIcon className='size-6 text-[#FB923C]'/>
                        <StarIcon className='size-6 text-[#FB923C]'/>
                        <StarIcon className='size-6 text-[#FB923C]'/>
                    </div>

                    <div className='max-w-sm text-[#E2E8F0] font-rope'>
                        <p>
                            The residential installation was
                            seamless. The team was professional,
                            clean, and the charge tracking is
                            incredible.
                        </p>
                    </div>

                    <div>
                        <h1 className='text-white'>Mr Chibykes</h1>
                        <p className='text-[#E2E8F0] text-[12px]'>Web Developer</p>
                    </div>
                </div>

                <div>
                    <div className='p-8 ring bg-[#0F172A] flex flex-col rounded-2xl gap-5'>
                     <div className='flex '>
                        <StarIcon className='size-6 text-[#FB923C]'/>
                        <StarIcon className='size-6 text-[#FB923C]'/>
                        <StarIcon className='size-6 text-[#FB923C]'/>
                        <StarIcon className='size-6 text-[#FB923C]'/>
                        <StarIcon className='size-6 text-[#FB923C]'/>
                    </div>

                    <div className='max-w-sm text-[#E2E8F0] font-rope'>
                        <p>
                            Working with Sunora was the best
                            decision for our sustainability goals.
                            Their expertise in large-scale battery
                            storage is unmatched.
                        </p>
                    </div>

                    <div className='font-rope'>
                        <h1 className='text-white'>Mr Eric</h1>
                        <p className='text-[#E2E8F0] text-[12px]'>CEO, BlueRick</p>
                    </div>
                </div>
                </div>
                

            </div>
        </section>
    )


}

export default Testimonials;