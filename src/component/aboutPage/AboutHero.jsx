import React from 'react'

const AboutHero = () => {
  return (
    <div className='flex justify-center items-center bg-surface min-h-180'>
      <div className='w-[90%]'>
         <section className="grid md:grid-cols-2 items-stretch ">
        <div className="relative overflow-hidden group">
            <img alt="Business team meeting"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                data-alt="Modern business team having a collaborative meeting in a glass-walled conference room with moody cinematic lighting and navy tones"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuACLLYP_SLHleBCZL_xGKxVQC7tX37rF0jvxSL5CJwZ58HvxclyOxWccZcL46Gm8m63PIzuwsOL9VLSN-na7oJ8TWw9V_DGp12H0JriXniuGxZr73HsY5BdLDQbmhudLcg0BwAIlE8al-5bdwCRdZMWEcFJJ59cgp7hemF-1WBxN1zvfFhx3TyJSvUjp2UJQjt6yJhJxlp0e7hrJUu8Ab7d4m0bDuPWs0BGRK3PeG_cqLUUFr8GWeiU1kK0LRXduSX4Y7X02CqFRQc" />
            <div className="absolute inset-0 bg-primary-container/70 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-linear-to-r from-primary-container/40 to-transparent"></div>
        </div>
        <div className="bg-surface flex flex-col justify-center px-12 lg:px-12 py-20 space-y-3">
            <div>
                <span className="text-secondary font-label font-bold tracking-[0.2em] text-xs uppercase">ABOUT VAGARIOUS
                    SOLUTIONS</span>
                <div
                    className="mt-4 font-headline text-4xl lg:text-6xl font-extrabold text-on-surface tracking-tight leading-[1.1]">
                    Building Bridges Between <span className="text-secondary-container">Talent</span> &amp; Opportunity
                </div>
            </div>
            <p className="text-on-surface-variant text-lg leading-relaxed max-w-lg">
                For over a decade, we've been the trusted recruitment partner for businesses across India, helping them
                find exceptional talent that drives success.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
                <button
                    className="bg-linear-to-br from-secondary! to-secondary-container text-white px-8 py-4! rounded-xl! font-bold tracking-wide hover:scale-95 transition-transform duration-200">Partner
                    With Us</button>
                <button
                    className="border-2 border-outline-variant text-on-surface px-8 py-4! rounded-xl! font-bold tracking-wide hover:bg-surface-container-low transition-all duration-200">Get
                    in Touch</button>
            </div>
        </div>
    </section>
      </div>
    </div>
  )
}

export default AboutHero
