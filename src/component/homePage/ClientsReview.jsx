import React from 'react'
import ClientReviewCard from './ClientReviewCard'

const ClientsReview = () => {
  return (
   <div className='flex justify-center items-center bg-[#fff3eb] h-150 '>
            <div className='w-[85%] flex flex-col items-center'>
                <div className='flex flex-col justify-center items-center mt-10 w-[60%]'>
                    <div className='text-orange-500 text-md mb-2 font-semibold'>TESTIMONIALS</div>
                    <div className='text-6xl text-[#312b2a] font-black mb-4 text-center'>What Our Clients Say</div>
                    <div className='text-gray-500 text-xl mb-4 text-center'>Hear from the companies and professionals who have experienced our commitment to excellence.</div>
                </div>

              <div className='flex justify-center gap-4'>
                <ClientReviewCard />
                <ClientReviewCard />
                <ClientReviewCard />
              </div>

            </div>
        </div>
  )
}

export default ClientsReview
