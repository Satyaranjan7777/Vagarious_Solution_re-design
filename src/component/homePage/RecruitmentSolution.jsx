import React from 'react'
import HistoryEduIcon from '@mui/icons-material/HistoryEdu';
import ComputerIcon from '@mui/icons-material/Computer';
import HubIcon from '@mui/icons-material/Hub';
import BadgeIcon from '@mui/icons-material/Badge';
import { Link } from 'react-router-dom';

const RecruitmentSolution = () => {
  return (
  <div className='flex justify-center items-center bg-surface  text-black'>
     <section className="bg-surface px-16 py-24 w-[90%]">
            <div className="flex justify-between items-end mb-16">
                <div>
                    <div className="font-headline text-4xl font-bold text-on-surface tracking-tight mb-4">Comprehensive
                        Recruitment Solutions</div>
                    <div className="h-1 w-24 bg-secondary!"></div>
                </div>
                <Link to="/service"> <button
                    className="label font-bold text-secondary! uppercase! tracking-widest hover:underline transition-all ">Explore
                    All Services</button></Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div
                    className="group p-10 bg-surface-container-low hover:bg-surface-container-high transition-color   hover:shadow-lg flex items-center space-x-8 rounded-lg">
                    <div
                        className="w-16 h-16 bg-white flex items-center justify-center rounded-lg shadow-sm group-hover:scale-110 transition-transform">
                        <span> <ComputerIcon className="material-symbols-outlined text-secondary! text-3xl!" /> </span>
                    </div>
                    <div>
                        <div className="font-headline text-black text-xl font-bold mb-2">IT Recruitment</div>
                        <p className="text-on-surface-variant text-sm">Specialized tech talent sourcing for agile teams and
                            complex architectures.</p>
                    </div>
                </div>
                <div
                    className="group p-10 bg-surface-container-low hover:bg-surface-container-high transition-colors hover:shadow-lg flex items-center space-x-8 rounded-lg">
                    <div
                        className="w-16 h-16 bg-white flex items-center justify-center rounded-lg shadow-sm group-hover:scale-110 transition-transform">
                        <span > <HubIcon className="material-symbols-outlined text-secondary! text-3xl!" /> </span>
                    </div>
                    <div>
                        <div className="font-headline text-xl font-bold mb-2">Non-IT Recruitment</div>
                        <p className="text-on-surface-variant text-sm">Across-the-board staffing for corporate roles, HR,
                            and operations.</p>
                    </div>
                </div>
                <div
                    className="group p-10 bg-surface-container-low hover:bg-surface-container-high transition-colors hover:shadow-lg flex items-center space-x-8 rounded-lg">
                    <div
                        className="w-16 h-16 bg-white flex items-center justify-center rounded-lg shadow-sm group-hover:scale-110 transition-transform">
                        <span  > <BadgeIcon className="material-symbols-outlined text-secondary! text-3xl!" /></span>
                    </div>
                    <div>
                        <div className="font-headline text-xl font-bold mb-2">Permanent Staffing</div>
                        <p className="text-on-surface-variant text-sm">Long-term visionaries who fit your company culture
                            perfectly.</p>
                    </div>
                </div>
                <div
                    className="group p-10 bg-surface-container-low hover:bg-surface-container-high transition-colors hover:shadow-lg flex items-center space-x-8 rounded-lg">
                    <div
                        className="w-16 h-16 bg-white flex items-center justify-center rounded-lg shadow-sm group-hover:scale-110 transition-transform">
                        <span><HistoryEduIcon className="material-symbols-outlined text-secondary! text-3xl!" /> </span>
                    </div>
                    <div>
                        <div className="font-headline text-xl font-bold mb-2">Contract Staffing</div>
                        <p className="text-on-surface-variant text-sm">Scalable workforce solutions for project-based and
                            seasonal demands.</p>
                    </div>
                </div>
            </div>
        </section>
  </div>
  )
}

export default RecruitmentSolution
