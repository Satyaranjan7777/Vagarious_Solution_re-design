import React from 'react'
import NavBar from '../component/navbar/NavBar'
import FooterSec from '../component/footer/FooterSec'
import NonITHero from '../component/servicePage/Non-IT Recruitment/NonITHero'
import BussinessFunction from '../component/servicePage/Non-IT Recruitment/BussinessFunction'
import Industries from '../component/servicePage/Non-IT Recruitment/Industries'
import Advantages from '../component/servicePage/Non-IT Recruitment/Advantages'
import Process from '../component/servicePage/Non-IT Recruitment/Process'
import NonITCTA from '../component/servicePage/Non-IT Recruitment/NonITCTA'
import BottomStartBlock from '../component/servicePage/Non-IT Recruitment/BottomStartBlock'

const NonITRecruitment = () => {
  return (
     <div className="bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuCN57F6OSoOm4N0TjNfozLbXW1fjBwKoSnYmUV0YhVWR_uS0qGY5A8kGRiMopR-HNikW_MH17tkBUn4CRNXUHJ1bK5JRfo9ZwjbdWoFs44mds3L9SsbMO3PsITxFMaA2dvPjLLgtJGE9lgjh_Li6mN6PVhERiAhaiMEY3E0MgOtv7ZZOWlaGssanXJkkNbo2rr086Ptt7ZqWpMMNK5UvqjhDp2ZmgTwCsg_ER_MAXMdqLyFxSz4xrZtRSc7sunAzvNG6jncQL6fqxA')] bg-contain  ">
     <div className="h-100 w-100 bg-[#301b08c3]">
         <NavBar />
        <NonITHero />
        <BussinessFunction />
        <Industries />
        <Advantages />
        <Process />
        <NonITCTA />
        <BottomStartBlock />
         <FooterSec />
     </div>
    </div>
  )
}

export default NonITRecruitment
