import React from 'react'

const SoftwareService = () => {
  return (
      <div className='flex justify-center items-center bg-on-secondary'>
      <div className='w-[90%]'>
         <section className="py-24">
        <div className="max-w-7xl mx-auto px-8">
            <div className="space-y-1">
               
                <div
                    className="group flex flex-col md:flex-row items-center gap-16 py-10 px-10 bg-surface hover:bg-surface-container  transition-colors duration-500 rounded-xl">
                    <div className="w-full md:w-1/3 flex justify-center ">
                        <div
                            className="w-32 h-32 rounded-2xl bg-secondary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                            <span className="material-symbols-outlined text-6xl!  text-secondary!"
                                >web</span>
                        </div>
                    </div>
                    <div className="w-full md:w-2/3">
                        <div className="text-3xl font-headline font-bold text-secondary! mb-4">Web Development</div>
                        <p className="text-lg text-on-surface-variant leading-relaxed mb-6">Create high-performance web
                            applications that scale seamlessly. From single-page apps to complex enterprise portals, we
                            leverage modern frameworks for superior user experiences.</p>
                        <div className="flex flex-wrap gap-2">
                            <span
                                className="px-3 py-1 bg-surface-container-high rounded-full text-sm font-medium text-on-surface-variant">React</span>
                            <span
                                className="px-3 py-1 bg-surface-container-high rounded-full text-sm font-medium text-on-surface-variant">Next.js</span>
                            <span
                                className="px-3 py-1 bg-surface-container-high rounded-full text-sm font-medium text-on-surface-variant">TypeScript</span>
                            <span
                                className="px-3 py-1 bg-surface-container-high rounded-full text-sm font-medium text-on-surface-variant">Tailwind
                                CSS</span>
                        </div>
                    </div>
                </div>
                
                <div
                    className="group flex flex-col md:flex-row-reverse items-center gap-16 py-10 px-10  bg-surface hover:bg-surface-container transition-colors duration-500 rounded-xl">
                    <div className="w-full md:w-1/3 flex justify-center">
                        <div
                            className="w-32 h-32 rounded-2xl bg-purple-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                            <span className="material-symbols-outlined text-6xl!  text-purple-600"
                                >smartphone</span>
                        </div>
                    </div>
                    <div className="w-full md:w-2/3">
                        <div className="text-3xl font-headline font-bold text-purple-600 mb-4">Mobile Development</div>
                        <p className="text-lg text-on-surface-variant leading-relaxed mb-6">Native and cross-platform mobile
                            solutions designed for engagement. We build apps that feel at home on every device while
                            maintaining consistent performance.</p>
                        <div className="flex flex-wrap gap-2">
                            <span
                                className="px-3 py-1 bg-surface-container-high rounded-full text-sm font-medium text-on-surface-variant">Flutter</span>
                            <span
                                className="px-3 py-1 bg-surface-container-high rounded-full text-sm font-medium text-on-surface-variant">React
                                Native</span>
                            <span
                                className="px-3 py-1 bg-surface-container-high rounded-full text-sm font-medium text-on-surface-variant">Swift</span>
                            <span
                                className="px-3 py-1 bg-surface-container-high rounded-full text-sm font-medium text-on-surface-variant">Kotlin</span>
                        </div>
                    </div>
                </div>
              
                <div
                    className="group flex flex-col md:flex-row items-center gap-16 py-10 px-10  bg-surface hover:bg-surface-container transition-colors duration-500 rounded-xl">
                    <div className="w-full md:w-1/3 flex justify-center">
                        <div
                            className="w-32 h-32 rounded-2xl bg-green-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                            <span className="material-symbols-outlined text-6xl!  text-green-600"
                                >dns</span>
                        </div>
                    </div>
                    <div className="w-full md:w-2/3">
                        <div className="text-3xl font-headline font-bold text-secondary! mb-4">Backend Development</div>
                        <p className="text-lg text-on-surface-variant leading-relaxed mb-6">Robust server-side architectures
                            engineered for reliability. We focus on security, API integration, and high-concurrency
                            processing.</p>
                        <div className="flex flex-wrap gap-2">
                            <span
                                className="px-3 py-1 bg-surface-container-high rounded-full text-sm font-medium text-on-surface-variant">Node.js</span>
                            <span
                                className="px-3 py-1 bg-surface-container-high rounded-full text-sm font-medium text-on-surface-variant">Python</span>
                            <span
                                className="px-3 py-1 bg-surface-container-high rounded-full text-sm font-medium text-on-surface-variant">Go</span>
                            <span
                                className="px-3 py-1 bg-surface-container-high rounded-full text-sm font-medium text-on-surface-variant">Rust</span>
                        </div>
                    </div>
                </div>
             
                <div
                    className="group flex flex-col md:flex-row-reverse items-center gap-16 py-10 px-10  bg-surface hover:bg-surface-container transition-colors duration-500 rounded-xl">
                    <div className="w-full md:w-1/3 flex justify-center">
                        <div
                            className="w-32 h-32 rounded-2xl bg-orange-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                            <span className="material-symbols-outlined text-6xl!  text-orange-600"
                                >database</span>
                        </div>
                    </div>
                    <div className="w-full md:w-2/3">
                        <div className="text-3xl font-headline font-bold text-secondary! mb-4">Database Design</div>
                        <p className="text-lg text-on-surface-variant leading-relaxed mb-6">Expert data modeling and
                            optimization. We ensure your data remains structured, accessible, and high-performing at any
                            scale.</p>
                        <div className="flex flex-wrap gap-2">
                            <span
                                className="px-3 py-1 bg-surface-container-high rounded-full text-sm font-medium text-on-surface-variant">PostgreSQL</span>
                            <span
                                className="px-3 py-1 bg-surface-container-high rounded-full text-sm font-medium text-on-surface-variant">MongoDB</span>
                            <span
                                className="px-3 py-1 bg-surface-container-high rounded-full text-sm font-medium text-on-surface-variant">Redis</span>
                            <span
                                className="px-3 py-1 bg-surface-container-high rounded-full text-sm font-medium text-on-surface-variant">Supabase</span>
                        </div>
                    </div>
                </div>
              
                <div
                    className="group flex flex-col md:flex-row items-center gap-16 py-10 px-10  bg-surface hover:bg-surface-container transition-colors duration-500 rounded-xl">
                    <div className="w-full md:w-1/3 flex justify-center">
                        <div
                            className="w-32 h-32 rounded-2xl bg-teal-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                            <span className="material-symbols-outlined text-6xl!  text-teal-600"
                                >cloud</span>
                        </div>
                    </div>
                    <div className="w-full md:w-2/3">
                        <div className="text-3xl font-headline font-bold text-secondary! mb-4">Cloud Solutions</div>
                        <p className="text-lg text-on-surface-variant leading-relaxed mb-6">Modernize your infrastructure
                            with cloud-native strategies. We specialize in serverless deployments and automated CI/CD
                            pipelines.</p>
                        <div className="flex flex-wrap gap-2">
                            <span
                                className="px-3 py-1 bg-surface-container-high rounded-full text-sm font-medium text-on-surface-variant">AWS</span>
                            <span
                                className="px-3 py-1 bg-surface-container-high rounded-full text-sm font-medium text-on-surface-variant">Azure</span>
                            <span
                                className="px-3 py-1 bg-surface-container-high rounded-full text-sm font-medium text-on-surface-variant">Docker</span>
                            <span
                                className="px-3 py-1 bg-surface-container-high rounded-full text-sm font-medium text-on-surface-variant">Kubernetes</span>
                        </div>
                    </div>
                </div>
             
                <div
                    className="group flex flex-col md:flex-row-reverse items-center gap-16 py-10 px-10  bg-surface hover:bg-surface-container transition-colors duration-500 rounded-xl">
                    <div className="w-full md:w-1/3 flex justify-center">
                        <div
                            className="w-32 h-32 rounded-2xl bg-red-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                            <span className="material-symbols-outlined text-6xl!  text-red-600"
                                >verified_user</span>
                        </div>
                    </div>
                    <div className="w-full md:w-2/3">
                        <div className="text-3xl font-headline font-bold text-secondary! mb-4">QA &amp; Testing</div>
                        <p className="text-lg text-on-surface-variant leading-relaxed mb-6">Zero-compromise quality
                            assurance. We implement automated testing suites to ensure your product is bug-free and
                            production-ready.</p>
                        <div className="flex flex-wrap gap-2">
                            <span
                                className="px-3 py-1 bg-surface-container-high rounded-full text-sm font-medium text-on-surface-variant">Jest</span>
                            <span
                                className="px-3 py-1 bg-surface-container-high rounded-full text-sm font-medium text-on-surface-variant">Cypress</span>
                            <span
                                className="px-3 py-1 bg-surface-container-high rounded-full text-sm font-medium text-on-surface-variant">Selenium</span>
                            <span
                                className="px-3 py-1 bg-surface-container-high rounded-full text-sm font-medium text-on-surface-variant">Appium</span>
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

export default SoftwareService
