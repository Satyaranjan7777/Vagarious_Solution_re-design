import React from 'react'

const SDTechStack = () => {
  return (
    <div className='flex justify-center items-center bg-surface-container-low'>
      <div className='w-[90%]'>
            <section className="py-24 ">
        <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-16">
                <div className="text-4xl font-headline font-black tracking-tight text-orange-500 mb-4">Our Technology
                    Stack</div>
                <div className="w-20 h-1.5 bg-secondary!  mx-auto"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* <!-- Frontend --> */}
                <div className="bg-surface p-10 rounded-2xl hover:shadow-xl transition-shadow duration-300">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="p-3 bg-on-secondary-container /10 rounded-lg">
                            <span className="material-symbols-outlined text-secondary! ">grid_view</span>
                        </div>
                        <div className="text-2xl font-headline font-bold">Frontend</div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-secondary!  hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">React.js</span>
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-secondary!  hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">Vue.js</span>
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-secondary!  hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">Angular</span>
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-secondary!  hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">Next.js</span>
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-secondary!  hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">TypeScript</span>
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-secondary!  hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">Tailwind</span>
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-secondary!  hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">Redux</span>
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-secondary!  hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">SASS</span>
                    </div>
                </div>
                {/* <!-- Backend --> */}
                <div className="bg-surface p-10 rounded-2xl hover:shadow-xl transition-shadow duration-300">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="p-3 bg-green-500/10 rounded-lg">
                            <span className="material-symbols-outlined text-green-600">settings</span>
                        </div>
                        <div className="text-2xl font-headline font-bold">Backend</div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-green-600 hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">Node.js</span>
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-green-600 hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">Python</span>
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-green-600 hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">Ruby
                            on Rails</span>
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-green-600 hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">Go</span>
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-green-600 hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">Django</span>
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-green-600 hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">FastAPI</span>
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-green-600 hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">Express</span>
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-green-600 hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">Java
                            Spring</span>
                    </div>
                </div>
                {/* <!-- Mobile --> */}
                <div className="bg-surface p-10 rounded-2xl hover:shadow-xl transition-shadow duration-300">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="p-3 bg-purple-500/10 rounded-lg">
                            <span className="material-symbols-outlined text-purple-600">devices</span>
                        </div>
                        <div className="text-2xl font-headline font-bold">Mobile</div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-purple-600 hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">Flutter</span>
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-purple-600 hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">React
                            Native</span>
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-purple-600 hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">Swift
                            (iOS)</span>
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-purple-600 hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">Kotlin
                            (Android)</span>
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-purple-600 hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">Firebase</span>
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-purple-600 hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">SQLite</span>
                    </div>
                </div>
                {/* <!-- Cloud & DevOps --> */}
                <div className="bg-surface p-10 rounded-2xl hover:shadow-xl transition-shadow duration-300">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="p-3 bg-teal-500/10 rounded-lg">
                            <span className="material-symbols-outlined text-teal-600">rocket_launch</span>
                        </div>
                        <div className="text-2xl font-headline font-bold">Cloud &amp; DevOps</div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-teal-600 hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">AWS</span>
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-teal-600 hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">Azure</span>
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-teal-600 hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">Docker</span>
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-teal-600 hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">Kubernetes</span>
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-teal-600 hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">Jenkins</span>
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-teal-600 hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">Terraform</span>
                        <span
                            className="px-4 py-2 bg-surface-container-high hover:bg-teal-600 hover:text-white transition-colors duration-300 rounded-full text-sm font-medium cursor-default">GitHub
                            Actions</span>
                    </div>
                </div>
            </div>
        </div>
    </section>
      </div>
    </div>
  )
}

export default SDTechStack
