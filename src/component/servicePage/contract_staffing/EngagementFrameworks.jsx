import React from 'react'

const EngagementFrameworks = () => {
  return (
     <div className='flex justify-center items-center bg-surface'>
      <div className='w-[90%]'>

         <section className="py-24 bg-surface">
            <div className="max-w-7xl mx-auto px-8">
                <div className="mb-16 text-center">
                    <div className="font-headline text-3xl font-bold text-on-surface mb-4">Engagement Frameworks</div>
                    <p className="text-on-surface-variant max-w-2xl mx-auto">Tailored hiring models designed to align with
                        your project timelines and organizational goals.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                
                    <div
                        className="bg-surface-container-lowest border-t-4 border-secondary!  p-8 flex flex-col justify-between h-full transition-all hover:translate-y-2">
                        <div>
                            <div className="font-headline text-xl font-bold mb-2">Short-term Contracts</div>
                            <p className="text-secondary!  font-bold text-sm mb-6 uppercase tracking-widest">1-6 Months</p>
                            <p className="text-on-surface-variant text-sm mb-8">Perfect for seasonal surges, quick prototype
                                phases, or backfilling temporary absences.</p>
                        </div>
                        <button
                            className="text-secondary!  font-bold text-xs uppercase tracking-widest flex items-center hover:gap-2 transition-all">Explore
                            Model <span className="material-symbols-outlined ml-1 text-sm">arrow_forward</span></button>
                    </div>
                   
                    <div
                        className="bg-primary-container relative p-8 flex flex-col justify-between h-full scale-105 shadow-2xl z-10 rounded-lg">
                        <div
                            className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-secondary-container text-on-secondary-container text-[10px] font-black uppercase rounded-full">
                            Most Popular</div>
                        <div>
                            <div className="font-headline text-xl font-bold text-primary-fixed mb-2">Long-term Contracts</div>
                            <p className="text-secondary-container font-bold text-sm mb-6 uppercase tracking-widest">6-24
                                Months</p>
                            <p className="text-primary-fixed/70 text-sm mb-8">Ideal for large-scale digital transformations
                                and ongoing maintenance projects requiring stability.</p>
                        </div>
                        <button
                            className="text-secondary-container font-bold text-xs uppercase tracking-widest flex items-center hover:gap-2 transition-all">Explore
                            Model <span className="material-symbols-outlined ml-1 text-sm">arrow_forward</span></button>
                    </div>
                  
                    <div
                        className="bg-surface-container-lowest border-t-4 border-purple-500 p-8 flex flex-col justify-between h-full transition-all hover:translate-y-2">
                        <div>
                            <div className="font-headline text-xl font-bold mb-2 text-on-surface">Project-Based</div>
                            <p className="text-purple-500 font-bold text-sm mb-6 uppercase tracking-widest">Project Duration
                            </p>
                            <p className="text-on-surface-variant text-sm mb-8">Milestone-driven engagements focused on
                                delivering specific deliverables with high precision.</p>
                        </div>
                        <button
                            className="text-purple-500 font-bold text-xs uppercase tracking-widest flex items-center hover:gap-2 transition-all">Explore
                            Model <span className="material-symbols-outlined ml-1 text-sm">arrow_forward</span></button>
                    </div>
                
                    <div
                        className="bg-surface-container-lowest border-t-4 border-emerald-500 p-8 flex flex-col justify-between h-full transition-all hover:translate-y-2">
                        <div>
                            <div className="font-headline text-xl font-bold mb-2">Managed Services</div>
                            <p className="text-emerald-500 font-bold text-sm mb-6 uppercase tracking-widest">12+ Months</p>
                            <p className="text-on-surface-variant text-sm mb-8">End-to-end talent management where we handle
                                onboarding, payroll, and performance oversight.</p>
                        </div>
                        <button
                            className="text-emerald-500 font-bold text-xs uppercase tracking-widest flex items-center hover:gap-2 transition-all">Explore
                            Model <span className="material-symbols-outlined ml-1 text-sm">arrow_forward</span></button>
                    </div>
                </div>
            </div>
        </section>
      </div>
    </div>
  )
}

export default EngagementFrameworks
