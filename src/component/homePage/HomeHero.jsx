import React from 'react'
import { Link } from 'react-router-dom'

const HomeHero = () => {
  return (
  <div className='flex justify-center items-center h-150'>
    <div className='w-[85%]'>
         <div class="relative z-10 max-w-4xl">
                <div class="font-headline text-7xl font-extrabold text-white leading-[1.1] tracking-[-2%] mb-8">
                    Expert Staffing <br />
                    <span class="text-tertiary">Solutions</span> for Every Industry
                </div>
                <p class="font-body text-xl text-primary-fixed opacity-80 leading-relaxed max-w-2xl mb-12">
                    From permanent placements to contract staffing, we deliver tailored recruitment strategies that meet
                    your unique business needs.
                </p>
                <div class="flex items-center space-x-6!">
                   <Link to="/employers" > <button
                        class="px-10 py-5! bg-linear-to-br from-secondary to-secondary-container text-white rounded-xl! font-bold label tracking-widest uppercase hover:scale-[0.98] transition-transform">
                        Hire Talent
                    </button></Link>
                    <Link to="/candidates" ><button
                        class="px-10 py-5! border border-outline-variant/30 text-white rounded-xl! font-bold label tracking-widest uppercase hover:bg-white/5 transition-colors">
                        Find Jobs
                    </button></Link>
                </div>
            </div>
    </div>
  </div>
  )
}

export default HomeHero
