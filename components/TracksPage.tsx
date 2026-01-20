
import React from 'react';
import { TRACKS } from '../constants';

const TracksPage: React.FC = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* 🔹 Hero Section */}
            <section className="relative bg-primary text-white py-24 md:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-light/80 to-primary/40 opacity-90"></div>
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

                <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-12 lg:px-10 flex flex-col items-start">
                    <div className="animate-fade-in-up">
                        <h1 className="text-4xl md:text-7xl font-black mb-6 tracking-tight">Technical <span className="text-accent">Tracks</span></h1>
                        <p className="text-xl md:text-2xl text-gray-200 max-w-3xl font-light leading-relaxed">
                            Explore the core thematic areas of ICISSCT 2026, fostering innovation across multiple domains.
                        </p>
                    </div>
                </div>
            </section>

            {/* 🔹 Main Content Area */}
            <section className="max-w-[1200px] mx-auto px-4 md:px-12 lg:px-10 py-24 md:py-32">
                <div className="flex flex-col gap-16">
                    <div className="max-w-3xl animate-fade-in-up">
                        <h2 className="text-3xl md:text-4xl font-black text-primary mb-8 tracking-tight flex items-center gap-4">
                            <span className="w-1.5 h-10 bg-accent rounded-full"></span>
                            Thematic Scope
                        </h2>
                        <p className="text-xl text-slate-700 leading-relaxed font-medium">
                            The conference is structured into specialized tracks to ensure deep technical engagement. We welcome submissions in any of the following areas or related multidisciplinary fields.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                        {TRACKS.map((track, idx) => (
                            <div
                                key={track.id}
                                className="group relative flex flex-col gap-6 rounded-3xl border border-slate-100 bg-white p-10 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-primary/5 transition-all transform-gpu hover:-translate-y-2 animate-fade-in-up"
                                style={{ animationDelay: `${idx * 0.1}s` }}
                            >
                                <div className="size-20 rounded-2xl bg-primary/5 flex items-center justify-center text-primary mb-2 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                    <span className="material-symbols-outlined text-[42px]">{track.icon}</span>
                                </div>
                                <h3 className="text-primary text-2xl font-black group-hover:text-accent transition-colors">{track.title}</h3>
                                <p className="text-slate-600 leading-relaxed text-base font-medium opacity-90">
                                    {track.description}
                                </p>
                                <div className="mt-auto pt-6 flex flex-wrap gap-3">
                                    {track.tags.map(tag => (
                                        <span key={tag} className="text-[10px] font-black uppercase tracking-widest text-primary/70 bg-primary/5 px-3 py-1.5 rounded-lg border border-primary/10">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Subtle Decorative Number */}
                                <div className="absolute top-10 right-10 text-5xl font-black text-primary/5 select-none transition-colors group-hover:text-accent/10">
                                    0{idx + 1}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default TracksPage;
