import React from 'react'

const TechStack = () => {
  return (
    <div className='flex justify-center items-center bg-surface'>
      <div className='w-[90%]'>
            <section className="py-24  overflow-hidden" id="stack">
            <div className="max-w-360 mx-auto px-12">
                <div className="mb-16">
                    <div className="font-headline text-3xl font-bold text-on-surface mb-4">Comprehensive Tech Stack Coverage
                    </div>
                    <div className="h-1 w-20 bg-secondary-container"></div>
                </div>
                <div className="flex flex-col gap-12">
                   
                    <div className="flex items-center gap-8 overflow-x-auto pb-4 no-scrollbar">
                        <span
                            className="font-label text-[10px] font-black uppercase tracking-widest text-on-surface-variant shrink-0 w-24">Programming</span>
                        <div className="flex gap-3">
                            <span
                                className="bg-surface-container-high px-6 py-2 rounded-full font-label text-xs font-bold text-on-surface">Python</span>
                            <span
                                className="bg-surface-container-high px-6 py-2 rounded-full font-label text-xs font-bold text-on-surface">Java</span>
                            <span
                                className="bg-surface-container-high px-6 py-2 rounded-full font-label text-xs font-bold text-on-surface">C#</span>
                            <span
                                className="bg-surface-container-high px-6 py-2 rounded-full font-label text-xs font-bold text-on-surface">Rust</span>
                            <span
                                className="bg-surface-container-high px-6 py-2 rounded-full font-label text-xs font-bold text-on-surface">Go</span>
                            <span
                                className="bg-surface-container-high px-6 py-2 rounded-full font-label text-xs font-bold text-on-surface">TypeScript</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-8 overflow-x-auto pb-4 no-scrollbar">
                        <span
                            className="font-label text-[10px] font-black uppercase tracking-widest text-on-surface-variant shrink-0 w-24">Frontend</span>
                        <div className="flex gap-3">
                            <span
                                className="bg-surface-container-high px-6 py-2 rounded-full font-label text-xs font-bold text-on-surface">React</span>
                            <span
                                className="bg-surface-container-high px-6 py-2 rounded-full font-label text-xs font-bold text-on-surface">Vue.js</span>
                            <span
                                className="bg-surface-container-high px-6 py-2 rounded-full font-label text-xs font-bold text-on-surface">Angular</span>
                            <span
                                className="bg-surface-container-high px-6 py-2 rounded-full font-label text-xs font-bold text-on-surface">Next.js</span>
                            <span
                                className="bg-surface-container-high px-6 py-2 rounded-full font-label text-xs font-bold text-on-surface">Svelte</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-8 overflow-x-auto pb-4 no-scrollbar">
                        <span
                            className="font-label text-[10px] font-black uppercase tracking-widest text-on-surface-variant shrink-0 w-24">Cloud
                            &amp; DevOps</span>
                        <div className="flex gap-3">
                            <span
                                className="bg-surface-container-high px-6 py-2 rounded-full font-label text-xs font-bold text-on-surface">AWS</span>
                            <span
                                className="bg-surface-container-high px-6 py-2 rounded-full font-label text-xs font-bold text-on-surface">Azure</span>
                            <span
                                className="bg-surface-container-high px-6 py-2 rounded-full font-label text-xs font-bold text-on-surface">Kubernetes</span>
                            <span
                                className="bg-surface-container-high px-6 py-2 rounded-full font-label text-xs font-bold text-on-surface">Terraform</span>
                            <span
                                className="bg-surface-container-high px-6 py-2 rounded-full font-label text-xs font-bold text-on-surface">Docker</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
      </div>
    </div>
  )
}

export default TechStack
