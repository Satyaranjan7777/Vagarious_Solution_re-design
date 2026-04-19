import React from 'react'

const CandidateBenefits = () => {
  return (
    <div className='flex justify-center items-center bg-white'>
      <div className='w-[90%]'>
        <section class="py-24 px-8  overflow-hidden relative">
        <div class="max-w-screen-2xl mx-auto">
            <div class="text-center mb-16">
                <span class="font-label text-secondary! font-bold tracking-[0.2em] text-sm uppercase">WHY CHOOSE
                    US</span>
                <div class="font-headline text-4xl font-extrabold text-on-surface mt-4">Candidate Benefits</div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
               
                <div
                    class="p-10 bg-surface rounded-xl border-l-2 border-secondary! hover:shadow-xl transition-shadow group">
                    <div
                        class="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-6 text-secondary! group-hover:bg-secondary! group-hover:text-white! transition-all">
                        <span class="material-symbols-outlined">stars</span>
                    </div>
                    <h3 class="font-headline text-xl font-bold mb-4">Premium Opportunities</h3>
                    <p class="text-on-surface-variant text-sm leading-relaxed">Gain exclusive access to high-profile
                        roles and hidden job markets across industry leaders.</p>
                </div>
                
                <div
                    class="p-10 bg-surface rounded-xl border-l-2 border-secondary! hover:shadow-xl transition-shadow group">
                    <div
                        class="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-6 text-secondary! group-hover:bg-secondary! group-hover:text-white! transition-all">
                        <span class="material-symbols-outlined">psychology</span>
                    </div>
                    <h3 class="font-headline text-xl font-bold mb-4">Personalized Matching</h3>
                    <p class="text-on-surface-variant text-sm leading-relaxed">Our AI-driven matching ensures you only
                        see recommendations that align with your career goals.</p>
                </div>
               
                <div
                    class="p-10 bg-surface rounded-xl border-l-2 border-secondary! hover:shadow-xl transition-shadow group">
                    <div
                        class="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-6 text-secondary! group-hover:bg-secondary! group-hover:text-white! transition-all">
                        <span class="material-symbols-outlined">co_present</span>
                    </div>
                    <h3 class="font-headline text-xl font-bold mb-4">Interview Support</h3>
                    <p class="text-on-surface-variant text-sm leading-relaxed">Receive expert guidance and mock
                        interview sessions to boost your confidence and success rate.</p>
                </div>
               
                <div
                    class="p-10 bg-surface rounded-xl border-l-2 border-secondary! hover:shadow-xl transition-shadow group">
                    <div
                        class="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-6 text-secondary! group-hover:bg-secondary! group-hover:text-white! transition-all">
                        <span class="material-symbols-outlined">payments</span>
                    </div>
                    <h3 class="font-headline text-xl font-bold mb-4">Salary Negotiation</h3>
                    <p class="text-on-surface-variant text-sm leading-relaxed">We represent your interests to ensure you
                        receive the compensation package you truly deserve.</p>
                </div>
               
                <div
                    class="p-10 bg-surface rounded-xl border-l-2 border-secondary! hover:shadow-xl transition-shadow group">
                    <div
                        class="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-6 text-secondary! group-hover:bg-secondary! group-hover:text-white! transition-all">
                        <span class="material-symbols-outlined">school</span>
                    </div>
                    <h3 class="font-headline text-xl font-bold mb-4">Career Counseling</h3>
                    <p class="text-on-surface-variant text-sm leading-relaxed">Strategic advice from industry experts to
                        help you map out your long-term professional growth.</p>
                </div>
               
                <div
                    class="p-10 bg-surface rounded-xl border-l-2 border-secondary! hover:shadow-xl transition-shadow group">
                    <div
                        class="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-6 text-secondary! group-hover:bg-secondary! group-hover:text-white! transition-all">
                        <span class="material-symbols-outlined">shield_lock</span>
                    </div>
                    <h3 class="font-headline text-xl font-bold mb-4">100% Confidential</h3>
                    <p class="text-on-surface-variant text-sm leading-relaxed">Your data and job search status remain
                        strictly private throughout the entire recruitment cycle.</p>
                </div>
            </div>
        </div>
    </section>

      </div>
    </div>
  )
}

export default CandidateBenefits
