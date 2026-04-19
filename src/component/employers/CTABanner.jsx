import React from 'react'

const CTABanner = () => {
  return (
   <div className='flex justify-center items-center border'>
     <div className='w-[90%]'>
      <section className="px-12 pb-24">
      <div className="max-w-7xl mx-auto bg-[#944c36] rounded-2xl overflow-hidden relative p-12 md:p-20 text-center">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <span className="material-symbols-outlined text-[12rem]!">groups</span>
        </div>
        <div className="font-headline text-4xl md:text-5xl font-bold text-white mb-6 relative z-10">Ready to Find Your
          Next Great Hire?</div>
        <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto mb-10 relative z-10">
          Submit your hiring requirements and our recruitment experts will reach out within 24 hours to begin your
          search.
        </p>
        <button
          className="bg-white text-orange-500 font-bold py-4! px-10 rounded-xl! shadow-xl hover:scale-105 transition-transform relative z-10">
          Submit Requirements
        </button>
      </div>
    </section>
    </div>
   </div>
  )
}

export default CTABanner
