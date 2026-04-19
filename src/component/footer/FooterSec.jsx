import React from 'react'
import Logo from '../navbar/Logo'
import Socials from '../navbar/Socials'
import { Link } from 'react-router-dom'

const FooterSec = () => {
    return (
        <div className='flex justify-center bg-on-background text-black'>
            <div className='w-[85%]'>
                <div className='row  p-3' >
                    <div className='col-4 p-3'>
                        <div>
                            <Logo />
                        </div>
                        <div className='my-4'>We deliver innovative recruitment solutions that connect high-quality talent with forward-thinking organizations, enabling smarter and more strategic hiring.</div>
                        <div>
                            <p className='font-bold text-lg'>Connect with us</p>

                            <Socials />
                            {/* <div className='flex gap-3'>
                                <div className='px-3 py-2 bg-light rounded-full hover:text-orange-500 transform transition-all duration-300 ease-in-out'><span className='bi bi-linkedin text-lg '></span></div>
                                <div className='px-3 py-2 bg-light rounded-full hover:text-orange-500 transform transition-all duration-300 ease-in-out'><span className='bi bi-youtube text-lg '></span></div>
                                <div className='px-3 py-2 bg-light rounded-full hover:text-orange-500 transform transition-all duration-300 ease-in-out'><span className='bi bi-facebook text-lg '></span></div>
                                <div className='px-3 py-2 bg-light rounded-full hover:text-orange-500 transform transition-all duration-300 ease-in-out'><span className='bi bi-instagram text-lg '></span></div>

                            </div> */}
                        </div>
                        <div></div>
                    </div>
                    <div className='col-2 text-lg flex flex-col gap-3 p-3'>
                        <div className='font-bold '>Quick Links</div>
                        <ul className='ps-0 flex flex-col gap-4 ' >
                            <Link to='/' className='text-decoration-none text-inherit!'>Home</Link>
                           <Link to='/about' className='text-decoration-none text-inherit!'>About</Link>
                          <Link to='/service' className='text-decoration-none text-inherit!'>Services</Link>
                            <Link to='/employers' className='text-decoration-none text-inherit!'>Employers</Link>
                           <Link to='/candidates' className='text-decoration-none text-inherit!'>Candidates</Link>
                         <Link to='/contact' className='text-decoration-none text-inherit!'>Contacts</Link>
                        </ul>
                    </div>
                    <div className='col-2 text-lg flex flex-col gap-3 p-3'>
                        <div className='font-bold '>Our Services</div>
                        <ul className='ps-0 flex flex-col gap-4' >
                          <Link to='/ITRecruitment' className='text-decoration-none text-inherit!'>IT Recruitment</Link>
                            <Link to='/Non-ITRecruitment' className='text-decoration-none text-inherit!'>Non-IT Recruitment</Link>
                           <Link to='/permanentStaffing' className='text-decoration-none text-inherit!'>Permanent Staffing</Link>
                           <Link to='/ContractStaffing' className='text-decoration-none text-inherit!'>Contract Staffing</Link>
                        </ul>
                    </div>
                    <div className='col-3 text-lg flex flex-col gap-3 p-3'>
                        <div className='font-bold'>Contact Us</div>
                        <div className='flex gap-3'>
                            <div>
                                <span className='bi bi-geo-alt text-2xl text-orange-500  bg-orange-200 px-2! py-1  rounded-full '></span>
                            </div>
                            <div>
                                <p className='font-semibold'>Office Address
                                    <div>
                                        <a className='text-decoration-none text-black' href="https://maps.app.goo.gl/Y9ASqd2xJvJfgeHSA">Ground Floor, Shanmukh Empire, 83, Ayyappa Society Main Road, Madhapur, Hyderabad, Telangana-500081</a>
                                    </div>
                                </p>

                            </div>
                        </div>
                        <div className='flex gap-3'>
                            <div><span className='bi bi-telephone text-2xl text-orange-500  bg-orange-200 px-2! py-1  rounded-full '></span></div>
                            <div>
                                <div className='font-semibold'>Phone Numbers</div>
                                <div><a href="tel:+91 6304244117" className='text-decoration-none text-black'>+91 6304244117</a></div>
                                <div><a href="tel:+91 6304244117" className='text-decoration-none text-black'>+91 6304244117</a></div>
                            </div>
                        </div>
                        <div className='flex gap-3'>
                            <div><span className='bi bi-envelope text-2xl text-orange-500 bg-orange-200 px-2! py-1  rounded-full '></span></div>
                            <div>
                                <div className='font-semibold'>Email Address</div>
                                <a href="mailto:ops@vagarioussolutions.com" className='text-decoration-none text-orange-500!'>ops@vagarioussolutions.com</a>



                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FooterSec
