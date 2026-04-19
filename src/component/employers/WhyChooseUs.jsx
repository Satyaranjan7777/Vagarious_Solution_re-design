import React from 'react'

const WhyChooseUs = () => {
    return (
        <div className='items-center flex justify-center bg-surface'>
            <div className='w-[90%]'>

                <section className=" py-12 px-12">
                    <div className="max-w-screen-2xl mx-auto">
                        <div className="mb-16 text-center">
                            <div className="font-headline text-4xl font-bold text-on-surface">Why Choose Us</div>
                            <p className="text-on-surface-variant mt-4 max-w-2xl mx-auto text-lg">Elevating the recruitment experience through
                                precision, transparency, and architectural structural integrity.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                            <div className="bg-surface-container-lowest p-8 rounded-lg transition-all duration-300 hover:shadow-lg">
                                <span className="material-symbols-outlined text-secondary! text-4xl! mb-6">bolt</span>
                                <div className="font-headline text-xl font-bold mb-3 text-on-surface">Response Within 24 Hours</div>
                                <p className="text-on-surface-variant text-sm leading-relaxed">Speed is our priority. Get initial feedback or
                                    candidate profiles in less than a day.</p>
                            </div>

                            <div className="bg-surface-container-lowest p-8 rounded-lg transition-all duration-300 hover:shadow-lg">
                                <span className="material-symbols-outlined text-secondary! text-4xl! mb-6">forum</span>
                                <div className="font-headline text-xl font-bold mb-3 text-on-surface">Free Hiring Consultation</div>
                                <p className="text-on-surface-variant text-sm leading-relaxed">Strategic advice to optimize your job
                                    descriptions and market positioning at no cost.</p>
                            </div>

                            <div className="bg-surface-container-lowest p-8 rounded-lg transition-all duration-300 hover:shadow-lg">
                                <span className="material-symbols-outlined text-secondary! text-4xl! mb-6">receipt_long</span>
                                <div className="font-headline text-xl font-bold mb-3 text-on-surface">Transparent Quotation</div>
                                <p className="text-on-surface-variant text-sm leading-relaxed">No hidden fees. We provide a clear, no-obligation
                                    quotation before we begin.</p>
                            </div>

                            <div className="bg-surface-container-lowest p-8 rounded-lg transition-all duration-300 hover:shadow-lg">
                                <span className="material-symbols-outlined text-secondary! text-4xl! mb-6">support_agent</span>
                                <div className="font-headline text-xl font-bold mb-3 text-on-surface">Personalized Support</div>
                                <p className="text-on-surface-variant text-sm leading-relaxed">A dedicated account manager who understands your
                                    company's unique culture.</p>
                            </div>

                            <div className="bg-surface-container-lowest p-8 rounded-lg transition-all duration-300 hover:shadow-lg">
                                <span className="material-symbols-outlined text-secondary! text-4xl! mb-6">terminal</span>
                                <div className="font-headline text-xl font-bold mb-3 text-on-surface">IT + Non-IT Expertise</div>
                                <p className="text-on-surface-variant text-sm leading-relaxed">Whether it is full-stack developers or sales
                                    executives, we have specialized teams.</p>
                            </div>

                            <div className="bg-surface-container-lowest p-8 rounded-lg transition-all duration-300 hover:shadow-lg">
                                <span className="material-symbols-outlined text-secondary! text-4xl! mb-6">public</span>
                                <div className="font-headline text-xl font-bold mb-3 text-on-surface">Pan-India Network</div>
                                <p className="text-on-surface-variant text-sm leading-relaxed">Access to a vast, active database of candidates
                                    across every major Indian hub.</p>
                            </div>
                        </div>
                    </div>
                </section>

            </div>

        </div>
    )
}

export default WhyChooseUs
