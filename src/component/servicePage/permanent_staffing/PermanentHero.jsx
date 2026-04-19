import React from 'react'

const PermanentHero = () => {
  return (
    <div className='flex justify-center items-center'>
      <div className='w-[90%]'>
            <section className="relative min-h-180 flex items-center  overflow-hidden">
           
            <div className="relative z-10 max-w-360 mx-auto px-12 w-full">
                <div className="max-w-2xl">
                    <span
                        className="inline-block font-label font-bold tracking-[0.2em] text-secondary! mb-6 text-sm uppercase">STAFFING
                        MODELS</span>
                    <div
                        className="font-headline text-6xl md:text-6xl font-extrabold text-on-primary leading-tight tracking-tighter mb-8">
                        Flexible <span className="text-secondary!">Workforce</span> Solutions
                    </div>
                    <p
                        className="text-primary-fixed text-lg md:text-xl font-body leading-relaxed mb-10 opacity-90 max-w-xl">
                        Choose from our comprehensive range of staffing models designed to meet your specific business
                        needs, budget constraints, and growth objectives.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <button
                            className="bg-linear-to-br from-secondary to-secondary-container text-white px-8 py-4! rounded-xl! font-headline font-bold text-sm uppercase tracking-widest hover:brightness-110 transition-all">
                            Get a Consultation
                        </button>
                        <button
                            className="border border-outline-variant/30 text-on-primary px-8 py-4! rounded-xl! font-headline font-bold text-sm uppercase tracking-widest hover:bg-white/10 transition-all">
                            View Models
                        </button>
                    </div>
                </div>
            </div>
        </section>
      </div>
    </div>
  )
}

export default PermanentHero
