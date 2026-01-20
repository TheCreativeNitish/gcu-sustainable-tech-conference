
import React from 'react';
import { REGISTRATION_FEES } from '../constants';

const RegistrationPage: React.FC = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* 🔹 Hero Section */}
            <section className="relative bg-primary text-white py-24 md:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light/80 to-primary/40 opacity-90"></div>
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

                <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-12 lg:px-10 flex flex-col items-start">
                    <div className="animate-fade-in-up">
                        <h1 className="text-4xl md:text-7xl font-black mb-6 tracking-tight">Conference <span className="text-accent">Registration</span></h1>
                        <p className="text-xl md:text-2xl text-gray-200 max-w-3xl font-light leading-relaxed">
                            Secure your participation in ICISSCT 2026 and join our global academic community.
                        </p>
                    </div>
                </div>
            </section>

            {/* 🔹 Main Content Area */}
            <section className="max-w-[1200px] mx-auto px-4 md:px-12 lg:px-10 py-24 md:py-32">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                    {/* Fee Table */}
                    <div className="lg:col-span-8 animate-fade-in-up">
                        <div className="flex items-center gap-6 mb-12">
                            <div className="w-1.5 h-10 bg-accent rounded-full shrink-0"></div>
                            <h2 className="text-3xl md:text-4xl font-black text-primary tracking-tight">Registration Fees</h2>
                        </div>

                        <div className="overflow-x-auto custom-scrollbar rounded-[32px] border border-slate-100 shadow-xl shadow-primary/5">
                            <table className="w-full text-left border-collapse min-w-[600px]">
                                <thead>
                                    <tr className="bg-primary text-white">
                                        <th className="px-8 py-6 text-sm font-black uppercase tracking-widest">Category</th>
                                        <th className="px-8 py-6 text-sm font-black uppercase tracking-widest">Indian Delegates</th>
                                        <th className="px-8 py-6 text-sm font-black uppercase tracking-widest">Foreign Delegates</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white">
                                    {REGISTRATION_FEES.map((fee, idx) => (
                                        <tr key={idx} className="border-b border-slate-50 hover:bg-slate-50 transition-colors group">
                                            <td className="px-8 py-6 text-primary font-bold group-hover:text-accent transition-colors">{fee.category}</td>
                                            <td className="px-8 py-6 text-slate-700 font-extrabold">{fee.local}</td>
                                            <td className="px-8 py-6 text-slate-700 font-extrabold">{fee.foreign}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-12 p-8 rounded-3xl bg-slate-50 border border-slate-100 italic text-slate-500 text-sm font-medium">
                            * The registration fee includes conference kit, lunch, refreshments, and admission to all technical sessions and keynote talks.
                        </div>
                    </div>

                    {/* CTA Sidebar */}
                    <aside className="lg:col-span-4 space-y-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        <div className="bg-accent text-white p-10 rounded-[40px] shadow-2xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-8 opacity-20 -rotate-12 translate-x-4 -translate-y-4">
                                <span className="material-symbols-outlined text-9xl">payments</span>
                            </div>
                            <h3 className="text-3xl font-black mb-6 relative z-10">Register Now</h3>
                            <p className="text-white/90 mb-10 relative z-10 font-bold leading-relaxed">
                                Join us in Bengaluru for an unforgettable academic experience. Early bird discounts available.
                            </p>
                            <button className="w-full py-5 bg-white text-accent hover:bg-primary hover:text-white font-black rounded-2xl transition-all shadow-xl uppercase tracking-widest relative z-10">
                                Proceed to Payment
                            </button>
                        </div>

                        <div className="bg-slate-50 p-8 rounded-[32px] border border-slate-100">
                            <h3 className="text-xl font-black text-primary mb-6 flex items-center gap-3">
                                <span className="material-symbols-outlined text-accent">info</span>
                                Important Note
                            </h3>
                            <p className="text-sm text-slate-600 leading-relaxed font-medium">
                                At least one author of each accepted paper must register at the full rate to include the paper in the conference proceedings.
                            </p>
                        </div>
                    </aside>
                </div>
            </section>
        </div>
    );
};

export default RegistrationPage;
