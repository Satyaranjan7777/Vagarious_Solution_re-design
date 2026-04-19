import React from 'react'
import NavBar from '../component/navbar/NavBar'
import FooterSec from '../component/footer/FooterSec'
import AboutHero from '../component/aboutPage/AboutHero'
import Journey from '../component/aboutPage/Journey'
import MissionVision from '../component/aboutPage/MissionVision'
import CoreValue from '../component/aboutPage/CoreValue'
import CoreCTA from '../component/aboutPage/CoreCTA'

const AboutPage = () => {
  return (
  <div className="bg-secondary-container bg-contain ">
     <div className="h-100 w-100 bg-[#341b06c3]">
         <NavBar />
        <AboutHero />
            <Journey />
            <MissionVision />
            <CoreValue />
            <CoreCTA />
         <FooterSec />
     </div>
    </div>
  )
}

export default AboutPage
