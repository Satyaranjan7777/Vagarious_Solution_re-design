import React from 'react'

const StatusBar = () => {
  return (
  <div className='flex justify-center items-center bg-on-tertiary-container'> 
      <div className='w-[90%]'>
             <div className=" py-12 border-b border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="text-center">
                    <div className="text-3xl font-headline font-black text-secondary! mb-1">98%</div>
                    <div className="text-xs font-label uppercase tracking-widest secondary! text-on-tertiary-fixed-variant font-bold">
                        Satisfaction</div>
                </div>
                <div className="text-center">
                    <div className="text-3xl font-headline font-black text-secondary! mb-1">500+</div>
                    <div className="text-xs font-label uppercase tracking-widest secondary! text-on-tertiary-fixed-variant font-bold">
                        Companies</div>
                </div>
                <div className="text-center">
                    <div className="text-3xl font-headline font-black text-secondary! mb-1">10K+</div>
                    <div className="text-xs font-label uppercase tracking-widest secondary! text-on-tertiary-fixed-variant font-bold">
                        Placements</div>
                </div>
                <div className="text-center">
                    <div className="text-3xl font-headline font-black text-secondary! mb-1">24/7</div>
                    <div className="text-xs font-label uppercase tracking-widest secondary! text-on-tertiary-fixed-variant font-bold">Support
                    </div>
                </div>
            </div>
        </div>
    </div>
      </div>
    </div>
  )
}

export default StatusBar
