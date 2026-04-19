import React from 'react'

const IndustryServed = () => {
  return (
   <div className='flex justify-center items-center bg-secondary-container'>
      <div className='w-[90%]'>

         <section className="py-24 text-white overflow-hidden" id="industries">
            <div className="max-w-360 mx-auto px-12">
                <div className="text-center mb-16">
                    <div className="font-headline text-4xl font-extrabold mb-4 tracking-tight">Industries Served</div>
                    <p className="font-body text-primary-fixed opacity-70">Tailored recruitment expertise for specialized
                        digital verticals.</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                   
                    <div
                        className="bg-white/5 border border-white/30! p-8 rounded-xl flex flex-col items-center text-center hover:bg-white/10 transition-colors cursor-default">
                        <span className="material-symbols-outlined text-secondary! text-3xl! mb-4">payments</span>
                        <div className="font-headline font-bold text-sm tracking-widest uppercase">Fintech</div>
                    </div>
                    <div
                        className="bg-white/5 border border-white/30! p-8 rounded-xl flex flex-col items-center text-center hover:bg-white/10 transition-colors cursor-default">
                        <span
                            className="material-symbols-outlined text-secondary! text-3xl! mb-4">monitor_heart</span>
                        <div className="font-headline font-bold text-sm tracking-widest uppercase">Healthcare</div>
                    </div>
                    <div
                        className="bg-white/5 border border-white/30! p-8 rounded-xl flex flex-col items-center text-center hover:bg-white/10 transition-colors cursor-default">
                        <span
                            className="material-symbols-outlined text-secondary! text-3xl! mb-4">shopping_cart</span>
                        <div className="font-headline font-bold text-sm tracking-widest uppercase">E-commerce</div>
                    </div>
                    <div
                        className="bg-white/5 border border-white/30! p-8 rounded-xl flex flex-col items-center text-center hover:bg-white/10 transition-colors cursor-default">
                        <span
                            className="material-symbols-outlined text-secondary! text-3xl! mb-4">cloud_queue</span>
                        <div className="font-headline font-bold text-sm tracking-widest uppercase">SaaS</div>
                    </div>
                    <div
                        className="bg-white/5 border border-white/30! p-8 rounded-xl flex flex-col items-center text-center hover:bg-white/10 transition-colors cursor-default">
                        <span
                            className="material-symbols-outlined text-secondary! text-3xl! mb-4">sports_esports</span>
                        <div className="font-headline font-bold text-sm tracking-widest uppercase">Gaming</div>
                    </div>
                    <div
                        className="bg-white/5 border border-white/30! p-8 rounded-xl flex flex-col items-center text-center hover:bg-white/10 transition-colors cursor-default">
                        <span className="material-symbols-outlined text-secondary! text-3xl! mb-4">school</span>
                        <div className="font-headline font-bold text-sm tracking-widest uppercase">EdTech</div>
                    </div>
                </div>
            </div>
        </section>
      </div>
    </div>
  )
}

export default IndustryServed
