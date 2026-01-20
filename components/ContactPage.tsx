
import React from 'react';

const ContactPage: React.FC = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* 🔹 Hero Section */}
            <section className="relative bg-primary text-white py-24 md:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light/80 to-primary/40 opacity-90"></div>
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

                <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-12 lg:px-10 flex flex-col items-start">
                    <div className="animate-fade-in-up">
                        <h1 className="text-4xl md:text-7xl font-black mb-6 tracking-tight">Contact <span className="text-accent">Us</span></h1>
                        <p className="text-xl md:text-2xl text-gray-200 max-w-3xl font-light leading-relaxed">
                            Have questions about ICISSCT 2026? Reach out to our organizing committee.
                        </p>
                    </div>
                </div>
            </section>

            {/* 🔹 Main Content Area */}
            <section className="max-w-[1200px] mx-auto px-4 md:px-12 lg:px-10 py-24 md:py-32">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

                    {/* Contact Details */}
                    <div className="lg:col-span-5 space-y-12 animate-fade-in-up">
                        <div className="flex items-center gap-6 mb-12">
                            <div className="w-1.5 h-10 bg-accent rounded-full shrink-0"></div>
                            <h2 className="text-3xl md:text-4xl font-black text-primary tracking-tight">Get in Touch</h2>
                        </div>

                        <div className="space-y-8">
                            <div className="flex items-start gap-6 p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl transition-all duration-300">
                                <div className="size-14 rounded-2xl bg-primary/5 text-primary flex items-center justify-center shrink-0 shadow-sm transition-colors group-hover:bg-primary group-hover:text-white">
                                    <span className="material-symbols-outlined text-3xl">mail</span>
                                </div>
                                <div>
                                    <div className="text-xs font-black text-accent uppercase tracking-widest mb-1">Email Address</div>
                                    <div className="text-lg font-black text-primary break-all">conference@gardencity.university</div>
                                    <div className="text-sm text-slate-500 font-medium">Official helpdesk for queries</div>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl transition-all duration-300">
                                <div className="size-14 rounded-2xl bg-primary/5 text-primary flex items-center justify-center shrink-0 shadow-sm transition-colors group-hover:bg-primary group-hover:text-white">
                                    <span className="material-symbols-outlined text-3xl">call</span>
                                </div>
                                <div>
                                    <div className="text-xs font-black text-accent uppercase tracking-widest mb-1">Phone Number</div>
                                    <div className="text-lg font-black text-primary">+91 80 6648 7600</div>
                                    <div className="text-sm text-slate-500 font-medium">Organizing Secretary Office</div>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl transition-all duration-300">
                                <div className="size-14 rounded-2xl bg-primary/5 text-primary flex items-center justify-center shrink-0 shadow-sm transition-colors group-hover:bg-primary group-hover:text-white">
                                    <span className="material-symbols-outlined text-3xl">location_on</span>
                                </div>
                                <div>
                                    <div className="text-xs font-black text-accent uppercase tracking-widest mb-1">Office Location</div>
                                    <div className="text-lg font-black text-primary leading-tight">School of Computational Science, GCU</div>
                                    <div className="text-sm text-slate-500 font-medium italic">Bengaluru, 560049</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-7 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        <div className="p-10 md:p-12 rounded-[40px] bg-white border border-slate-100 shadow-2xl shadow-primary/5">
                            <h3 className="text-2xl font-black text-primary mb-10">Send us a Message</h3>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Full Name</label>
                                        <input type="text" className="w-full h-14 bg-slate-50 border border-slate-100 rounded-xl px-6 font-bold text-primary outline-none focus:border-accent group transition-all" placeholder="Enter your name" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Email Address</label>
                                        <input type="email" className="w-full h-14 bg-slate-50 border border-slate-100 rounded-xl px-6 font-bold text-primary outline-none focus:border-accent group transition-all" placeholder="Enter your email" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Subject</label>
                                    <input type="text" className="w-full h-14 bg-slate-50 border border-slate-100 rounded-xl px-6 font-bold text-primary outline-none focus:border-accent group transition-all" placeholder="Reason for contacting" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Your Message</label>
                                    <textarea className="w-full h-40 bg-slate-50 border border-slate-100 rounded-xl p-6 font-bold text-primary outline-none focus:border-accent group transition-all resize-none" placeholder="How can we help you?"></textarea>
                                </div>
                                <button className="w-full py-5 bg-primary hover:bg-primary-light text-white font-black rounded-2xl transition-all shadow-xl shadow-primary/20 uppercase tracking-widest active:scale-95">
                                    Send Message
                                </button>
                                <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">Typical response time: Within 24-48 business hours</p>
                            </form>
                        </div>
                    </div>

                </div>
            </section>
        </div>
    );
};

export default ContactPage;
