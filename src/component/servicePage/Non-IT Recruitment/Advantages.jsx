import React from 'react'

const Advantages = () => {
  return (
     <div className='flex justify-center items-center bg-surface'>
      <div className='w-[90%]'>
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-12 items-center">
            <div className="grid grid-cols-2 gap-6">
                <div className="bg-primary-container p-10 rounded-xl hover:scale-105 transition-transform">
                    <span
                        className="material-symbols-outlined text-secondary! text-5xl mb-6">workspace_premium</span>
                    <div className="text-primary-fixed font-bold text-lg mb-2">Industry-Specific Expertise</div>
                    <p className="text-primary-fixed-dim text-xs opacity-70">Deep vertical knowledge in every business
                        function.</p>
                </div>
                <div className="bg-surface-container-high p-10 rounded-xl mt-12 hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined text-secondary! text-5xl mb-6">diversity_3</span>
                    <div className="text-on-surface font-bold text-lg mb-2">Cultural Fit Focus</div>
                    <p className="text-on-surface-variant text-xs">Ensuring long-term synergy with your core values.</p>
                </div>
                <div className="bg-surface-container-high p-10 rounded-xl -mt-12 hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined text-secondary! text-5xl mb-6">speed</span>
                    <div className="text-on-surface font-bold text-lg mb-2">Quick Turnaround</div>
                    <p className="text-on-surface-variant text-xs">Optimized processes for faster hiring cycles.</p>
                </div>
                <div className="bg-primary-container p-10 rounded-xl hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined text-secondary! text-5xl mb-6">layers</span>
                    <div className="text-primary-fixed font-bold text-lg mb-2">Scalable Solutions</div>
                    <p className="text-primary-fixed-dim text-xs opacity-70">Flexible services for growing organizational
                        needs.</p>
                </div>
            </div>
            <div className="pl-12">
                <span className="label-md font-bold tracking-widest text-secondary! uppercase mb-4 block">The Vagarious
                    Advantage</span>
                <div className="font-headline font-extrabold text-5xl text-orange-500 mb-8 leading-tight">Why Leading
                    Brands Choose Us</div>
                <p className="text-on-surface-variant text-lg leading-relaxed mb-8">
                    Our "Architectural Curator" methodology ensures that every placement isn't just a hire, but a
                    foundational stone for your company's growth. We look beyond the CV to find the DNA of your future
                    leaders.
                </p>
                <ul className="space-y-4">
                    <li className="flex items-center gap-3 font-semibold text-secondary!">
                        <span className="material-symbols-outlined text-tertiary"
                            style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                        Vetted Network of 50,000+ Professionals
                    </li>
                    <li className="flex items-center gap-3 font-semibold text-secondary!">
                        <span className="material-symbols-outlined text-tertiary"
                             style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                        95% Retention Rate of Placements
                    </li>
                    <li className="flex items-center gap-3 font-semibold text-secondary!">
                        <span className="material-symbols-outlined text-tertiary"
                            style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>
                        Dedicated Vertical Account Managers
                    </li>
                </ul>
            </div>
        </div>
    </section>
    </div>
    </div>
  )
}

export default Advantages
