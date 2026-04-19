import React from 'react'
import NavBar from '../component/navbar/NavBar'
import FooterSec from '../component/footer/FooterSec'
import ContractHero from '../component/servicePage/contract_staffing/ContractHero'
import EngagementFrameworks from '../component/servicePage/contract_staffing/EngagementFrameworks'
import BusinessAdvantage from '../component/servicePage/contract_staffing/BusinessAdvantage'
import ContractIndustries from '../component/servicePage/contract_staffing/ContractIndustries'
import ContractProcess from '../component/servicePage/contract_staffing/ContractProcess'
import ContractCTA from '../component/servicePage/contract_staffing/ContractCTA'

const ContractStaffingPage = () => {
  return (
    <div className="bg-[url('https://media.istockphoto.com/id/1491192988/photo/working-towards-a-bright-future.jpg?s=612x612&w=0&k=20&c=8l6p4Br4Jg0HiPTGVsc1V4r6melejSNF2lh3vFhnwXs=')] bg-contain ">
     <div className="h-100 w-100 bg-[#271607c3]">
         <NavBar />
        <ContractHero />
        <EngagementFrameworks />
        <BusinessAdvantage />
        <ContractIndustries />
        <ContractProcess />
        <ContractCTA />
        
         <FooterSec />
     </div>
    </div>
  )
}

export default ContractStaffingPage
