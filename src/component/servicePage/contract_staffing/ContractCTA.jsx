import React from 'react'

const ContractCTA = () => {
  return (
     <div className='flex justify-center items-center bg-surface '>
      <div className='w-[90%]'>
        <section className="py-24 overflow-hidden relative">
            <div className="max-w-4xl mx-auto px-8 text-center relative z-10">
                <div className="font-headline text-4xl font-extrabold text-on-surface mb-6">Ready to Scale Your Team
                    Flexibly?</div>
                <p className="text-on-surface-variant text-lg mb-10 leading-relaxed">
                    Partner with Vagarious Solutions for staffing that adapts to your speed. Our consultants are ready
                    to design a framework that works for your unique project needs.
                </p>
                <div className="flex flex-col md:flex-row gap-4 justify-center">
                    <button
                        className="bg-linear-to-br from-secondary to-secondary-container text-on-primary font-bold px-12 py-4! rounded-xl! text-sm uppercase tracking-widest shadow-lg">Consult
                        Our Experts</button>
                    <button
                        className="bg-surface-container-lowest border border-outline-variant text-on-surface font-bold px-12 py-4! rounded-xl! text-sm uppercase tracking-widest hover:bg-on-primary-container hover:text-shadow-sm transition-colors">Download
                        Brochure</button>
                </div>
            </div>
          
        </section>

      </div>
    </div>
  )
}

export default ContractCTA
