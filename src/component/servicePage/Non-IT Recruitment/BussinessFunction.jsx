import React, { useState } from 'react'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'

const accordionData = [
  {
    title: 'Sales & Marketing',
    content: 'Roles like Sales Executives, Business Development, Digital Marketing, Market Research.',
  },
  {
    title: 'Human Resources',
    content: 'Roles like HR Managers, Talent Acquisition, Payroll Specialists, and HR Business Partners.',
  },
  {
    title: 'Finance & Accounting',
    content: 'Roles like Accountants, Financial Analysts, Auditors, and Chief Financial Officers.',
  },
  {
    title: 'Operations & Supply Chain',
    content: 'Roles like Operations Managers, Logistics Coordinators, Supply Chain Analysts, and Procurement Specialists.',
  },
  {
    title: 'Admin & Secretarial',
    content: 'Roles like Executive Assistants, Office Managers, Receptionists, and Administrative Coordinators.',
  },
  {
    title: 'Customer Support',
    content: 'Roles like Customer Service Representatives, Support Leads, Technical Support, and CRM Specialists.',
  },
]

const BussinessFunction = () => {
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className='flex justify-center items-center bg-surface'>
      <div className='w-[90%]'>
        <section className="py-24 bg-surface">
          <div className="max-w-7xl mx-auto px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div>
                <div className="font-headline font-bold text-4xl text-orange-500 mb-4">
                  Comprehensive Non-IT Recruitment
                </div>
                <p className="text-on-surface-variant text-lg mb-12">
                  We recruit across all business domains to help you build a complete,
                  high-performing organization through architectural precision.
                </p>

                {/* Accordion */}
                <div className="space-y-4">
                  {accordionData.map((item, index) => {
                    const isOpen = openIndex === index
                    return (
                      <div
                        key={index}
                        onClick={() => toggle(index)}
                        className={`rounded-xl cursor-pointer transition-colors duration-200
                          ${isOpen
                            ? 'bg-surface-container-lowest border-l-4 border-secondary shadow-sm'
                            : 'bg-surface-container-low hover:bg-surface-container group'
                          }`}
                      >
                        {/* Header */}
                        <div className="flex justify-between items-center p-6">
                          <div className={`font-headline font-bold text-secondary!`}>
                            {item.title}
                          </div>
                          <KeyboardArrowDownIcon
                            className={`text-secondary! transition-transform duration-300
                              ${isOpen ? 'rotate-180' : 'rotate-0'}`}
                          />
                        </div>

                        {/* Content */}
                        <div className={`overflow-hidden transition-all duration-300
                          ${isOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}
                        >
                          <p className="px-6 pb-6 text-on-surface-variant leading-relaxed">
                            {item.content}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>

              </div>

              {/* Right — Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  className="w-full aspect-4/5 object-cover"
                  alt="Modern high-rise office interior with clean lines, natural light, and professional staff interacting in an open space"
                  src="https://media.istockphoto.com/id/1081869356/photo/taking-on-the-late-shift-with-true-dedication.jpg?s=612x612&w=0&k=20&c=6cd0XCc7SXbwh3gDTDgg7yjljBPbW8gAmUUmDCQqs9E="
                />
                <div className="absolute bottom-8 left-8 bg-glass p-8 rounded-xl max-w-xs">
                  <div className="text-info font-black text-4xl mb-2">15+</div>
                  <div className="text-info font-bold text-lg leading-tight uppercase tracking-widest">
                    Years of Sector Excellence
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default BussinessFunction