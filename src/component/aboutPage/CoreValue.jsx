import React from 'react'

const CoreValue = () => {
    return (
        <div className='flex justify-center items-center bg-surface min-h-150'>
            <div className='w-[90%]'>
                <section className="py-12 px-12 lg:px-24 bg-surface">
                    <div className="max-w-screen-2xl mx-auto">
                        <div className="text-center mb-20">
                            <div className="font-headline text-4xl font-bold">The Pillars of Our Success</div>
                            <div className="w-24 h-1 bg-secondary! mx-auto mt-6"></div>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8">

                            <div
                                className="bg-surface-container-lowest p-10 rounded-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-xl group">
                                <div
                                    className="w-16 h-16 bg-surface-container-high rounded-lg flex items-center justify-center mb-8 group-hover:bg-secondary! transition-colors duration-300">
                                    <span
                                        className="material-symbols-outlined text-secondary! group-hover:text-white! text-3xl">verified_user</span>
                                </div>
                                <div className="text-2xl font-bold mb-4">Integrity</div>
                                <p className="text-on-surface-variant">We prioritize transparency and ethical conduct in every
                                    interaction, ensuring trust is the foundation of our partnerships.</p>
                            </div>

                            <div
                                className="bg-surface-container-lowest p-10 rounded-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-xl group">
                                <div
                                    className="w-16 h-16 bg-surface-container-high rounded-lg flex items-center justify-center mb-8 group-hover:bg-secondary! transition-colors duration-300">
                                    <span
                                        className="material-symbols-outlined text-secondary! group-hover:text-white! text-3xl">target</span>
                                </div>
                                <div className="text-2xl font-bold mb-4">Precision</div>
                                <p className="text-on-surface-variant">Our curation process is surgical. We don't just find candidates;
                                    we find the exact cultural and technical fit for your needs.</p>
                            </div>

                            <div
                                className="bg-surface-container-lowest p-10 rounded-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-xl group">
                                <div
                                    className="w-16 h-16 bg-surface-container-high rounded-lg flex items-center justify-center mb-8 group-hover:bg-secondary transition-colors duration-300">
                                    <span
                                        className="material-symbols-outlined text-secondary! group-hover:text-white! text-3xl">handshake</span>
                                </div>
                                <div className="text-2xl font-bold mb-4">Partnership</div>
                                <p className="text-on-surface-variant">We act as an extension of your team, deeply immersing ourselves
                                    in your challenges to provide long-term solutions.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default CoreValue
