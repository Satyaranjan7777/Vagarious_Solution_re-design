import React from 'react'

const NonITHero = () => {
  return (
  <div className='flex justify-center items-center'>
      <div className='w-[90%]'>
            <section className="relative min-h-150 flex items-center pt-20 overflow-hidden ">
      
        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
            <div className="max-w-2xl">
                <div
                    className="font-headline font-extrabold text-5xl md:text-7xl text-primary-fixed tracking-tight leading-tight mb-6">
                    Building Exceptional Business Teams
                </div>
                <p className="text-xl text-on-secondary-container font-light leading-relaxed mb-10">
                    We specialize in recruiting top talent across sales, marketing, HR, finance, operations, and all
                    business functions to drive your organizational success.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                    <button
                        className="px-8 py-4! bg-linear-to-r from-secondary to-secondary-container text-white font-semibold rounded-xl! hover:scale-[1.02] transition-transform flex items-center justify-center gap-2">
                        Hire Business Talent
                        <span className="material-symbols-outlined">trending_flat</span>
                    </button>
                    <button
                        className="px-8 py-4! border border-outline-variant/30 text-white font-semibold rounded-xl! hover:bg-white/10 transition-colors flex items-center justify-center">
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

export default NonITHero
