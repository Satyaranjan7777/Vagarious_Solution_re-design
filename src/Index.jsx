import React from 'react'
import { Routes, Route } from "react-router-dom";
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';
import ServicePage from './pages/ServicePage';
import EmployersPage from './pages/EmployersPage';
import ContactPage from './pages/ContactPage';
import CandidatesPage from './pages/CandidatesPage';
import ITRecruitmentPage from './pages/ITRecruitmentPage';
import NonITRecruitment from './pages/NonITRecruitment';
import PermanentStaffingPage from './pages/PermanentStaffingPage';
import ContractStaffingPage from './pages/ContractStaffingPage';
import SoftwareDevelopmentPage from './pages/SoftwareDevelopmentPage';
import ITOutlet from './component/servicePage/ITOutlet';
import NonITOutlet from './component/servicePage/NonITOutlet';
import PermanentOutlet from './component/servicePage/PermanentOutlet';
import ContractOutlet from './component/servicePage/ContractOutlet';
import SoftwareDevelopmentOutlet from './component/servicePage/SoftwareDevelopmentOutlet';

const Index = () => {
    return (
        <div>
            <Routes>
                <Route path='/' element={<HomePage />} />
                <Route path='/about' element={<AboutPage />} />
                <Route path='/service' element={<ServicePage />}>

                    <Route index element={<ITOutlet />} />
                    <Route path="non-it" element={<NonITOutlet />} />
                    <Route path="permanent" element={<PermanentOutlet />} />
                    <Route path="contract" element={<ContractOutlet />} />
                    <Route path="software" element={<SoftwareDevelopmentOutlet />} />

                </Route>


                <Route path='/ITRecruitment' element={< ITRecruitmentPage />} />
                <Route path='/NonITRecruitment' element={< NonITRecruitment />} />
                <Route path='/permanentStaffing' element={< PermanentStaffingPage />} />
                <Route path='/ContractStaffing' element={< ContractStaffingPage />} />

                <Route path='/SoftwareDevelopment' element={< SoftwareDevelopmentPage />} />


                <Route path='/employers' element={<EmployersPage />} />
                <Route path='/candidates' element={<CandidatesPage />} />
                <Route path='/contact' element={<ContactPage />} />

                <Route path='*' element={<NotFoundPage />} />
            </Routes>
        </div>
    )
}

export default Index





