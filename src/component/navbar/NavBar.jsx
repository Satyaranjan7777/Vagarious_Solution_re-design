import React, { useState, useEffect } from 'react'
import Logo from './Logo'
import QuickLinks from './QuickLinks'
import Socials from './Socials'

const NavBar = () => {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <div className={`flex justify-center text-white sticky top-0 z-50 transition-colors duration-300 ${
            scrolled ? 'bg-white text-black! shadow-md' : 'bg-transparent'
        }`}>
            <div className='w-[85%] flex justify-between'>
                <Logo />
                <QuickLinks />
              
            </div>
        </div>
    )
}

export default NavBar