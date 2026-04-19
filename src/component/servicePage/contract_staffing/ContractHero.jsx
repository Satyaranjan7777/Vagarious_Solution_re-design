import React from 'react'

const ContractHero = () => {
  return (
      <div className='flex justify-center items-center'>
      <div className='w-[90%]'>
            <section className="relative h-200 min-h-150 flex items-center overflow-hidden">
            
            <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
                <div className="max-w-3xl">
                    <span
                        className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase bg-on-primary-container text-secondary!     rounded-2xl">CONTRACT
                        STAFFING</span>
                    <div
                        className="font-headline text-5xl md:text-7xl font-extrabold text-primary-fixed leading-[1.1] tracking-tight mb-6">
                        Flexible Talent Solutions for Dynamic Business Needs
                    </div>
                    <p className="font-body text-xl text-primary-fixed/80 leading-relaxed mb-10 max-w-2xl">
                        Access specialized skills on demand with our comprehensive contract staffing solutions. Scale
                        your team efficiently while maintaining quality and reducing overhead costs.
                    </p>
                    <div className="flex gap-4">
                        <button
                            className="bg-linear-to-br from-secondary to-secondary-container text-on-primary font-bold px-10 py-4! rounded-xl!  uppercase tracking-wider hover:scale-105 transition-transform duration-300">
                            Get a Consultation
                        </button>
                    </div>
                </div>
            </div>
        </section>

      </div>
    </div>
  )
}

export default ContractHero
