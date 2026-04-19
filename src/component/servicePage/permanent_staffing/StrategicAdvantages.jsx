import React from 'react'

const StrategicAdvantages = () => {
  return (
   <div className='flex justify-center items-center bg-surface-container-lowest'>
      <div className='w-[90%]'>
           
        <section className="py-24 ">
            <div className="max-w-360 mx-auto px-12">
                <div className="flex flex-col items-center text-center mb-16">
                    <div className="font-headline text-orange-500  text-4xl font-extrabold uppercase tracking-tight mb-4">Strategic Advantages
                    </div>
                    <p className="text-on-surface-variant max-w-xl">Our models are engineered to deliver measurable impact
                        across your recruitment lifecycle.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div
                        className=" bg-surface-container-high p-8 flex items-center gap-6 rounded-xl! group hover:bg-secondary!   transition-all duration-300">
                        <div
                            className="w-12 h-12 shrink-0 rounded-full bg-linear-to-br from-secondary to-secondary-container flex items-center justify-center text-white font-bold group-hover:text-white group-hover:bg-secondary!  ">
                            1</div>
                        <div>
                            <div className="font-headline font-bold text-on-surface group-hover:text-white">Cost Optimization
                            </div>
                            <p className="text-xs text-on-surface-variant group-hover:text-on-primary/80 mt-1">Manage costs
                                while maintaining quality</p>
                        </div>
                    </div>
                    <div
                        className="bg-surface-container-high p-8 flex items-center gap-6 rounded-xl! group hover:bg-secondary!   transition-all duration-300">
                        <div
                            className="w-12 h-12 shrink-0 rounded-full bg-linear-to-br from-secondary to-secondary-container flex items-center justify-center text-white font-bold group-hover:text-white group-hover:bg-secondary!   ">
                            2</div>
                        <div>
                            <div className="font-headline font-bold text-on-surface group-hover:text-white">Flexibility &amp;
                                Scalability</div>
                            <p className="text-xs text-on-surface-variant group-hover:text-on-primary/80 mt-1">Adapt
                                workforce size quickly</p>
                        </div>
                    </div>
                    <div
                        className="bg-surface-container-high p-8 flex items-center gap-6 rounded-xl! group hover:bg-secondary!   transition-all duration-300">
                        <div
                            className="w-12 h-12 shrink-0 rounded-full bg-linear-to-br from-secondary to-secondary-container flex items-center justify-center text-white font-bold group-hover:text-white group-hover:bg-secondary! ">
                            3</div>
                        <div>
                            <div className="font-headline font-bold text-on-surface group-hover:text-white">Risk Mitigation
                            </div>
                            <p className="text-xs text-on-surface-variant group-hover:text-on-primary/80 mt-1">Minimize
                                hiring and compliance risks</p>
                        </div>
                    </div>
                    <div
                        className="bg-surface-container-high p-8 flex items-center gap-6 rounded-xl! group hover:bg-secondary!   transition-all duration-300">
                        <div
                            className="w-12 h-12 shrink-0 rounded-full bg-linear-to-br from-secondary to-secondary-container flex items-center justify-center text-white font-bold group-hover:text-white group-hover:bg-secondary!  ">
                            4</div>
                        <div>
                            <div className="font-headline font-bold text-on-surface group-hover:text-white">Speed to Market
                            </div>
                            <p className="text-xs text-on-surface-variant group-hover:text-on-primary/80 mt-1">Reduce
                                time-to-hire</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>


      </div>
    </div>
  )
}

export default StrategicAdvantages
