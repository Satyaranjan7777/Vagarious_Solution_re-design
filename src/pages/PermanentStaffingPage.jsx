import React from 'react'
import NavBar from '../component/navbar/NavBar'
import FooterSec from '../component/footer/FooterSec'
import PermanentHero from '../component/servicePage/permanent_staffing/PermanentHero'
import IntegratedStaffing from '../component/servicePage/permanent_staffing/IntegratedStaffing'
import StrategicAdvantages from '../component/servicePage/permanent_staffing/StrategicAdvantages'
import RecruitmentFramework from '../component/servicePage/permanent_staffing/RecruitmentFramework'
import PermanentFinalCTA from '../component/servicePage/permanent_staffing/PermanentFinalCTA'
import JourneyStartsSec from '../component/servicePage/permanent_staffing/JourneyStartsSec'

const PermanentStaffingPage = () => {
  return (
    <div className="bg-[url('https://media.istockphoto.com/id/1491192988/photo/working-towards-a-bright-future.jpg?s=612x612&w=0&k=20&c=8l6p4Br4Jg0HiPTGVsc1V4r6melejSNF2lh3vFhnwXs=')] bg-contain ">
     <div className="h-100 w-100 bg-[#271607c3]">
         <NavBar />
        <PermanentHero />
        <IntegratedStaffing />
        <StrategicAdvantages />
        <RecruitmentFramework />
        <PermanentFinalCTA />
        <JourneyStartsSec />
         <FooterSec />
     </div>
    </div>
  )
}

export default PermanentStaffingPage
