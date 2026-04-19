import React from 'react'

const StaffingModelSec = () => {
    return (
        <div className='flex justify-center items-center bg-surface'>
            <div className='w-[90%]'>

                <section className="bg-surface py-12 px-12">
                    <div className="max-w-screen-2xl mx-auto">
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                            <div>
                                <div
                                    className="text-4xl font-headline font-bold text-on-surface tracking-tight mb-4">
                                    Staffing Models</div>
                                <p className="text-on-surface-variant max-w-xl text-lg">Choose the
                                    engagement model that best aligns with your business timeline
                                    and project requirements.</p>
                            </div>
                            <div className="h-1 w-24 bg-secondary!"></div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                            <div
                                className="group bg-surface-container p-10 rounded-xl hover:bg-primary-container transition-all duration-500 hover:-translate-y-2">
                                <div
                                    className="w-16 h-16 rounded-lg bg-secondary/10 flex items-center justify-center mb-8 group-hover:bg-secondary/40 transition-colors">
                                    <span className="material-symbols-outlined text-secondary! text-3xl! group-hover:text-white!"
                                        data-icon="group_add">group_add</span>
                                </div>
                                <div
                                    className="text-2xl font-headline font-bold text-on-surface group-hover:text-white mb-4">
                                    Permanent Staffing</div>
                                <p
                                    className="text-on-surface-variant group-hover:text-secondary-container leading-relaxed mb-8">
                                    Long-term hires for sustained growth. We find professionals who
                                    align with your culture and vision for the long haul.</p>
                                <span className="material-symbols-outlined text-secondary! group-hover:text-secondary-container!"
                                    data-icon="arrow_forward">arrow_forward</span>
                            </div>

                            <div
                                className="group bg-white p-10 rounded-xl shadow-xl shadow-on-surface/5 border border-outline-variant/10 hover:bg-primary-container! transition-all duration-500 hover:-translate-y-2">
                                <div
                                    className="w-16 h-16 rounded-lg bg-secondary/10 flex items-center justify-center mb-8 group-hover:bg-secondary/40 transition-colors">
                                    <span className="material-symbols-outlined text-secondary! text-3xl! group-hover:text-white!"
                                        data-icon="timer">timer</span>
                                </div>
                                <div
                                    className="text-2xl font-headline font-bold text-on-surface group-hover:text-white mb-4">
                                    Contract Staffing</div>
                                <p
                                    className="text-on-surface-variant group-hover:text-secondary-container leading-relaxed mb-8">
                                    Flexible short-term workforce solutions. Ideal for specialized
                                    projects or managing peak workload demands.</p>
                                <span className="material-symbols-outlined text-secondary! group-hover:text-secondary-container!"
                                    data-icon="arrow_forward">arrow_forward</span>
                            </div>

                            <div
                                className="group bg-surface-container p-10 rounded-xl hover:bg-primary-container transition-all duration-500 hover:-translate-y-2">
                                <div
                                    className="w-16 h-16 rounded-lg bg-secondary/10 flex items-center justify-center mb-8 group-hover:bg-secondary/40 transition-colors">
                                    <span className="material-symbols-outlined text-secondary! text-3xl! group-hover:text-white!"
                                        data-icon="handshake">handshake</span>
                                </div>
                                <div
                                    className="text-2xl font-headline font-bold text-on-surface group-hover:text-white mb-4">
                                    Contract-to-Hire</div>
                                <p
                                    className="text-on-surface-variant group-hover:text-secondary-container leading-relaxed mb-8">
                                    Trial period before permanent placement. Evaluate skill and fit
                                    before making a long-term commitment.</p>
                                <span className="material-symbols-outlined text-secondary! group-hover:text-secondary-container!"
                                    data-icon="arrow_forward">arrow_forward</span>
                            </div>
                        </div>
                    </div>
                </section>


            </div>

        </div>
    )
}

export default StaffingModelSec
