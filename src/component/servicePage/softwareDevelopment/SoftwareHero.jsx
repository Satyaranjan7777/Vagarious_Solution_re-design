import React from 'react'

const SoftwareHero = () => {
  return (
    <div className='flex justify-center items-center bg-linear-to-r from-[#3f280b96] via-[#2e2110]/80 to-transparent z-10'>
      <div className='w-[90%]'>
            <section className="relative min-h-180 flex items-center  pt-5! overflow-hidden">
      
        <div className="absolute inset-0 "></div>
        <div className="relative z-20 max-w-7xl mx-auto px-8 w-full">
            <div className="max-w-3xl">
                <span
                    className="inline-block px-4 py-1 rounded-full bg-secondary-container/10 text-secondary! font-label font-bold tracking-[0.05em] text-sm mb-6 uppercase">Software
                    Development</span>
                <div className="text-5xl md:text-7xl font-headline font-black text-white leading-[1.1] tracking-tight mb-6">
                    Custom Software Solutions for Your Business
                </div>
                <p className="text-xl text-primary-fixed leading-relaxed opacity-90 mb-10 max-w-2xl">
                    Build scalable, secure, and high-performance software applications with our expert development team.
                    We transform complex challenges into elegant digital experiences.
                </p>
                <div className="flex flex-wrap gap-4">
                    <button
                        className="bg-linear-to-r from-secondary to-secondary-container text-white px-8 py-4! rounded-xl! font-headline font-bold tracking-tight hover:scale-95 transition-transform duration-200">
                        Get a Quote
                    </button>
                    <button
                        className="border border-outline-variant/30 text-white px-8 py-4! rounded-xl! font-headline font-bold tracking-tight hover:bg-white/10 transition-colors duration-200">
                        Schedule Consultation
                    </button>
                </div>
            </div>
        </div>
    </section>

      </div>
    </div>
  )
}

export default SoftwareHero
