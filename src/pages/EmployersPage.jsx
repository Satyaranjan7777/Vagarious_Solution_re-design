import React from 'react'
import EmployersHero from '../component/employers/EmployersHero'
import NavBar from '../component/navbar/NavBar'
import FooterSec from '../component/footer/FooterSec'
import HowItWorks from '../component/employers/HowItWorks'
import WhyChooseUs from '../component/employers/WhyChooseUs'
import Experties from '../component/homePage/Experties'
import CTABanner from '../component/employers/CTABanner'

const EmployersPage = () => {
  return (
   <div className="bg-secondary-container bg-contain ">
     <div className="h-100 w-100 bg-[#4c290ac3]">
         <NavBar />
      <EmployersHero />
      <HowItWorks />
      <WhyChooseUs />
      <div className='bg-surface'>
        <Experties />
        <CTABanner />
      </div>
         <FooterSec />
         
     </div>
    </div>
  )
}

export default EmployersPage
