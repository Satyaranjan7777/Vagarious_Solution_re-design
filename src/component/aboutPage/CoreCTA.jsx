import React from 'react'

const CoreCTA = () => {
    return (
        <div className='flex justify-center items-center bg-surface min-h-150'>
            <div className='w-[90%]'>
                <section className="py-24 px-12">
                    <div className="max-w-5xl mx-auto bg-primary-container rounded-3xl p-16 text-center relative overflow-hidden">
                        <div className="absolute inset-0 opacity-10 pointer-events-none">
                            <div className="absolute top-0 left-0 w-64 h-64 bg-secondary rounded-full blur-[100px]"></div>
                            <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary-container rounded-full blur-[100px]"></div>
                        </div>
                        <div className="relative z-10">
                            <div className="font-headline text-4xl md:text-5xl font-extrabold text-white  tracking-tight">Join Our
                                Network of 200+ Companies</div>
                            <p className="text-primary-fixed my-8! opacity-70 text-lg  max-w-2xl mx-auto font-body">
                                Experience the architectural difference in IT staffing. Whether you're looking for world-class
                                talent or your next career-defining role, we are here to bridge the gap.
                            </p>
                            <div className="flex flex-col sm:flex-row justify-center gap-6">
                                <button
                                    className="bg-linear-to-br from-secondary to-secondary-container text-white px-10 py-4! rounded-lg! font-bold tracking-wide hover:scale-95 transition-transform">Partner
                                    With Us</button>
                                <button
                                    className="border border-outline-variant text-white px-10 py-4! rounded-lg! font-bold tracking-wide hover:bg-white/10 transition-colors">Find
                                    Jobs</button>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default CoreCTA
