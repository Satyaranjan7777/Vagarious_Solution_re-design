import React from 'react'
import { Link } from 'react-router-dom'

const ContractOutlet = () => {
    return (
        <div>
            <div
                className="text-4xl font-headline font-semibold text-on-surface mb-6">
                Contract Staffing</div>
            <p
                className="text-xl text-on-surface-variant font-body leading-relaxed mb-10">
                Scale your team up or down with skilled contract professionals. Ideal for
        project-based work, seasonal demand, or interim coverage — with zero
        long-term obligation on your end.</p>
            <ul className="space-y-4 mb-12!">
                <li className="flex items-center gap-4 text-on-surface">
                    <span className="material-symbols-outlined text-secondary!"
                        data-icon="check_circle"
                        data-weight="fill"
                        style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    <span className="font-body font-semibold">End-to-end
                        tech hiring</span>
                </li>
                <li className="flex items-center gap-4 text-on-surface">
                    <span className="material-symbols-outlined text-secondary!"
                        data-icon="check_circle"
                        data-weight="fill"
                        style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    <span className="font-body font-semibold">Vetted
                        candidate profiles</span>
                </li>
                <li className="flex items-center gap-4 text-on-surface">
                    <span className="material-symbols-outlined text-secondary!"
                        data-icon="check_circle"
                        data-weight="fill"
                        style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    <span className="font-body font-semibold">Fast
                        turnaround within 7 days</span>
                </li>
            </ul>
            <Link to="/ContractStaffing"
                className="text-decoration-none group inline-flex items-center gap-3 text-secondary! font-headline font-bold text-lg! hover:underline transition-all">
               Explore All Contract Staffing Services
                <span className="material-symbols-outlined transition-transform group-hover:translate-x-2"
                    data-icon="trending_flat">trending_flat</span>
            </Link>
        </div>
    )
}

export default ContractOutlet
