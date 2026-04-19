import React from 'react'
import NavBar from '../component/navbar/NavBar'
import FooterSec from '../component/footer/FooterSec'
import ITHero from '../component/servicePage/IT_Recruitment/ITHero'
import TechStack from '../component/servicePage/IT_Recruitment/TechStack'
import ITRoles from '../component/servicePage/IT_Recruitment/ITRoles'
import IndustryServed from '../component/servicePage/IT_Recruitment/IndustryServed'

const ITRecruitmentPage = () => {
  return (
    <div className="bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuCN57F6OSoOm4N0TjNfozLbXW1fjBwKoSnYmUV0YhVWR_uS0qGY5A8kGRiMopR-HNikW_MH17tkBUn4CRNXUHJ1bK5JRfo9ZwjbdWoFs44mds3L9SsbMO3PsITxFMaA2dvPjLLgtJGE9lgjh_Li6mN6PVhERiAhaiMEY3E0MgOtv7ZZOWlaGssanXJkkNbo2rr086Ptt7ZqWpMMNK5UvqjhDp2ZmgTwCsg_ER_MAXMdqLyFxSz4xrZtRSc7sunAzvNG6jncQL6fqxA')] bg-contain ">
     <div className="h-100 w-100 bg-[#301b08c3]">
         <NavBar />
       <ITHero />
        <TechStack />
            <ITRoles />
            <IndustryServed />
         <FooterSec />
     </div>
    </div>
  )
}

export default ITRecruitmentPage
