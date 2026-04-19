import React from 'react'

const Socials = () => {
  return (
    <div className='flex '>
      <div className='flex gap-3 items-center text-lg text-white'> 
        <div className='bg-blue-500 rounded-full  px-4! py-2 transform transition-all duration-300 ease-in-out hover:scale-110 hover:rotate-7'><span className='bi bi-linkedin   text-2xl'></span></div>
        <div className='bg-[#ec4899] rounded-full   px-4! py-2 transform transition-all duration-300 ease-in-out hover:scale-110 hover:rotate-7'><span className='bi bi-instagram  text-2xl '></span></div>
        <div className='bg-blue-600 rounded-full   px-4! py-2 transform transition-all duration-300 ease-in-out hover:scale-110 hover:rotate-7'><span className='bi bi-facebook   text-2xl'></span></div>
        <div className='bg-red-600 rounded-full   px-4! py-2 transform transition-all duration-300 ease-in-out hover:scale-110 hover:rotate-7'><span className='bi bi-youtube   text-2xl'></span></div>
        <div className='bg-green-500 rounded-full   px-4! py-2 transform transition-all duration-300 ease-in-out hover:scale-110 hover:rotate-7'><span className='bi bi-chat   text-2xl'></span></div>
      </div>
    </div>
  )
}

export default Socials
