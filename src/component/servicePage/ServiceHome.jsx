import React from 'react'

const ServiceHome = () => {
    return (
        <div className='flex justify-center items-center '>
            <div className='w-[90%]'>

                <section className=" text-white py-24 md:py-32 relative overflow-hidden">
                      
                        <div className="max-w-screen-2xl mx-auto px-12 relative z-10">
                                <div className="max-w-3xl">
                                        <span
                                                className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-[#f97316] bg-secondary-container/10 border border-secondary-container/20 rounded-full uppercase">OUR
                                                SERVICES</span>
                                        <div
                                                className="text-5xl md:text-6xl font-headline font-black tracking-tighter leading-none mb-8">
                                                End-to-End <br /><span className="text-[#f97316]">Recruitment
                                                        Solutions</span></div>
                                        <p
                                                className="text-xl text-gray-300 font-body leading-relaxed mb-10 max-w-2xl">
                                                From IT specialists to business professionals, we offer comprehensive
                                                staffing solutions tailored to your unique needs and growth objectives.
                                        </p>
                                        <div className="flex flex-wrap gap-4">
                                                <button
                                                        className="px-8 py-4! bg-linear-to-br from-secondary to-secondary-container text-white font-bold rounded-xl! hover:brightness-110 active:scale-95 transition-all flex items-center gap-2 shadow-xl shadow-sky-900/20">
                                                        Submit Requirement
                                                        <span className="material-symbols-outlined"
                                                                data-icon="arrow_forward">arrow_forward</span>
                                                </button>
                                                <button
                                                        className="px-8 py-4! border border-white text-white font-bold rounded-xl! hover:bg-white/5  active:scale-95 transition-all">
                                                        Talk to Expert
                                                </button>
                                        </div>
                                </div>
                        </div>
                </section>
            </div>

        </div>
    )
}

export default ServiceHome
