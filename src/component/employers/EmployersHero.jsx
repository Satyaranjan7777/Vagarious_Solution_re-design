import React from 'react'

const EmployersHero = () => {
  return (
    <div className='items-center flex justify-center bg-surface min-h-180'>
      <div className='w-[90%]'>
        <section className="flex flex-col md:flex-row  ">
      <div className="md:w-1/2 bg-[#866b628a] flex flex-col justify-center px-12 md:px-10 ">
        <span className="font-label font-bold tracking-[0.2em] text-secondary-fixed-dim text-sm mb-6">FOR EMPLOYERS</span>
        <div className=" text-5xl md:text-7xl font-bold text-white leading-tight mb-8 tracking-tight">Build
          Your Dream Team With Us</div>
        <p className="text-primary-fixed text-lg md:text-xl leading-relaxed mb-10 opacity-90 max-w-xl">
          Partner with Vagarious Solutions for reliable, efficient, and cost-effective recruitment services tailored to
          your unique architectural and technical needs.
        </p>
        <div className="flex flex-col sm:flex-row gap-6">
          <button
            className="bg-linear-to-br from-secondary to-secondary-container text-white font-bold py-4! px-8 rounded-xl! hover:scale-95 duration-150 transition-transform">Submit
            Requirement</button>
          <button
            className="border-2 border-white text-white font-bold py-4! px-8 rounded-xl! hover:bg-white/10 hover:scale-95 duration-150 transition-transform">Talk
            to Expert</button>
        </div>
      </div>
      <div className="md:w-1/2 relative min-h-102">
        <img alt="Recruitment Team Meeting" className="w-full h-full object-cover"
          data-alt="Modern high-end office meeting with diverse professionals collaborating around a glass table in a bright architectural space"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhNSr40MXmqJsayr_miRyj9Vnlhp-890hZtp0NyVDfmh6coI2qTZlZiZyS7QGdpWFwE6fZ-bFUQY88LUFltxOFGOuyfaQ_Cm0tfgKiTuXmnd_8A1ka-7fsr0Eb6ZEowPasp5EkKS5BAiz25J3WUPRO8eNgk0WA-MjzI59icnDRFCi-rCRGSIM-7cuplKybPQAFrtNUdZW2sReN2LlSvpPvCa-NAkJKlUx-kaprczDxrrHvkrMlqyGRbstzFoiPJJMll78UE9VnfFg" />
        
        <div className="absolute bottom-12 left-12 flex gap-4">
          <div className="bg-white/90 backdrop-blur-md p-3! rounded-xl shadow-2xl flex items-center gap-4">
            <div className="bg-secondary/10 p-3 rounded-full">
              <span className="material-symbols-outlined text-secondary font-bold">corporate_fare</span>
            </div>
            <div>
              <div className="text-xl font-black text-on-surface font-headline">200+</div>
              <p className="text-sm font-medium text-on-surface-variant">Companies Served</p>
            </div>
          </div>
          <div className="bg-white/90 backdrop-blur-md p-3! rounded-xl shadow-2xl flex items-center gap-4">
            <div className="bg-secondary/10 p-3 rounded-full">
              <span className="material-symbols-outlined text-secondary font-bold"
                style={{fontVariationSettings: "'FILL' 1"}}>stars</span>
            </div>
            <div>
              <div className="text-xl font-black text-on-surface font-headline">98%</div>
              <p className="text-sm font-medium text-on-surface-variant">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
      </div>
    </div>
  )
}

export default EmployersHero
