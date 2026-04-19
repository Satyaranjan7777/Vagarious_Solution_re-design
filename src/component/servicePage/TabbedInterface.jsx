import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const links = [
    { to: '/service', label: 'IT Recruitment', end: true },
    { to: '/service/non-it', label: 'Non-IT Recruitment' },
    { to: '/service/permanent', label: 'Permanent Staffing' },
    { to: '/service/contract', label: 'Contract Staffing' },
    { to: '/service/software', label: 'Software Development' },
]

const TabbedInterface = () => {
    return (
        <div className='flex justify-center items-center bg-surface-container-low'>
            <div className='w-[90%]'>
                <section className="py-24 px-12">
                    <div className="max-w-screen-2xl mx-auto">
                        <div className="flex flex-col md:flex-row gap-16">

                            {/* LEFT — Sidebar */}
                            <aside className="md:w-1/3 flex flex-col gap-2">
                                {links.map(({ to, label, end }) => (
                                    <NavLink
                                        key={to}
                                        to={to}
                                        end={end}
                                        preventScrollReset
                                        className={({ isActive }) =>
                                            `text-decoration-none group flex items-center justify-between px-6 py-5! transition-all text-left ` +
                                            (isActive
                                                ? 'bg-white border-l-4 border-secondary! text-secondary! shadow-sm'
                                                : 'hover:bg-surface-container-high text-on-surface-variant!')
                                        }
                                    >
                                        <span className="font-headline font-bold text-lg">{label}</span>
                                        <span
                                            className="material-symbols-outlined transition-transform group-hover:translate-x-1"
                                            data-icon="chevron_right"
                                        >
                                            chevron_right
                                        </span>
                                    </NavLink>
                                ))}
                            </aside>

                            {/* RIGHT — Outlet */}
                            <div className="md:w-2/3 bg-white p-10 md:p-16 rounded-xl shadow-sm border border-outline-variant/10 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 opacity-5">
                                    <span
                                        className="material-symbols-outlined text-[120px]!"
                                        data-icon="terminal"
                                    >
                                        terminal
                                    </span>
                                </div>
                                <div className="relative z-10">
                                    <Outlet />
                                </div>
                            </div>

                        </div>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default TabbedInterface