import React from 'react'

const ITRoles = () => {
  return (
    <div className='flex justify-center items-center bg-surface-container-low'>
      <div className='w-[90%]'>
         <section className="py-24 " id="roles">
            <div className="max-w-360 mx-auto px-12 md:px- space-y-32">
               
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div className="order-2 md:order-1">
                        <div className="font-headline text-3xl font-bold text-on-surface mb-6">Software Development</div>
                        <p className="font-body text-on-surface-variant leading-relaxed mb-8">
                            Curating specialized engineering talent focused on scalability and clean architecture. From
                            greenfield projects to legacy modernization, we source the developers who lead the industry.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            <span className="text-[10px] font-bold text-secondary! uppercase tracking-wider">Full
                                Stack</span>
                            <span className="text-[10px] font-bold text-secondary! uppercase tracking-wider">•</span>
                            <span className="text-[10px] font-bold text-secondary! uppercase tracking-wider">Backend</span>
                            <span className="text-[10px] font-bold text-secondary! uppercase tracking-wider">•</span>
                            <span className="text-[10px] font-bold text-secondary! uppercase tracking-wider">Mobile
                                Architecture</span>
                        </div>
                    </div>
                    <div className="order-1 md:order-2">
                        <img alt="Software Development" className="rounded-xl shadow-lg w-full aspect-[4/3 object-cover"
                            data-alt="Close up of high-end mechanical keyboard and dual monitors showing complex code in a dark environment with blue ambient lighting"
                            src="https://www.eminentsoft.com/blog/wp-content/uploads/2024/01/composition-with-html-system-websites-1-1975x1200.jpg" />
                    </div>
                </div>
              
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div className="order-1">
                        <img alt="DevOps &amp; Cloud" className="rounded-xl shadow-lg w-full aspect-4/3 object-cover"
                            data-alt="Abstract visualization of cloud data networks and global connectivity with glowing blue lines and digital nodes"
                            src="https://cdn.ourcrowd.com/wp-content/uploads/2024/01/Cloud-Computing-592x333.jpeg" />
                    </div>
                    <div className="order-2">
                        <div className="font-headline text-3xl font-bold text-on-surface mb-6">DevOps &amp; Cloud</div>
                        <p className="font-body text-on-surface-variant leading-relaxed mb-8">
                            Infrastructure as code is the backbone of modern agility. We recruit the architects of
                            stability who bridge the gap between development and operations through automation.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            <span className="text-[10px] font-bold text-secondary! uppercase tracking-wider">Site
                                Reliability</span>
                            <span className="text-[10px] font-bold text-secondary! uppercase tracking-wider">•</span>
                            <span className="text-[10px] font-bold text-secondary! uppercase tracking-wider">Cloud
                                Migration</span>
                            <span className="text-[10px] font-bold text-secondary! uppercase tracking-wider">•</span>
                            <span className="text-[10px] font-bold text-secondary! uppercase tracking-wider">CI/CD
                                Pipeline</span>
                        </div>
                    </div>
                </div>
               
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div className="order-2 md:order-1">
                        <div className="font-headline text-3xl font-bold text-on-surface mb-6">Cybersecurity</div>
                        <p className="font-body text-on-surface-variant leading-relaxed mb-8">
                            Protecting digital assets requires a proactive mindset. We identify elite security analysts
                            and penetration testers capable of fortifying your enterprise against evolving threats.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            <span className="text-[10px] font-bold text-secondary! uppercase tracking-wider">Ethical
                                Hacking</span>
                            <span className="text-[10px] font-bold text-secondary! uppercase tracking-wider">•</span>
                            <span className="text-[10px] font-bold text-secondary! uppercase tracking-wider">IAM</span>
                            <span className="text-[10px] font-bold text-secondary! uppercase tracking-wider">•</span>
                            <span
                                className="text-[10px] font-bold text-secondary! uppercase tracking-wider">Compliance</span>
                        </div>
                    </div>
                    <div className="order-1 md:order-2">
                        <img alt="Cybersecurity" className="rounded-xl shadow-lg w-full aspect-4/3 object-cover"
                            data-alt="Digital security lock icon glowing on a dark futuristic circuit board background with intense cyan lighting"
                            src="https://img.freepik.com/free-photo/abstract-cybersecurity-concept-design_23-2151841677.jpg?semt=ais_hybrid&w=740&q=80" />
                    </div>
                </div>
            </div>
        </section>
        </div>
        </div>
  )
}

export default ITRoles
