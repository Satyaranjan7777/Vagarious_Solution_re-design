import React from 'react'

const ContractIndustries = () => {
  return (
     <div className='flex justify-center items-center bg-surface'>
      <div className='w-[90%]'>
         <section className="py-24 bg-surface">
            <div className="max-w-7xl mx-auto px-8">
                <div className="font-headline text-4xl font-bold mb-16 border-l-8 border-secondary-container pl-6">Core
                    Industries Served</div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-outline-variant/30">
                  
                    <div
                        className="p-12 border border-outline-variant/30 hover:bg-surface-container-lowest transition-colors cursor-default group">
                        <div className="font-headline font-bold text-xl mb-4">IT &amp; Technology</div>
                        <p className="text-on-surface-variant text-sm mb-6">Cloud Architects, Full-stack Devs, Cybersecurity
                            Experts, and AI Specialists.</p>
                        <span
                            className="material-symbols-outlined text-on-surface  opacity-50 text-6xl!  group-hover:opacity-30 transition-opacity">terminal</span>
                    </div>
                  
                    <div
                        className="p-12 border border-outline-variant/30 hover:bg-surface-container-lowest transition-colors cursor-default group">
                        <div className="font-headline font-bold text-xl mb-4">Engineering</div>
                        <p className="text-on-surface-variant text-sm mb-6">Mechanical, Electrical, and Structural engineers
                            for heavy infrastructure projects.</p>
                        <span
                            className="material-symbols-outlined text-on-surface  opacity-50 text-6xl!  group-hover:opacity-30 transition-opacity">precision_manufacturing</span>
                    </div>
                   
                    <div
                        className="p-12 border border-outline-variant/30 hover:bg-surface-container-lowest transition-colors cursor-default group">
                        <div className="font-headline font-bold text-xl mb-4">Digital Marketing</div>
                        <p className="text-on-surface-variant text-sm mb-6">SEO Strategists, Performance Marketers, and
                            Creative Directors for campaigns.</p>
                        <span
                            className="material-symbols-outlined text-on-surface  opacity-50 text-6xl!  group-hover:opacity-30 transition-opacity">ads_click</span>
                    </div>

                    <div
                        className="p-12 border border-outline-variant/30 hover:bg-surface-container-lowest transition-colors cursor-default group">
                        <div className="font-headline font-bold text-xl mb-4">Healthcare &amp; Pharma</div>
                        <p className="text-on-surface-variant text-sm mb-6">Clinical Researchers, Data Analysts, and
                            Healthcare Tech Consultants.</p>
                        <span
                            className="material-symbols-outlined text-on-surface  opacity-50 text-6xl!  group-hover:opacity-30 transition-opacity">medical_services</span>
                    </div>
                 
                    <div
                        className="p-12 border border-outline-variant/30 hover:bg-surface-container-lowest transition-colors cursor-default group">
                        <div className="font-headline font-bold text-xl mb-4">Customer Support</div>
                        <p className="text-on-surface-variant text-sm mb-6">Multilingual support teams and technical
                            helpdesk specialized for SaaS.</p>
                        <span
                            className="material-symbols-outlined text-on-surface  opacity-50 text-6xl!  group-hover:opacity-30 transition-opacity">support_agent</span>
                    </div>
                  
                    <div
                        className="p-12 border border-outline-variant/30 hover:bg-surface-container-lowest transition-colors cursor-default group">
                        <div className="font-headline font-bold text-xl mb-4">Finance &amp; Accounting</div>
                        <p className="text-on-surface-variant text-sm mb-6">CAs, Auditors, and Financial Analysts for
                            peak-season compliance tasks.</p>
                        <span
                            className="material-symbols-outlined text-on-surface  opacity-50 text-6xl!  group-hover:opacity-30 transition-opacity">account_balance_wallet</span>
                    </div>
                </div>
            </div>
        </section>

      </div>
    </div>
  )
}

export default ContractIndustries
