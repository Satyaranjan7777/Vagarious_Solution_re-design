import React from 'react'

const MissionVision = () => {
    return (
        <div className='flex justify-center items-center bg-surface min-h-150'>
            <div className='w-[90%]'>

                <section className="py-12 px-12 lg:px-14">
        <div className="max-w-screen-2xl mx-auto grid md:grid-cols-2 gap-12">
            
            <div className="bg-primary-container text-surface p-16 rounded-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                    <span className="material-symbols-outlined text-9xl! group-hover: transform transition-all duration-400 ease-in-out ">rocket_launch</span>
                </div>
                <span className="text-secondary-container font-bold tracking-widest uppercase text-xs">Our Mission</span>
                <div className="font-headline text-4xl font-bold mt-4 mb-8">To curate organizational excellence through
                    precision staffing.</div>
                <p className="text-primary-fixed opacity-80 text-lg leading-relaxed">
                    We are dedicated to identifying and integrating the highest caliber of talent into organizations
                    where they can drive significant, measurable impact.
                </p>
            </div>
          
            <div
                className="border-2 border-outline-variant p-16 rounded-xl flex flex-col justify-between hover:bg-surface-container-low transition-colors duration-300">
                <div>
                    <span className="text-secondary! font-bold tracking-widest uppercase text-xs">Our Vision</span>
                    <div className="font-headline text-4xl font-bold mt-4 mb-8">To be India's definitive architectural anchor
                        for IT talent.</div>
                </div>
                <p className="text-on-surface-variant text-lg leading-relaxed">
                    We aim to set the standard for ethical, results-oriented recruitment, becoming the first choice for
                    global enterprises building their core teams in India.
                </p>
            </div>
        </div>
    </section>
            </div>
        </div>
    )
}

export default MissionVision
