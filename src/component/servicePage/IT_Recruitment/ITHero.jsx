import React from 'react'

const ITHero = () => {
  return (
    <div className='flex justify-center items-center'>
      <div className='w-[90%]'>
            <section className="relative min-h-150  flex  overflow-hidden" id="hero">
          
            <div
                className="relative max-w-360 mx-auto px-12 md:px-24 grid grid-cols-1 lg:grid-cols- gap-12 items-center">
                <div>
                    <span
                        className="inline-block font-label text-on-surface tracking-[0.3em] font-bold text-sm mb-6 uppercase">IT
                        RECRUITMENT</span>
                    <div
                        className="font-headline text-5xl md:text-7xl font-extrabold text-white leading-[1.1] mb-8 tracking-tighter text-balance">
                        Tech Talent Solutions for Digital Transformation
                    </div>
                    <p className="font-body text-xl text-primary-fixed leading-relaxed opacity-80 mb-10 max-w-xl">
                        Connect with elite software developers, cloud architects, data scientists, and IT professionals
                        who redefine what's possible in the digital landscape.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <button
                            className="bg-linear-to-br from-secondary to-secondary-container text-on-secondary px-8 py-4! rounded-xl! font-bold text-sm  tracking-widest transition-transform hover:scale-105 active:scale-95">Hire
                            IT Talent</button>
                        <button
                            className="border border-white/30 text-white px-8 py-4! rounded-xl! font-bold text-sm uppercase tracking-widest hover:bg-white/10 transition-colors">Schedule
                            Tech Consultation</button>
                    </div>
                </div>
            </div>
        </section>
      </div>
    </div>
  )
}

export default ITHero
