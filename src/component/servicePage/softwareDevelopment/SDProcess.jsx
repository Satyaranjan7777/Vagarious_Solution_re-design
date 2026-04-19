import React from 'react'

const SDProcess = () => {
  return (
    <div className='flex justify-center items-center bg-[#2a160e]'> 
      <div className='w-[90%]'>
        <section className="py-24  text-white">
        <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-20">
                <div className="text-4xl font-headline font-black tracking-tight mb-4">Our Development Process</div>
                <p className="text-primary-fixed opacity-70">A systematic approach to building exceptional digital products
                </p>
            </div>
            <div className="relative">
                {/* <!-- Timeline Line --> */}
                <div className="hidden lg:block absolute top-1/2 left-0 w-full h-px bg-outline-variant opacity-20"></div>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-8 relative z-10">
                    {/* <!-- Step 01 --> */}
                    <div className="text-center group">
                        <div className="relative inline-block mb-6">
                            <div
                                className="w-16 h-16 rounded-full bg-secondary! flex items-center justify-center text-white font-black text-xl group-hover:scale-110 transition-transform duration-300">
                                01</div>
                            <div
                                className="absolute -bottom-12 left-1/2 -translate-x-1/2 lg:flex hidden items-center justify-center">
                                <span
                                    className="material-symbols-outlined text-outline-variant opacity-40">keyboard_double_arrow_right</span>
                            </div>
                        </div>
                        <div className="font-headline font-bold mb-2">Requirements Analysis</div>
                        <p className="text-sm text-primary-fixed opacity-60">Deep dive into your business needs and
                            objectives.</p>
                    </div>
                    {/* <!-- Step 02 --> */}
                    <div className="text-center group">
                        <div className="relative inline-block mb-6">
                            <div
                                className="w-16 h-16 rounded-full bg-secondary! flex items-center justify-center text-white font-black text-xl group-hover:scale-110 transition-transform duration-300">
                                02</div>
                            <div
                                className="absolute -bottom-12 left-1/2 -translate-x-1/2 lg:flex hidden items-center justify-center">
                                <span
                                    className="material-symbols-outlined text-outline-variant opacity-40">keyboard_double_arrow_right</span>
                            </div>
                        </div>
                        <div className="font-headline font-bold mb-2">Architecture Design</div>
                        <p className="text-sm text-primary-fixed opacity-60">Crafting a scalable and secure system
                            blueprint.</p>
                    </div>
                    {/* <!-- Step 03 --> */}
                    <div className="text-center group">
                        <div className="relative inline-block mb-6">
                            <div
                                className="w-16 h-16 rounded-full bg-secondary! flex items-center justify-center text-white font-black text-xl group-hover:scale-110 transition-transform duration-300">
                                03</div>
                            <div
                                className="absolute -bottom-12 left-1/2 -translate-x-1/2 lg:flex hidden items-center justify-center">
                                <span
                                    className="material-symbols-outlined text-outline-variant opacity-40">keyboard_double_arrow_right</span>
                            </div>
                        </div>
                        <div className="font-headline font-bold mb-2">Agile Development</div>
                        <p className="text-sm text-primary-fixed opacity-60">Iterative coding with constant feedback loops.
                        </p>
                    </div>
                    {/* <!-- Step 04 --> */}
                    <div className="text-center group">
                        <div className="relative inline-block mb-6">
                            <div
                                className="w-16 h-16 rounded-full bg-secondary! flex items-center justify-center text-white font-black text-xl group-hover:scale-110 transition-transform duration-300">
                                04</div>
                            <div
                                className="absolute -bottom-12 left-1/2 -translate-x-1/2 lg:flex hidden items-center justify-center">
                                <span
                                    className="material-symbols-outlined text-outline-variant opacity-40">keyboard_double_arrow_right</span>
                            </div>
                        </div>
                        <div className="font-headline font-bold mb-2">Quality Assurance</div>
                        <p className="text-sm text-primary-fixed opacity-60">Rigorous testing to ensure flawless
                            performance.</p>
                    </div>
                    {/* <!-- Step 05 --> */}
                    <div className="text-center group">
                        <div className="relative inline-block mb-6">
                            <div
                                className="w-16 h-16 rounded-full bg-secondary! flex items-center justify-center text-white font-black text-xl group-hover:scale-110 transition-transform duration-300">
                                05</div>
                            <div
                                className="absolute -bottom-12 left-1/2 -translate-x-1/2 lg:flex hidden items-center justify-center">
                                <span
                                    className="material-symbols-outlined text-outline-variant opacity-40">keyboard_double_arrow_right</span>
                            </div>
                        </div>
                        <div className="font-headline font-bold mb-2">Deployment</div>
                        <p className="text-sm text-primary-fixed opacity-60">Launching your solution to the production
                            environment.</p>
                    </div>
                    {/* <!-- Step 06 --> */}
                    <div className="text-center group">
                        <div className="relative inline-block mb-6">
                            <div
                                className="w-16 h-16 rounded-full bg-secondary! flex items-center justify-center text-white font-black text-xl group-hover:scale-110 transition-transform duration-300">
                                06</div>
                        </div>
                        <div className="font-headline font-bold mb-2">Support &amp; Maintenance</div>
                        <p className="text-sm text-primary-fixed opacity-60">Post-launch monitoring and continuous
                            optimization.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
      </div>
    </div>
  )
}

export default SDProcess
