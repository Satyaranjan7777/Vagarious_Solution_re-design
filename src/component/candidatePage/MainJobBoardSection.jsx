import React, { useState } from 'react'

const jobsData = [
  {
    id: 1,
    category: 'IT Company',
    type: 'Full-time',
    title: 'React.js Developer',
    company: 'Vagarious Solutions',
    dept: 'Digital Transformation Unit',
    location: 'Hyderabad',
    experience: '1-3 yrs',
    description: 'Seeking a highly skilled React.js Developer to join our core architecture team. You will be responsible for building high-performance web applications using the latest ecosystem features.',
    badge: null,
    postedAt: 'Posted 1 day ago',
  },
  {
    id: 2,
    category: 'Non-IT',
    type: 'Full-time',
    title: 'HR Executive',
    company: 'Nexus Global Services',
    dept: 'Talent Acquisition Dept',
    location: 'Hyderabad',
    experience: 'Fresher',
    description: 'Looking for a motivated HR professional to manage recruitment lifecycles and employee engagement. Perfect for early career candidates with great communication skills.',
    badge: 'Urgent Requirement',
    postedAt: 'Posted 3 days ago',
  },
  {
    id: 3,
    category: 'IT Company',
    type: 'Remote',
    title: 'Node.js Backend Developer',
    company: 'CloudTech Innovations',
    dept: 'Infrastructure Team',
    location: 'Remote',
    experience: '1-3 yrs',
    description: 'Join our distributed backend team to build scalable microservices. Proficiency in Express.js and MongoDB is highly desired for this innovative role.',
    badge: null,
    postedAt: 'Posted 2 hours ago',
  },
  {
    id: 4,
    category: 'IT Company',
    type: 'Contract',
    title: 'UI/UX Designer',
    company: 'PixelForge Studio',
    dept: 'Product Design Team',
    location: 'Bangalore',
    experience: '1-3 yrs',
    description: 'We need a creative UI/UX designer to craft intuitive interfaces for our SaaS products. Strong Figma skills and a portfolio of web/mobile designs required.',
    badge: null,
    postedAt: 'Posted 5 days ago',
  },
  {
    id: 5,
    category: 'Non-IT',
    type: 'Full-time',
    title: 'Sales Executive',
    company: 'BridgeForce Corp',
    dept: 'Revenue Growth Unit',
    location: 'Bangalore',
    experience: 'Fresher',
    description: 'Drive B2B sales initiatives, manage client relationships, and exceed revenue targets. Strong communication and negotiation skills are a must.',
    badge: 'Urgent Requirement',
    postedAt: 'Posted today',
  },
  {
    id: 6,
    category: 'IT Company',
    type: 'Full-time',
    title: 'DevOps Engineer',
    company: 'Infranext Systems',
    dept: 'Cloud Operations',
    location: 'Remote',
    experience: '5+ yrs',
    description: 'Looking for a seasoned DevOps engineer to manage CI/CD pipelines, containerization with Docker/Kubernetes, and cloud infrastructure on AWS.',
    badge: null,
    postedAt: 'Posted 1 week ago',
  },
]

const MainJobBoardSection = () => {
  const [keyword, setKeyword] = useState('')
  const [jobTypes, setJobTypes] = useState([])
  const [locations, setLocations] = useState([])
  const [experience, setExperience] = useState('')
  const [sortBy, setSortBy] = useState('newest')
  const [applied, setApplied] = useState(false)

  // pending filter states (before Apply Filters clicked)
  const [pendingJobTypes, setPendingJobTypes] = useState([])
  const [pendingLocations, setPendingLocations] = useState([])
  const [pendingExperience, setPendingExperience] = useState('')

  const toggleCheckbox = (value, list, setList) => {
    setList(list.includes(value) ? list.filter(v => v !== value) : [...list, value])
  }

  const applyFilters = () => {
    setJobTypes(pendingJobTypes)
    setLocations(pendingLocations)
    setExperience(pendingExperience)
    setApplied(true)
  }

  const clearFilters = () => {
    setPendingJobTypes([])
    setPendingLocations([])
    setPendingExperience('')
    setJobTypes([])
    setLocations([])
    setExperience('')
    setKeyword('')
    setApplied(false)
  }

  const filtered = jobsData.filter(job => {
    const matchKeyword = keyword === '' ||
      job.title.toLowerCase().includes(keyword.toLowerCase()) ||
      job.company.toLowerCase().includes(keyword.toLowerCase()) ||
      job.location.toLowerCase().includes(keyword.toLowerCase())

    const matchType = jobTypes.length === 0 || jobTypes.includes(job.type)
    const matchLocation = locations.length === 0 || locations.includes(job.location)
    const matchExp = experience === '' || job.experience === experience

    return matchKeyword && matchType && matchLocation && matchExp
  })

  return (
    <div className='flex justify-center items-center bg-surface'>
      <div className='w-[90%]'>
        <section className="py-16 px-8">
          <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 ">

            {/* LEFT — Filters */}
            <aside className="lg:col-span-3 space-y-8">
              <div className="bg-white p-8 rounded-xl space-y-8 shadow-sm">

                <div className="flex justify-between items-center border-b border-outline-variant pb-2">
                  <span className="font-headline text-lg font-bold text-on-surface">Filter Opportunities</span>
                  {applied && (
                    <button
                      onClick={clearFilters}
                      className="text-xs text-secondary font-semibold hover:underline"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                {/* Keyword */}
                <div className="space-y-2">
                  <label className="font-label text-xs font-bold text-black uppercase tracking-widest">
                    Keywords
                  </label>
                  <div className="relative rounded-xl">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-sm">
                      search
                    </span>
                    <input
                      value={keyword}
                      onChange={e => setKeyword(e.target.value)}
                      className="w-full pl-10 pr-4 py-3! bg-surface rounded-xl text-sm border-b border-outline-variant focus:border-secondary! focus:ring-0 transition-all outline-none"
                      placeholder="Role, location, or company..."
                      type="text"
                    />
                  </div>
                </div>

                {/* Job Type */}
                <div className="space-y-3">
                  <label className="font-label text-xs font-bold text-black uppercase tracking-widest">
                    Job Type
                  </label>
                  <div className="space-y-2 flex flex-col">
                    {['Full-time', 'Part-time', 'Contract', 'Remote'].map(type => (
                      <label key={type} className="flex items-center space-x-3 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={pendingJobTypes.includes(type)}
                          onChange={() => toggleCheckbox(type, pendingJobTypes, setPendingJobTypes)}
                          className="rounded border-outline-variant text-secondary! focus:ring-secondary"
                        />  &nbsp;
                        <span className="text-sm text-on-surface-variant group-hover:text-secondary! transition-colors">
                          {type}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Location */}
                <div className="space-y-3">
                  <label className="font-label text-xs font-bold text-black uppercase tracking-widest">
                    Location
                  </label>
                  <div className="space-y-2 flex flex-col">
                    {['Hyderabad', 'Bangalore', 'Remote'].map(loc => (
                      <label key={loc} className="flex items-center space-x-3 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={pendingLocations.includes(loc)}
                          onChange={() => toggleCheckbox(loc, pendingLocations, setPendingLocations)}
                          className="rounded border-outline-variant text-secondary! focus:ring-secondary"
                        />  &nbsp;
                        <span className="text-sm text-on-surface-variant! group-hover:text-secondary! transition-colors">
                          {loc}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Experience */}
                <div className="space-y-3">
                  <label className="font-label text-xs font-bold text-black uppercase tracking-widest">
                    Experience
                  </label>
                  <div className="space-y-2 flex flex-col ">
                    {['Fresher', '1-3 yrs', '5+ yrs'].map(exp => (
                      <label key={exp} className="flex items-center space-x-3 cursor-pointer group ">
                        <input
                          type="radio"
                          name="experience"
                          checked={pendingExperience === exp}
                          onChange={() => setPendingExperience(exp)}
                          className="border-outline-variant text-secondary! focus:ring-secondary"
                        /> &nbsp;
                        <span className="text-sm text-on-surface-variant group-hover:text-secondary! transition-colors">
                          {exp}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  onClick={applyFilters}
                  className="w-full bg-on-surface text-white font-label text-sm font-bold py-4! rounded-xl! hover:bg-secondary! transition-all"
                >
                  Apply Filters
                </button>

              </div>
            </aside>

            {/* RIGHT — Job Cards */}
            <main className="lg:col-span-9 space-y-6  h-200 overflow-auto" >

              {/* Header */}
              <div className="flex justify-between items-center mb-4">
                <p className="text-black text-sm">
                  Showing <span className="font-bold text-on-surface">{filtered.length}</span> open positions
                </p>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-black">Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value)}
                    className="bg-transparent border-none text-sm font-bold text-tertiary focus:ring-0 cursor-pointer"
                  >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                  </select>
                </div>
              </div>

              {/* No Results */}
              {filtered.length === 0 && (
                <div className="bg-surface-container-lowest rounded-xl p-16 text-center">
                  <span className="material-symbols-outlined text-5xl! text-outline mb-4 block">search_off</span>
                  <p className="font-headline font-bold text-on-surface text-lg mb-2">No jobs found</p>
                  <p className="text-black text-sm">Try adjusting your filters or search keyword.</p>
                  <button
                    onClick={clearFilters}
                    className="mt-6 px-6 py-2 text-sm font-bold text-secondary! border border-secondary! rounded-xl! hover:bg-secondary! hover:text-white! transition-all"
                  >
                    Clear Filters
                  </button>
                </div>
              )}

              {/* Job Cards */}
              {filtered.map((job, index) => (
                <div
                  key={job.id}
                  className={`bg-on-error   p-5 rounded-xl shadow-sm transition-all hover:translate-x-1 group
                    ${index === 0 ? 'border-l-4 border-secondary!' : ''}`}
                >
                  <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-3 py-1 bg-orange-100 text-orange-400 text-[10px] font-bold uppercase tracking-widest rounded-full">
                          {job.category}
                        </span>
                        <span className="px-3 py-1 bg-on-surface text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                          {job.type}
                        </span>
                      </div>
                      <div className="font-headline text-2xl font-bold text-on-surface group-hover:text-secondary! transition-colors">
                        {job.title}
                      </div>
                      <p className="text-black text-sm font-medium mt-1">
                        {job.company} • {job.dept}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-black">
                      <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">location_on</span>
                        {job.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">work_history</span>
                        {job.experience}
                      </div>
                    </div>
                  </div>

                  <p className="text-black text-sm leading-relaxed mb-6 line-clamp-2">
                    {job.description}
                  </p>

                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      {job.badge ? (
                        <>
                          <span className="material-symbols-outlined text-secondary! text-sm">verified_user</span>
                          <span className="text-xs text-black">{job.badge}</span>
                        </>
                      ) : (
                        <>
                          <span className="material-symbols-outlined text-black text-sm">schedule</span>
                          <span className="text-xs text-black">{job.postedAt}</span>
                        </>
                      )}
                    </div>
                    <button className="bg-linear-to-br from-secondary to-secondary-container text-white font-label text-sm font-bold px-8 py-3! rounded-xl! shadow-lg shadow-secondary/20 transition-all hover:scale-105 active:scale-95">
                      Apply Now
                    </button>
                  </div>
                </div>
              ))}

            </main>
          </div>
        </section>
      </div>
    </div>
  )
}

export default MainJobBoardSection