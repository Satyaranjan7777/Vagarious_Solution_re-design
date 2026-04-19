import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'

const serviceLinks = [
    { to: '/ITRecruitment', label: 'IT Recruitment', end: true },
    { to: '/NonITRecruitment', label: 'Non-IT Recruitment' },
    { to: '/permanentStaffing', label: 'Permanent Staffing' },
    { to: '/ContractStaffing', label: 'Contract Staffing' },
    { to: '/SoftwareDevelopment', label: 'Software Development' },
]

const QuickLinks = (props) => {
    const [open, setOpen] = useState(false)

    return (
        <div className={'flex justify-between gap-10 items-center ' + props.className}>
            <ul className='list-unstyled mb-0 flex gap-2 justify-center items-center font-bold'>

                <li className="px-2 py-2 rounded-xl hover:scale-95 hover:bg-[#e4cdc39d] transition-all duration-300">
                    <NavLink to='/' className={({ isActive }) => `text-decoration-none text-inherit! px-1 lg:px-3! py-2 ${isActive ? "text-blue-500! border-b-2 border-b-orange-500!" : "text-black!"}`}>
                        Home
                    </NavLink>
                </li>

                <li className="px-2 py-2 rounded-xl hover:scale-95 hover:bg-[#e4cdc39d] transition-all duration-300">
                    <NavLink to='/about' className={({ isActive }) => `text-decoration-none text-inherit! px-1 lg:px-3! py-2 ${isActive ? "text-blue-500! border-b-2 border-b-orange-500!" : "text-black!"}`}>
                        About Us
                    </NavLink>
                </li>

                {/* Services Dropdown */}
                <li
                    className="relative px-2 py-2"
                    onMouseEnter={() => setOpen(true)}
                    onMouseLeave={() => setOpen(false)}
                >
                    <NavLink
                        to='/service'
                        className={({ isActive }) =>
                            `text-decoration-none text-inherit! px-1 lg:px-3! py-2 ${isActive ? "text-blue-500! border-b-2 border-b-orange-500!" : "text-black!"}`
                        }
                    >
                        Services <KeyboardArrowDownIcon fontSize="small" />
                    </NavLink>

                    {/* Dropdown */}
                    {open && (
                        <ul className="absolute top-full left-0 mt-1 w-52 bg-white rounded-lg shadow-md list-unstyled mb-0 z-50">
                            {serviceLinks.map(({ to, label, end }) => (
                                <li key={to}>
                                    <NavLink
                                        to={to}
                                        end={end}
                                        preventScrollReset
                                        onClick={() => setOpen(false)}
                                        className={({ isActive }) =>
                                            `block px-4 py-2 text-sm text-decoration-none transition-colors duration-150
                      ${isActive ? 'text-orange-500! font-semibold' : 'text-gray-700! hover:bg-gray-100'}`
                                        }
                                    >
                                        {label}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    )}
                </li>

                <li className="px-2 py-2 rounded-xl hover:scale-95 hover:bg-[#e4cdc39d] transition-all duration-300">
                    <NavLink to='/employers' className={({ isActive }) => `text-decoration-none text-inherit! px-1 lg:px-3! py-2 ${isActive ? "text-blue-500! border-b-2 border-b-orange-500!" : "text-black!"}`}>
                        Employers
                    </NavLink>
                </li>

                <li className="px-2 py-2 rounded-xl hover:scale-95 hover:bg-[#e4cdc39d] transition-all duration-300">
                    <NavLink to='/candidates' className={({ isActive }) => `text-decoration-none text-inherit! px-1 lg:px-3! py-2 ${isActive ? "text-blue-500! border-b-2 border-b-orange-500!" : "text-black!"}`}>
                        Candidates
                    </NavLink>
                </li>

                <li className="px-2 py-2 rounded-xl hover:scale-95 hover:bg-[#e4cdc39d] transition-all duration-300">
                    <NavLink to='/contact' className={({ isActive }) => `text-decoration-none text-inherit! px-1 lg:px-3! py-2 ${isActive ? "text-blue-500! border-b-2 border-b-orange-500!" : "text-black!"}`}>
                        Contact
                    </NavLink>
                </li>

            </ul>
        </div>
    )
}

export default QuickLinks