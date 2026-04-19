import React from 'react'
import FooterSec from '../component/footer/FooterSec'
import NavBar from '../component/navbar/NavBar'
import CandidateHero from '../component/candidatePage/CandidateHero'
import CandidateBenefits from '../component/candidatePage/CandidateBenefits'
import MainJobBoardSection from '../component/candidatePage/MainJobBoardSection'

const CandidatesPage = () => {
  return (
  <div className="bg-[url('./assets/CandidateImg.jpg')] bg-contain ">
     <div className="h-100 w-100 bg-[#341b06c3]">
         <NavBar />
        <CandidateHero />
        <MainJobBoardSection />

        <CandidateBenefits />
         <FooterSec />
     </div>
    </div>
  )
}

export default CandidatesPage
