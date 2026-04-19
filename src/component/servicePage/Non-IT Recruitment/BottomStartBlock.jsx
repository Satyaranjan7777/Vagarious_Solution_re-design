import React from 'react'

const BottomStartBlock = () => {
  return (
   <div className='flex justify-center items-center bg-surface '>
      <div className='w-[90%]'>

        <section className="py-16 border-y bg-[#5a2b18]  border-outline-variant/10 rounded-lg">
        <div className="max-w-7xl mx-auto px-8">
            <div className="flex flex-col md:flex-row justify-around gap-12 text-center">
                <div>
                    <div className="text-4xl font-black text-on-error-container mb-2">98%</div>
                    <div className="text-secondary font-bold tracking-widest uppercase text-xs">Satisfaction Rate</div>
                </div>
                <div>
                    <div className="text-4xl font-black text-on-error-container mb-2">500+</div>
                    <div className="text-secondary font-bold tracking-widest uppercase text-xs">Companies Trusted</div>
                </div>
                <div>
                    <div className="text-4xl font-black text-on-error-container mb-2">10K+</div>
                    <div className="text-secondary font-bold tracking-widest uppercase text-xs">Placements Handled</div>
                </div>
            </div>
        </div>
    </section>
      </div>
      
    </div>
  )
}

export default BottomStartBlock
