import React from 'react'
import IntegratedStaffingCard from './IntegratedStaffingCard'

const IntegratedStaffing = () => {
  return (
    <div className='flex justify-center items-center bg-surface'>
      <div className='w-[90%]'>
            <section className="py-32 px-12 max-w-360 mx-auto">
            <div className="mb-20 max-w-3xl">
                <div className="font-headline text-4xl font-extrabold text-secondary! tracking-tight mb-4 uppercase">
                    Integrated Staffing Solutions</div>
                <div className="h-1 w-24 bg-linear-to-br from-secondary to-secondary-container"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <IntegratedStaffingCard />
             <IntegratedStaffingCard />
             <IntegratedStaffingCard />
             <IntegratedStaffingCard />
                
            </div>
        </section>
      </div>
    </div>
  )
}

export default IntegratedStaffing
