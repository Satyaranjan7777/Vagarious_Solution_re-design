import React from 'react'
import NavBar from '../component/navbar/NavBar'
import HomeHero from '../component/homePage/HomeHero'
import RecruitmentSolution from '../component/homePage/RecruitmentSolution'
import Achivment from '../component/homePage/Achivment'
import WhyVagarious from '../component/homePage/WhyVagarious'
import Experties from '../component/homePage/Experties'
import ClientsReview from '../component/homePage/ClientsReview'
import FooterSec from '../component/footer/FooterSec'
import DualCTA from '../component/homePage/DualCTA'

const HomePage = () => {
  return (
    <div className="bg-[url('./assets/HomeImg.webp')] bg-contain ">
     <div className="h-100 w-100 bg-[#341b06c3]">
         <NavBar />
         <HomeHero />
         <Achivment />
         <RecruitmentSolution />
         <WhyVagarious />
         <Experties />
         <ClientsReview />
          <DualCTA />
         <FooterSec />
     </div>
    </div>
  )
}

export default HomePage
