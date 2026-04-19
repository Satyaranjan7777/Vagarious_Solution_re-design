import React from 'react'
import NavBar from '../component/navbar/NavBar'
import FooterSec from '../component/footer/FooterSec'
import ServiceHome from '../component/servicePage/ServiceHome'
import TabbedInterface from '../component/servicePage/TabbedInterface'
import StaffingModelSec from '../component/servicePage/StaffingModelSec'

const ServicePage = () => {
  return (
  <div className="bg-[url('https://vagarious-420.netlify.app/assets/hero-employers-CWJRGpiX.jpg')] bg-contain ">
     <div className="h-100 w-100 bg-[#341c08c3]">
         <NavBar />
        <ServiceHome />
        <TabbedInterface />
        <StaffingModelSec />
         <FooterSec />
     </div>
    </div>
  )
}

export default ServicePage
