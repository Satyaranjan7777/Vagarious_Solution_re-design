import React from 'react'

const ClientReviewCard = () => {
    return (
        <div className='bg-surface w-110 rounded-xl p-3 flex flex-col gap-3 '>
            <div className='flex gap-2 text-xl'>
                <span className="bi-star-fill text-orange-500"></span>
                <span className="bi-star-fill text-orange-500"></span>
                <span className="bi-star-fill text-orange-500"></span>
                <span className="bi-star-fill text-orange-500"></span>
                <span className="bi-star-fill text-orange-500"></span>
            </div>
            <div className='text-gray-600'>"Vagarious Solutions transformed our hiring process. Their understanding of our tech requirements was exceptional, and they delivered top-notch candidates within our timeline."</div>
            <div>
                <div className='font-bold text-black text-lg'> Rajesh Kumar</div>
                <div className='text-gray-400'>CTO, Tech Solutions Inc.</div>
            </div>
        </div>
    )
}

export default ClientReviewCard
