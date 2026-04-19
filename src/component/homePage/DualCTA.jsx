import React from 'react'
import { Link } from 'react-router-dom'

const DualCTA = () => {
  return (
    <div className='flex justify-center items-center bg-surface'>
    <section className="px-16 py-24 w-[90%]">
            <div className="grid grid-cols-2 gap-12">
                <div className="relative h-101 rounded-2xl overflow-hidden group">
                    <img alt=""
                        className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                        data-alt="Group of diverse professionals collaborating around a large table in a sunlit modern workspace"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNrZNy0yqgWSWuZy5QfdL2hUCKS3Wnp_t0uG0guc1NNBgtKndHL-yPbfbJYgd0yt8UqTI-mmpk1-EIKSlDDgDNMli6XywGoBJOCFoJriNxp3wfAnU_4LWbmgwzAyZZ_f9XS9NsGQZ4qC7uvyM6gTIFpXh5qVP-8aX0Uf60fc6AGSkm1dMokNUEqYC6fCJQ4RjrLxN4GrWI5kTZjAPtTyky5t0mRJLqfSlYTrol2SMk3qgBYTJXTP_yFx442-ZPlk8-NtzlQpIlsWk" />
                    <div className="absolute inset-0 bg-secondary/80 mix-blend-multiply"></div>
                    <div className="relative h-full flex flex-col justify-center p-12 text-white">
                        <h4 className="font-headline text-3xl font-bold mb-4">Looking for Talent?</h4>
                        <p className="mb-8 opacity-90 max-w-sm">Scale your team with elite professionals tailored to your
                            specific project needs and company culture.</p>
                        <Link to="/employers" > <button
                            className="w-fit bg-white text-secondary px-8 py-3! rounded-xl! font-bold uppercase! label text-xs! tracking-widest hover:bg-secondary-container! hover:text-white! transition-colors">Start
                            Hiring</button></Link>
                    </div>
                </div>
                <div className="relative h-101 rounded-2xl overflow-hidden group">
                    <img alt=""
                        className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                        data-alt="Modern high-rise architectural skyscrapers against a clear deep blue sky, representing corporate growth"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1RvqCUN5tNuzRMEReLfu7sjYqCM0Ey_3QeUeR9RWxciIdqP3dPJdvGyuM92imv9V9OUBOt81kl7U3ObUsGvIjJxuaSlYrepKnMLZsU0fzMINYRkiN8PmIiLN6ZpBb_nbBLduyNGr_e_XB1XSfN53G6lnsBKyNxw4NuW2hrKTuHJ_QV4Yg3amVFovRoDoFzri6aYuUwfOWCiFCQLX3OjfrDfI0YnOASg45-5SFLAwKavngonjxpHpNdKB7FNYW7Y9rHBKKPnsXM1I" />
                    <div className="absolute inset-0 bg-primary-container/90 mix-blend-multiply"></div>
                    <div className="relative h-full flex flex-col justify-center p-12 text-white">
                        <h4 className="font-headline text-3xl font-bold mb-4">Looking for a Job?</h4>
                        <p className="mb-8 opacity-90 max-w-sm">Take the next step in your career with placements at
                            industry-leading companies globally.</p>
                        <Link to="/candidates" > <button
                            className="w-fit bg-linear-to-br from-secondary to-secondary-container text-white px-8 py-3! rounded-xl! font-bold uppercase! label text-xs! tracking-widest hover:scale-[0.98] transition-transform">Browse
                            Openings</button></Link>
                    </div>
                </div>
            </div>
        </section>
  </div>
  )
}

export default DualCTA
