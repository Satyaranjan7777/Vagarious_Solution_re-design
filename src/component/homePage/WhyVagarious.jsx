import React from 'react'
import WhyVagariousCard from './WhyVagariousCard'

const WhyVagarious = () => {
  return (
    <div className='flex justify-center items-center bg-surface-container-lowest'>
    
    <section className=" px-16 py-24 w-[90%]">
            <div className="font-headline text-4xl font-bold text-center text-on-surface mb-20">Your Success is Our Priority</div>
            <div className="grid grid-cols-3 gap-8">
              
               
                  <WhyVagariousCard />
                  <WhyVagariousCard />
                  <WhyVagariousCard />
                  <WhyVagariousCard />
                  <WhyVagariousCard />
                  <WhyVagariousCard />
              
               
                
            </div>
        </section>
  </div>
  )
}

export default WhyVagarious
