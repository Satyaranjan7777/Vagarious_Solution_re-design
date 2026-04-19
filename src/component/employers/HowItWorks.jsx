import React from 'react'

const HowItWorks = () => {
  return (
    <div className='items-center flex justify-center bg-surface-container-low min-h-120'>
      <div className='w-[90%]'>

        <section class="py-24 px-12 max-w-screen-2xl mx-auto">
      <div class="mb-16">
        <div class="font-headline text-4xl font-bold text-on-surface">How It Works</div>
        <div class="h-1.5 w-24 bg-secondary! mt-4"></div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        
        <div class="flex flex-col">
          <div
            class="w-12 h-12 rounded-full bg-secondary! text-white flex items-center justify-center font-bold text-xl mb-6">
            1</div>
          <div class="font-headline text-xl font-bold mb-3">Share Requirements</div>
          <p class="text-on-surface-variant leading-relaxed">Tell us about the role, technical skills, and cultural fit
            you are looking for in your next hire.</p>
        </div>
        
        <div class="flex flex-col">
          <div
            class="w-12 h-12 rounded-full bg-secondary! text-white flex items-center justify-center font-bold text-xl mb-6">
            2</div>
          <div class="font-headline text-xl font-bold mb-3">We Source &amp; Screen</div>
          <p class="text-on-surface-variant leading-relaxed">Our experts tap into our pan-India network to identify and
            vet the most qualified candidates.</p>
        </div>
     
        <div class="flex flex-col">
          <div
            class="w-12 h-12 rounded-full bg-secondary! text-white flex items-center justify-center font-bold text-xl mb-6">
            3</div>
          <div class="font-headline text-xl font-bold mb-3">Interview Shortlist</div>
          <p class="text-on-surface-variant  leading-relaxed">Review a curated list of top talent and interview those who
            best match your vision.</p>
        </div>
        
        <div class="flex flex-col">
          <div
            class="w-12 h-12 rounded-full bg-secondary! text-white flex items-center justify-center font-bold text-xl mb-6">
            4</div>
          <div class="font-headline text-xl font-bold mb-3">Hire &amp; Onboard</div>
          <p class="text-on-surface-variant leading-relaxed">Secure your choice candidate. We assist with the final
            offer and smooth onboarding transition.</p>
        </div>
      </div>
    </section>
      </div>    
      
    </div>
  )
}

export default HowItWorks
