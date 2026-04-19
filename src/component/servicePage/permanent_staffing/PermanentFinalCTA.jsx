import React from 'react'

const PermanentFinalCTA = () => {
  return (
    <div className='flex justify-center items-center bg-surface'>
      <div className='w-[90%]'>
           <section className="py-32 ">
            <div
                className="max-w-200 mx-auto bg-surface-container p-16 rounded-2xl flex flex-col items-center text-center">
                <div className="font-headline text-4xl font-extrabold text-secondary! mb-6 uppercase tracking-tight">Need
                    Help Choosing the Right Model?</div>
                <p className="text-on-surface-variant text-lg mb-10 max-w-2xl font-body">Our experts can analyze your
                    requirements and recommend the optimal staffing solution tailored for your organizational success.
                </p>
                <button
                    className="bg-linear-to-br from-secondary to-secondary-container text-white px-12 py-5! rounded-xl! font-headline font-bold  uppercase tracking-widest shadow-lg shadow-secondary/20 hover:scale-105 transition-all">
                    Get a Free Consultation
                </button>
            </div>
        </section>
      </div>
    </div>
  )
}

export default PermanentFinalCTA
