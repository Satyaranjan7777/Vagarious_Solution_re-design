import React from 'react'

const IntegratedStaffingCard = () => {
  return (
   <div
                    class="bg-surface-container-lowest p-10 rounded-xl shadow-[0px_24px_48px_rgba(16,28,46,0.06)] border-t-4 border-secondary! relative overflow-hidden group hover:-translate-y-1 transition-transform">
                    <div class="flex flex-col gap-6">
                        <div class="flex justify-between items-start">
                            <h3 class="font-headline text-2xl font-bold">Permanent Staffing (IT &amp; Non-IT)</h3>
                            <span
                                class="bg-surface-container-high px-3! py-1 rounded-full text-[10px] font-label font-bold uppercase tracking-wider text-secondary!">Long-Term
                                Talent Solutions</span>
                        </div>
                        <p class="text-on-surface-variant leading-relaxed">We help organizations hire full-time IT and
                            Non-IT professionals aligned with technical needs, business goals, and company culture.</p>
                        <div class="grid grid-cols-2 gap-8 mt-4! pt-8 border-t border-outline-variant/10">
                            <div>
                                <div class="font-label font-bold text-xs uppercase tracking-widest text-secondary! mb-4!">
                                    Key Benefits</div>
                                <ul class="space-y-2 text-sm text-on-surface-variant font-medium ps-0">
                                    <li class="flex items-center gap-2"><span
                                            class="w-1.5 h-1.5 rounded-full bg-secondary!"></span> Comprehensive
                                        screening</li>
                                    <li class="flex items-center gap-2"><span
                                            class="w-1.5 h-1.5 rounded-full bg-secondary!"></span> Role-specific
                                        assessments</li>
                                    <li class="flex items-center gap-2"><span
                                            class="w-1.5 h-1.5 rounded-full bg-secondary!"></span> Cultural fit</li>
                                    <li class="flex items-center gap-2"><span
                                            class="w-1.5 h-1.5 rounded-full bg-secondary!"></span> Offer support</li>
                                    <li class="flex items-center gap-2"><span
                                            class="w-1.5 h-1.5 rounded-full bg-secondary!"></span> Long-term retention
                                    </li>
                                </ul>
                            </div>
                            <div>
                                <div class="font-label font-bold text-xs uppercase tracking-widest text-secondary! mb-4">
                                    Best For</div>
                                <ul class="space-y-2 text-sm text-tertiary font-medium ps-0">
                                    <li class="flex items-center gap-2"><span
                                            class="material-symbols-outlined text-base">check_circle</span> Core roles
                                    </li>
                                    <li class="flex items-center gap-2"><span
                                            class="material-symbols-outlined text-base">check_circle</span> Leadership
                                    </li>
                                    <li class="flex items-center gap-2"><span
                                            class="material-symbols-outlined text-base">check_circle</span>
                                        Business-critical</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
  )
}

export default IntegratedStaffingCard
