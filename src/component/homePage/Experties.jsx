import React from 'react'

const Experties = () => {
  return (
   <div className='flex justify-center items-center bg-surface '>
    <section className=" px-16 py-24 text-center w-[90%]">
            <div className="font-headline text-4xl font-bold mb-12 text-on-surface">Expertise Across Sectors</div>
            <div className="flex flex-wrap justify-center gap-4">
                <span
                    className="px-8 py-3 bg-surface-container-high text-on-surface-variant rounded-full font-bold label text-xs uppercase tracking-widest hover:bg-secondary hover:text-white transition-all cursor-default">IT
                    &amp; Software</span>
                <span
                    className="px-8 py-3 bg-surface-container-high text-on-surface-variant rounded-full font-bold label text-xs uppercase tracking-widest hover:bg-secondary hover:text-white transition-all cursor-default">BFSI</span>
                <span
                    className="px-8 py-3 bg-surface-container-high text-on-surface-variant rounded-full font-bold label text-xs uppercase tracking-widest hover:bg-secondary hover:text-white transition-all cursor-default">Healthcare</span>
                <span
                    className="px-8 py-3 bg-surface-container-high text-on-surface-variant rounded-full font-bold label text-xs uppercase tracking-widest hover:bg-secondary hover:text-white transition-all cursor-default">Manufacturing</span>
                <span
                    className="px-8 py-3 bg-surface-container-high text-on-surface-variant rounded-full font-bold label text-xs uppercase tracking-widest hover:bg-secondary hover:text-white transition-all cursor-default">Retail</span>
                <span
                    className="px-8 py-3 bg-surface-container-high text-on-surface-variant rounded-full font-bold label text-xs uppercase tracking-widest hover:bg-secondary hover:text-white transition-all cursor-default">BPO</span>
            </div>
        </section>
  </div>
  )
}

export default Experties
