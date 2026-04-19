import React from 'react'

const CandidateHero = () => {
  return (
    <div className=' flex justify-center items-center bg-transparent'>
      <div className='w-[90%]'>
        <section className="relative py-12 px-8 overflow-hidden">
        <div className="max-w-screen-2xl mx-auto relative z-10">
            <div className="flex flex-col max-w-3xl">
                <span className="font-label text-on-surface font-bold tracking-[0.2em] text-sm mb-4 uppercase">FOR
                    JOB SEEKERS</span>
                <div
                    className="font-headline text-5xl md:text-7xl font-bold text-primary-fixed leading-tight tracking-tighter mb-6">
                    Your Next Career Move Starts Here
                </div>
                <p className="font-body text-xl text-gray-300 opacity-90 leading-relaxed mb-10 max-w-2xl">
                    Explore exciting opportunities with top companies across IT and Non-IT sectors. We curate roles that
                    match your architectural career vision.
                </p>
                <div className="flex flex-wrap gap-4">
                    <button
                        className="bg-linear-to-br from-secondary to-secondary-container text-white font-label font-bold px-8 py-4! rounded-xl! transition-all hover:opacity-90">Update
                        Profile</button>
                    <button
                        className="border border-outline-variant border-opacity-20 text-white font-label font-bold px-8 py-4! rounded-xl! hover:bg-white/5 transition-all">View
                        Jobs</button>
                </div>
            </div>
        </div>
       
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
            <div
                className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-secondary-container to-transparent blur-3xl">
            </div>
        </div>
    </section>
      </div>
    </div>
  )
}

export default CandidateHero
