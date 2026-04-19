import React from 'react'
import NavBar from '../component/navbar/NavBar'
import FooterSec from '../component/footer/FooterSec'
import SoftwareHero from '../component/servicePage/softwareDevelopment/SoftwareHero'
import SoftwareService from '../component/servicePage/softwareDevelopment/SoftwareService'
import TechStack from '../component/servicePage/IT_Recruitment/TechStack'
import SDTechStack from '../component/servicePage/softwareDevelopment/SDTechStack'
import SDProcess from '../component/servicePage/softwareDevelopment/SDProcess'
import StatusBar from '../component/servicePage/softwareDevelopment/StatusBar'
import SDCTA from '../component/servicePage/softwareDevelopment/SDCTA'

const SoftwareDevelopmentPage = () => {
  return (
    <div className="bg-[url('https://media.istockphoto.com/id/1491192988/photo/working-towards-a-bright-future.jpg?s=612x612&w=0&k=20&c=8l6p4Br4Jg0HiPTGVsc1V4r6melejSNF2lh3vFhnwXs=')] bg-contain ">
     <div className="h-100 w-100 bg-[#271607c3]">
         <NavBar />
       <SoftwareHero />
       <SoftwareService />
       <SDTechStack />
       <SDProcess />
       <StatusBar />
       <SDCTA />
         <FooterSec />
     </div>
    </div>
  )
}

export default SoftwareDevelopmentPage
