import React from 'react'

const NonITCTA = () => {
  return (
    <div className='flex justify-center items-center bg-surface'>
      <div className='w-[90%]'>
         <section className="py-32  relative overflow-hidden ">
        
        <div className="max-w-4xl mx-auto px-8 text-center relative z-10">
            <div className="font-headline font-extrabold text-5xl text-orange-500 mb-8 leading-tight">Ready to Strengthen
                Your Business Team?</div>
            <p className="text-on-surface-variant text-xl mb-12 max-w-2xl mx-auto">Partner with India's premier talent
                curators and transform your organization with elite business professionals.</p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <button
                    className="px-10 py-5! bg-linear-to-r from-secondary to-secondary-container text-white font-bold rounded-xl! shadow-lg shadow-secondary/20 hover:scale-105 transition-transform">
                    Hire Business Professionals
                </button>
                <button
                    className="px-10 py-5! border-2 border-secondary text-secondary font-bold rounded-xl! hover:bg-secondary/5 transition-colors">
                    Get Business Consultation
                </button>
            </div>
        </div>
    </section>
         </div>
      
    </div>
  )
}

export default NonITCTA
