import React from 'react'
import { Link } from 'react-router-dom'

const NonITOutlet = () => {
    return (
        <div>
            <div
                className="text-4xl font-headline font-semibold text-on-surface mb-6">
               Non-IT Recruitment</div>
            <p
                className="text-xl text-on-surface-variant font-body leading-relaxed mb-10">
                 We connect businesses with top professionals in finance, marketing, operations,
        HR, and administration. Our network spans all major industries to find the
        right cultural and skill fit for your organisation.</p>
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
            <Link to="/NonITRecruitment"
                className="text-decoration-none group inline-flex items-center gap-3 text-secondary! font-headline font-bold text-lg! hover:underline transition-all">
                Explore All Non-IT Recruitment Services
                <span className="material-symbols-outlined transition-transform group-hover:translate-x-2"
                    data-icon="trending_flat">trending_flat</span>
            </Link>
        </div>
    )
}

export default NonITOutlet
