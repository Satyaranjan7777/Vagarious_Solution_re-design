import React from 'react'

const SendMessage = () => {
  return (
     <section className=" p-6 lg:p-12">
            <div className="font-headline text-4xl font-bold mb-12 tracking-tight text-secondary!">Send Us a Message</div>
            <htmlForm action="#" className="space-y-8 max-w-xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="relative">
                        <input
                            className="peer w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-secondary! transition-all placeholder-transparent"
                            id="full_name" placeholder=" " type="text" />
                        <label
                            className="absolute left-0 -top-4 text-xs font-label uppercase tracking-widest! text-on-surface-variant peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-outline transition-all"
                            htmlFor="full_name">Full Name</label>
                    </div>
                    <div className="relative">
                        <input
                            className="peer w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-secondary! transition-all placeholder-transparent"
                            id="email_address" placeholder=" " type="email" />
                        <label
                            className="absolute left-0 -top-4 text-xs font-label uppercase tracking-widest! text-on-surface-variant peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-outline transition-all"
                            htmlFor="email_address">Email Address</label>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="relative">
                        <input
                            className="peer w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-secondary! transition-all placeholder-transparent"
                            id="phone_number" placeholder=" " type="tel" />
                        <label
                            className="absolute left-0 -top-4 text-xs font-label uppercase tracking-widest! text-on-surface-variant peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-outline transition-all"
                            htmlFor="phone_number">Phone Number</label>
                    </div>
                    <div className="relative">
                        <select
                            className="peer w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-secondary! transition-all appearance-none"
                            id="identity">
                            <option disabled selected value="">I am a</option>
                            <option value="employer">Employer</option>
                            <option value="job_seeker">Job Seeker</option>
                            <option value="general">General Inquiry</option>
                        </select>

                        <label
                            className="absolute left-0 -top-4 text-xs font-label uppercase tracking-widest! text-on-surface-variant"
                            htmlFor="identity">Identity</label>
                    </div>
                </div>
                <div className="relative">
                    <input
                        className="peer w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-secondary! transition-all placeholder-transparent"
                        id="subject" placeholder=" " type="text" />
                    <label
                        className="absolute left-0 -top-4 text-xs font-label uppercase tracking-widest! text-on-surface-variant peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-outline transition-all"
                        htmlFor="subject">Subject</label>
                </div>
                <div className="relative">
                    <textarea
                        className="peer w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-secondary! transition-all placeholder-transparent resize-none"
                        id="message" placeholder=" " rows="4"></textarea>
                    <label
                        className="absolute left-0 -top-4 text-xs font-label uppercase tracking-widest! text-on-surface-variant peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-outline transition-all"
                        htmlFor="message">Message</label>
                </div>
                <button
                    className="w-full bg-linear-to-r from-secondary! to-secondary-container text-white py-5! rounded-xl! font-bold uppercase tracking-[0.2em] shadow-lg shadow-secondary!/20 hover:scale-[1.01] transition-transhtmlForm duration-150"
                    type="submit">
                    Send Message
                </button>
            </htmlForm>
        </section>
  )
}

export default SendMessage
