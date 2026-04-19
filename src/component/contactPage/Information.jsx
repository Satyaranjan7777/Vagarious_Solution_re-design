import React from 'react'
import SendMessage from './SendMessage'

const Information = () => {
    return (
        <div className='bg-[#f1f7ff] h-190 flex justify-center items-center'>
            <div className='w-[85%] row'>
                <div className='col-5  flex flex-col gap-3'>
                    <div className='text-2xl font-bold'>Contact Information</div>
                    <div className='flex gap-3'>
                        <div>
                            <div className='bg-orange-100 px-3 py-2 rounded-lg'>
                                <span className='bi bi-buildings text-orange-500 text-xl'></span>
                            </div>
                        </div>
                        <div>
                            <div className='font-bold '>Head Office</div>
                            <div className='text-gray-500'>Ground Floor, Shanmukh Empire, 83, Ayyappa Society Main Road, Madhapur, Hyderabad, Telangana-500081</div>
                        </div>
                    </div>
                    <div className='flex gap-3'>
                        <div>
                            <div className='bg-orange-100 px-3 py-2 rounded-lg'>
                                <span className='bi bi-telephone text-orange-500 text-xl'></span>
                            </div>
                        </div>
                        <div>
                            <div className='font-bold '>Phone</div>
                            <div className='text-gray-500'>+91 8919801095 <br /> +91 6304244117</div>
                        </div>
                    </div>
                    <div className='flex gap-3'>
                        <div>
                            <div className='bg-orange-100 px-3 py-2 rounded-lg'>
                                <span className='bi bi-envelope text-orange-500 text-xl'></span>
                            </div>
                        </div>
                        <div>
                            <div className='font-bold '>Email</div>
                            <div className='text-gray-500'>ops@vagarioussolutions.com</div>
                        </div>
                    </div>
                    <div className='flex gap-3'>
                        <div>
                            <div className='bg-orange-100 px-3 py-2 rounded-lg'>
                                <span className='bi bi-clock text-orange-500 text-xl'></span>
                            </div>
                        </div>
                        <div>
                            <div className='font-bold '>Business Hours</div>
                            <div className='text-gray-500'>Monday - Saturday: 9:00 AM - 6:00 PM</div>
                        </div>
                    </div>
                    <div className='font-bold'>Find Us</div>
                    <div className='h-65 w-110 border rounded-2xl'>
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.2810808618297!2d78.3895522750115!3d17.446255783451083!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91ac7d2a35b3%3A0xe30b8afc58d1c9ef!2sArah%20Infotech!5e0!3m2!1sen!2sin!4v1776101928353!5m2!1sen!2sin" className='h-100 w-100 border-none' allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                    </div>
                </div>
                <div className='col-7 bg-white rounded-2xl shadow-lg '>
                    <SendMessage />
                </div>
            </div>
        </div>
    )
}

export default Information
