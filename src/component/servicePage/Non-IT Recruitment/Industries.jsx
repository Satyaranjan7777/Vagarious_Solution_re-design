import React from 'react'

const Industries = () => {
  return (
    <div className='flex justify-center items-center bg-surface-container-low'>
      <div className='w-[90%]'>
        <section className="py-24 ">
        <div className="max-w-7xl mx-auto px-8 text-center mb-16">
            <span className="label-md font-bold tracking-widest text-secondary! uppercase mb-4 block">Industry
                Landscape</span>
            <div className="font-headline font-extrabold text-4xl! text-orange-500">Sectors We Specialize In</div>
        </div>
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-3 gap-8">
           
            <div
                className="bg-surface-container p-8 rounded-xl border-b-4 border-transparent hover:border-secondary transition-all group">
                <span className="material-symbols-outlined text-4xl! text-secondary! mb-6 block">shopping_cart</span>
                <div className="font-headline font-bold text-xl mb-4">Retail &amp; E-commerce</div>
                <p className="text-on-surface-variant text-sm leading-relaxed">Sample Roles: Store Managers, Category Leads,
                    Digital Strategists, Logistics Planners.</p>
            </div>
            <div
                className="bg-surface-container p-8 rounded-xl border-b-4 border-transparent hover:border-secondary transition-all group">
                <span className="material-symbols-outlined text-4xl! text-secondary! mb-6 block">factory</span>
                <div className="font-headline font-bold text-xl mb-4">Manufacturing</div>
                <p className="text-on-surface-variant text-sm leading-relaxed">Sample Roles: Plant HR, Supply Chain Heads,
                    Operations Leads, Quality Control.</p>
            </div>
            <div
                className="bg-surface-container p-8 rounded-xl border-b-4 border-transparent hover:border-secondary transition-all group">
                <span className="material-symbols-outlined text-4xl! text-secondary! mb-6 block">medical_services</span>
                <div className="font-headline font-bold text-xl mb-4">Healthcare</div>
                <p className="text-on-surface-variant text-sm leading-relaxed">Sample Roles: Admin Directors, Patient Care
                    Coordinators, Medical Billing, PR.</p>
            </div>
            <div
                className="bg-surface-container p-8 rounded-xl border-b-4 border-transparent hover:border-secondary transition-all group">
                <span className="material-symbols-outlined text-4xl! text-secondary! mb-6 block">school</span>
                <div className="font-headline font-bold text-xl mb-4">Education</div>
                <p className="text-on-surface-variant text-sm leading-relaxed">Sample Roles: Academic Heads, Admissions
                    Officers, Registrar, Student Success.</p>
            </div>
            <div
                className="bg-surface-container p-8 rounded-xl border-b-4 border-transparent hover:border-secondary transition-all group">
                <span className="material-symbols-outlined text-4xl! text-secondary! mb-6 block">local_shipping</span>
                <div className="font-headline font-bold text-xl mb-4">Logistics &amp; Transportation</div>
                <p className="text-on-surface-variant text-sm leading-relaxed">Sample Roles: Route Optimizers, Warehouse
                    Leads, Fleet Managers, Ops Analysts.</p>
            </div>
            <div
                className="bg-surface-container p-8 rounded-xl border-b-4 border-transparent hover:border-secondary transition-all group">
                <span className="material-symbols-outlined text-4xl! text-secondary! mb-6 block">account_balance</span>
                <div className="font-headline font-bold text-xl mb-4">Banking &amp; Finance</div>
                <p className="text-on-surface-variant text-sm leading-relaxed">Sample Roles: Branch Managers, Wealth
                    Advisors, Compliance Officers, Loan Processors.</p>
            </div>
        </div>
    </section>
    </div>
    </div>
  )
}

export default Industries
