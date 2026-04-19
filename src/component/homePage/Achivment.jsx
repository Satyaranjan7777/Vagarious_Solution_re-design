import React from 'react'

const Achivment = () => {
  return (
     <section className="bg-surface px-16 py-12 flex justify-center  ">
            <div className="grid grid-cols-4 gap-12 bg-surface-container-lowest p-12 rounded-xl w-[90%] shadow-md">
                <div className="space-y-2">
                    <p className="font-headline text-4xl font-extrabold text-on-surface">1500+</p>
                    <p className="label text-xs uppercase tracking-widest text-on-surface-variant font-semibold">Placements
                        Done</p>
                </div>
                <div className="space-y-2">
                    <p className="font-headline text-4xl font-extrabold text-on-surface">200+</p>
                    <p className="label text-xs uppercase tracking-widest text-on-surface-variant font-semibold">Client
                        Companies</p>
                </div>
                <div className="space-y-2">
                    <p className="font-headline text-4xl font-extrabold text-on-surface">98%</p>
                    <p className="label text-xs uppercase tracking-widest text-on-surface-variant font-semibold">Client
                        Satisfaction</p>
                </div>
                <div className="space-y-2">
                    <p className="font-headline text-4xl font-extrabold text-on-surface">15+</p>
                    <p className="label text-xs uppercase tracking-widest text-on-surface-variant font-semibold">Years
                        Experience</p>
                </div>
            </div>
        </section>
  )
}

export default Achivment
