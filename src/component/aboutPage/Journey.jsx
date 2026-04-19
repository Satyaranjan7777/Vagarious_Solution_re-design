import React from 'react'

const Journey = () => {
    return (
        <div className='flex justify-center items-cente bg-surface-container '>
            <div className='w-[90%]'>
                <section className="py-12 px-12 lg:px-24 ">
                    <div className="max-w-screen-2xl mx-auto grid md:grid-cols-2 gap-20">

                        <div className="space-y-12">
                            <div className="font-headline text-4xl font-bold text-on-surface">Our Journey</div>
                            <div className="relative border-l-2 border-outline-variant pl-8 space-y-12 ml-4">
                                <div className="relative">
                                    <div
                                        className="absolute -left-10 top-1 w-4 h-4 rounded-full bg-secondary ring-4 ring-[#ffd2b8]">
                                    </div>
                                    <span className="text-secondary! font-bold text-sm tracking-widest uppercase">2019</span>
                                    <div className="text-xl font-bold mt-1">The Foundation</div>
                                    <p className="text-on-surface-variant mt-2">Vagarious Solutions was established with a clear focus on simplifying recruitment through a people-first and quality-driven approach.</p>
                                </div>
                                <div className="relative">
                                    <div
                                        className="absolute -left-10 top-1 w-4 h-4 rounded-full bg-outline-variant ring-4 ring-[#ffd2b8]">
                                    </div>
                                    <span className="text-on-surface-variant font-bold text-sm tracking-widest uppercase">2020</span>
                                    <div className="text-xl font-bold mt-1">Business Expansion</div>
                                    <p className="text-on-surface-variant mt-2">Our operations expanded to key metropolitan cities, strengthening our presence in major hiring markets such as Bangalore, Mumbai, and Delhi.</p>
                                </div>
                                <div className="relative">
                                    <div
                                        className="absolute -left-10 top-1 w-4 h-4 rounded-full bg-outline-variant ring-4 ring-[#ffd2b8]">
                                    </div>
                                    <span className="text-on-surface-variant font-bold text-sm tracking-widest uppercase">2021</span>
                                    <div className="text-xl font-bold mt-1">Focus on IT Hiring</div>
                                    <p className="text-on-surface-variant mt-2">To meet increasing demand in the technology sector, we introduced a dedicated IT recruitment practice to support evolving business needs.</p>
                                </div>
                                <div className="relative">
                                    <div
                                        className="absolute -left-10 top-1 w-4 h-4 rounded-full bg-outline-variant ring-4 ring-[#ffd2b8]">
                                    </div>
                                    <span className="text-on-surface-variant font-bold text-sm tracking-widest uppercase">2022</span>
                                    <div className="text-xl font-bold mt-1">Placement Milestone</div>
                                    <p className="text-on-surface-variant mt-2">We successfully crossed 1,000+ placements and partnered with over 150 organizations, reflecting growing trust from clients across industries.</p>
                                </div>
                                <div className="relative">
                                    <div
                                        className="absolute -left-10 top-1 w-4 h-4 rounded-full bg-secondary-container ring-4 ring-[#ffd2b8]">
                                    </div>
                                    <span
                                        className="text-secondary-container font-bold text-sm tracking-widest uppercase">2024-2026</span>
                                    <div className="text-xl font-bold mt-1">Pan-India Growth</div>
                                    <p className="text-on-surface-variant mt-2">With an expanded service portfolio, we now support clients across major cities in India, continuing to grow alongside our partners and candidates.</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col justify-center">
                            <div className="bg-surface p-12 rounded-xl shadow-sm border border-outline-variant/10">
                                <div className="font-headline text-3xl font-bold mb-6 text-orange-500">The Vagarious Philosophy
                                </div>
                                <p className="text-on-surface-variant text-lg leading-relaxed mb-6">
                                    We believe that talent is the lifeblood of any organization. Our mission is to strip away the
                                    complexities of recruitment, creating a seamless conduit between ambitious professionals and the
                                    companies that need them most.
                                </p>
                                <p className="text-on-surface-variant text-lg leading-relaxed">
                                    By combining deep industry insights with a human-centric approach, we ensure that every
                                    placement isn't just a hire, but a strategic alignment of values and goals. Our legacy is built
                                    on the success of the 1500+ individuals we've helped find their professional home.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default Journey
