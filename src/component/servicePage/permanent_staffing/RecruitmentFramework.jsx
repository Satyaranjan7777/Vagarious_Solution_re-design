import React from 'react'

const RecruitmentFramework = () => {
  return (
    <div className='flex justify-center items-center bg-[#3f2416]'>
      <div className='w-[90%]'>
           <section className="py-32  relative overflow-hidden">
            <div className="absolute right-0 top-0 w-1/3 h-full bg-secondary/5 blur-[120px]"></div>
            <div className="max-w-360 mx-auto px-12 relative z-10">
                <div className="mb-20">
                    <div className="font-headline text-4xl font-extrabold text-orange-500 tracking-tight mb-4! uppercase">
                        Model-Driven Recruitment Framework</div>
                    <div className="h-1 w-24 bg-secondary! "></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-y-12 gap-x-8">
                 
                    <div
                        className="relative pl-12 before:absolute before:left-0 before:top-0 before:w-1 before:h-full before:bg-outline-variant/20">
                        <span className="absolute -left-0.5 top-0 w-2 h-8 bg-secondary! "></span>
                        <div
                            className="font-headline font-bold text-secondary!  text-xs uppercase tracking-widest mb-2">
                            Step 01</div>
                        <div className="text-on-primary text-xl font-bold mb-4">Model Selection</div>
                        <p className="text-primary-fixed text-sm opacity-70 leading-relaxed">Defining parameters and
                            choosing the right framework based on scale and urgency.</p>
                    </div>
                    <div
                        className="relative pl-12 before:absolute before:left-0 before:top-0 before:w-1 before:h-full before:bg-outline-variant/20">
                        <span className="absolute -left-0.5 top-0 w-2 h-8 bg-secondary! "></span>
                        <div
                            className="font-headline font-bold text-secondary!  text-xs uppercase tracking-widest mb-2">
                            Step 02</div>
                        <div className="text-on-primary text-xl font-bold mb-4">Strategy Design</div>
                        <p className="text-primary-fixed text-sm opacity-70 leading-relaxed">Mapping market trends and
                            creating a custom talent acquisition roadmap.</p>
                    </div>
                    <div
                        className="relative pl-12 before:absolute before:left-0 before:top-0 before:w-1 before:h-full before:bg-outline-variant/20">
                        <span className="absolute -left-0.5 top-0 w-2 h-8 bg-secondary! "></span>
                        <div
                            className="font-headline font-bold text-secondary!  text-xs uppercase tracking-widest mb-2">
                            Step 03</div>
                        <div className="text-on-primary text-xl font-bold mb-4">Talent Pipeline Development</div>
                        <p className="text-primary-fixed text-sm opacity-70 leading-relaxed">Multi-channel sourcing and
                            pre-vetting high-potential candidates.</p>
                    </div>
                   
                    <div
                        className="relative pl-12 before:absolute before:left-0 before:top-0 before:w-1 before:h-full before:bg-outline-variant/20">
                        <span className="absolute -left-0.5 top-0 w-2 h-8 bg-secondary! "></span>
                        <div
                            className="font-headline font-bold text-secondary!  text-xs uppercase tracking-widest mb-2">
                            Step 04</div>
                        <div className="text-on-primary text-xl font-bold mb-4">Evaluation Framework</div>
                        <p className="text-primary-fixed text-sm opacity-70 leading-relaxed">Rigorous technical and
                            behavioral screening using advanced tools.</p>
                    </div>
                    <div
                        className="relative pl-12 before:absolute before:left-0 before:top-0 before:w-1 before:h-full before:bg-outline-variant/20">
                        <span className="absolute -left-0.5 top-0 w-2 h-8 bg-secondary! "></span>
                        <div
                            className="font-headline font-bold text-secondary!  text-xs uppercase tracking-widest mb-2">
                            Step 05</div>
                        <div className="text-on-primary text-xl font-bold mb-4">Deployment &amp; Placement</div>
                        <p className="text-primary-fixed text-sm opacity-70 leading-relaxed">Seamless onboarding and
                            administrative handover for new hires.</p>
                    </div>
                    <div
                        className="relative pl-12 before:absolute before:left-0 before:top-0 before:w-1 before:h-full before:bg-outline-variant/20">
                        <span className="absolute -left-0.5 top-0 w-2 h-8 bg-secondary! "></span>
                        <div
                            className="font-headline font-bold text-secondary!  text-xs uppercase tracking-widest mb-2">
                            Step 06</div>
                        <div className="text-on-primary text-xl font-bold mb-4">Performance Monitoring</div>
                        <p className="text-primary-fixed text-sm opacity-70 leading-relaxed">Post-hiring support to ensure
                            successful long-term integration.</p>
                    </div>
                </div>
            </div>
        </section>
      </div>
    </div>
  )
}

export default RecruitmentFramework
